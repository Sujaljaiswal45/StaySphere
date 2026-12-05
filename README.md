# 🏡 StaySphere – Discover Your Perfect Stay

StaySphere is a full-stack accommodation listing web application inspired by Airbnb. It allows users to explore properties, create and manage listings, and share their experiences through reviews.

The application provides an interactive map experience, user authentication, image uploads, and a responsive user interface.

## 🌐 Live Demo

**Live Website:** https://staysphere-sww2.onrender.com/listings

## ✨ Features

- User registration and login.
- Browse and explore property listings.
- Create new property listings.
- Edit and delete your own listings.
- Upload property images.
- Add and delete reviews.
- Interactive maps using Mapbox.
- User authentication and authorization.
- Session management.
- Flash messages for success and error notifications.
- Responsive user interface.

## 🛠️ Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript
- EJS
- Bootstrap

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose
- MongoDB Atlas

**Tools & Services**
- Passport.js
- Cloudinary
- Multer
- Mapbox
- Express Session
- Connect-Mongo
- Git & GitHub
- Render

## 📂 Project Structure

```text
StaySphere/
│
├── controllers/
├── init/
├── models/
├── public/
├── routes/
├── utils/
├── views/
│
├── app.js
├── middleware.js
├── cloudConfig.js
├── schema.js
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd StaySphere
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add your own credentials:

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
MAP_TOKEN=your_mapbox_access_token
```

**Important:** Never upload your actual `.env` file or secret credentials to GitHub.

### 5. Run the Application

```bash
node app.js
```

Open your browser:

```text
http://localhost:8080
```

## 🚀 Deployment

StaySphere is deployed on Render and uses MongoDB Atlas for cloud database management.

Environment variables are configured securely through the Render dashboard.

## 📚 Key Learning Outcomes

- Developed a full-stack web application using Node.js and Express.js.
- Implemented CRUD operations using MongoDB and Mongoose.
- Integrated authentication and authorization using Passport.js.
- Implemented image uploads using Multer and Cloudinary.
- Integrated Mapbox for displaying property locations.
- Managed user sessions using MongoDB.
- Deployed a full-stack application using Render.
- Learned practical debugging and production deployment.

## 🔮 Future Improvements

- Property booking and reservation system.
- Payment gateway integration.
- Wishlist functionality.
- Advanced search and filtering.
- User profile management.

## 👨‍💻 Developer

**Sujal Jaiswal**

B.Tech Computer Science Engineering Student

- GitHub: [Sujaljaiswal45](https://github.com/Sujaljaiswal45)
- LinkedIn: [Sujal Jaiswal](https://www.linkedin.com/in/sujal-jaiswal-621ab7437/)



⭐ If you find this project interesting, don't forget to give it a star!