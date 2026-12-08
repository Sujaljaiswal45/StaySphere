mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
    container: 'map',
    center: coordinates,
    zoom: 9
});

const marker = new mapboxgl.Marker({
    color: "#fe424d"
})
.setLngLat(coordinates)
.setPopup(
    new mapboxgl.Popup({ offset: 25 })
        .setHTML(`
            <h4>${listingTitle}</h4>
            <p>Property location</p>
        `)
)
.addTo(map);