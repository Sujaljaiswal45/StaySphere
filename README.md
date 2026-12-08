# 🏡 StaySphere – Discover Your Perfect Stay

A full-stack accommodation listing platform inspired by Airbnb, built using Node.js, Express.js, MongoDB, and EJS.

StaySphere allows users to explore accommodation listings, create and manage their own properties, upload images, share reviews, and discover property locations through interactive maps.

🌐 **Live Demo:** https://staysphere-sww2.onrender.com/listings

💻 **GitHub Repository:** https://github.com/Sujaljaiswal45/StaySphere

## ✨ Features

- User registration and login
- Secure authentication and authorization
- Browse accommodation listings
- Create, edit, and delete property listings
- Upload property images using Cloudinary
- Add and delete guest reviews
- Star-based rating system
- Interactive property maps using Mapbox
- Flash messages for user feedback
- Responsive interface for desktop and mobile
- Tax-inclusive price display

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript, EJS, Bootstrap |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | Passport.js |
| Image Storage | Cloudinary, Multer |
| Maps | Mapbox |
| Session Management | Express Session, Connect-Mongo |
| Deployment | Render |
| Version Control | Git, GitHub |


## 📸 Screenshots

### 🏠 Homepage
![Homepage](screenshots/homepage.png)

### 🏡 Listing Details
![Listing Details](screenshots/login-view.png)

### 🔐 Login Page
![Login](screenshots/mobile-view.png)

### 📝 Signup Page
![Signup](screenshots/signup.png)



## 📂 Project Structure

```text
StaySphere/
│
├── Controller/
├── Models/
├── init/
├── public/
├── routes/
├── utils/
├── views/
│
├── app.js
├── middleware.js
├── cloudConfig.js
├── Schema.js
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Sujaljaiswal45/StaySphere.git
```

### 2. Navigate to the project directory

```bash
cd StaySphere
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

Add your own credentials:

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret

CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

MAP_TOKEN=your_mapbox_access_token
```

**Important:** Never upload your actual `.env` file or secret credentials to GitHub.

### 5. Start the application

```bash
node app.js
```

Open your browser:

```text
http://localhost:8080/listings
```

## 🚀 Deployment

StaySphere is deployed on Render.

- Application Hosting: Render
- Database: MongoDB Atlas
- Image Storage: Cloudinary
- Maps Integration: Mapbox

## 📚 Key Learning Outcomes

Through this project, I gained practical experience in:

- Building a full-stack web application using Node.js and Express.js.
- Implementing CRUD operations with MongoDB and Mongoose.
- Authentication and authorization using Passport.js.
- Integrating third-party services such as Cloudinary and Mapbox.
- Managing user sessions and flash messages.
- Building responsive interfaces using Bootstrap and CSS.
- Debugging application issues and deploying a full-stack project.

## 🔮 Future Improvements

- Functional destination search
- Advanced property filtering
- Booking and reservation system
- Payment gateway integration
- Wishlist functionality
- User profile management

## 👨‍💻 Developer

**Sujal Jaiswal**

B.Tech Computer Science Engineering Student

- GitHub: https://github.com/Sujaljaiswal45
- LinkedIn: https://linkedin.com/in/sujal-jaiswal-621ab7437

---

⭐ If you find this project interesting, consider giving the repository a star!