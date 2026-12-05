
if (process.env.NODE_ENV !== "Production") {
    require("dotenv").config();
}

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../Models/listing.js");

const dbUrl = process.env.ATLASDB_URL;
const mapToken = process.env.MAP_TOKEN;

const userId = "6b13f44b527b7a566c32fc39";

async function initDB() {
    try {
        if (!dbUrl || !mapToken) {
            throw new Error("ATLASDB_URL or MAP_TOKEN is missing");
        }

        await mongoose.connect(dbUrl);
        console.log("MongoDB Atlas connected successfully");

        const existingListings = await Listing.countDocuments();

        if (existingListings > 0) {
            console.log("Listings already exist. Insertion cancelled.");
            return;
        }

        const listings = [];

        for (const obj of initData.data) {
            const query = encodeURIComponent(
                `${obj.location}, ${obj.country}`
            );

            const url = `https://api.mapbox.com/search/geocode/v6/forward?q=${query}&limit=1&access_token=${mapToken}`;

            const response = await fetch(url);
            const result = await response.json();

            if (!response.ok || !result.features || result.features.length === 0) {
                console.log(`Location not found: ${obj.location}`);
                continue;
            }

            const coordinates = result.features[0].geometry.coordinates;

            listings.push({
                ...obj,
                owner: userId,
                geometry: {
                    type: "Point",
                    coordinates: coordinates
                }
            });

            console.log(`Location found: ${obj.location}`);
        }

        if (listings.length > 0) {
            await Listing.insertMany(listings);
            console.log(`${listings.length} listings inserted successfully`);
        } else {
            console.log("No listings were found to insert.");
        }

    } catch (err) {
        console.error("Error:", err);
    } finally {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.connection.close();
        }
    }
}

initDB();
