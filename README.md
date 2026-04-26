# WanderSync - Travel Planning Platform

A modern, full-stack travel planning and group itinerary platform. Users can register, wait for administrator approval, and then create, share, and filter travel itineraries.

## Features
- **Authentication**: JWT-based user registration and login.
- **Admin Validation**: The first registered user automatically becomes an `admin`. All subsequent users are placed in a `pending` state until the admin approves them.
- **Dynamic Dashboard**: View itineraries with advanced filtering (Destination, Dates, Activities).
- **Group Sharing**: Share your created itineraries with other registered users.
- **Modern UI**: A responsive, glassmorphism-inspired design with animated mesh gradients and sleek hover effects.

## Tech Stack
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs.
- **Frontend**: Vanilla HTML, CSS (CSS Variables, Flexbox, CSS Grid), Vanilla JavaScript (SPA architecture).

## Local Installation

1. Clone the repository:
   ```bash
   git clone <your-github-url>
   cd travel-booking
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Environment Variables:
   Create a `.env` file in the root directory with:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/travel-planning
   JWT_SECRET=your_super_secret_key
   ```

4. Start the server:
   ```bash
   npm run dev
   # or
   node server.js
   ```

5. Open `http://localhost:5000` in your browser.

## Deployment (Render)
This application is fully configured to be deployed on [Render](https://render.com). 

1. Create a "Web Service" on Render.
2. Connect this GitHub repository.
3. Set the Build Command to: `npm install`
4. Set the Start Command to: `node server.js`
5. Add your Environment Variables (`MONGO_URI` pointing to MongoDB Atlas, and `JWT_SECRET`).
