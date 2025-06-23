# ModernHotel - Hotel Booking Platform

## Live Website
[Visit ModernHotel Live](https://modern-hotel-server-seven.vercel.app/)

## Repositories
- [Client Repository](https://github.com/Programming-Hero-Web-Course4/b11a11-client-side-nurul-alam-721)
- [Server Repository](https://github.com/Programming-Hero-Web-Course4/b11a11-server-side-nurul-alam-721)

---

## Project Overview

ModernHotel is a full-stack hotel booking platform where users can browse rooms, book available ones, post reviews, and manage bookings. It is built with responsive design, secure authentication, real-time room availability, and engaging UI/UX principles.

---

## Authentication Features

- Email/Password Login & Registration
- Google Social Login
- JWT Token Authentication
- Private Routes for Bookings and Room Details

---

## Main Features

### Homepage
- Hero Slider with call-to-action
- Top 6 Featured Rooms
- Live Hotel Location (Leaflet Map)
- Special Offers Popup on Load
- Two additional creative sections

### Rooms Page
- List all rooms with filters (price range)
- Clickable cards to Room Details
- Server-side filtering by price

### Room Details
- Detailed info (price, description, etc.)
- Reviews section (sorted by latest)
- "Book Now" opens a modal to choose date and confirm
- Booked rooms become unavailable

### My Bookings
- View personal bookings in a table
- Cancel bookings (1 day in advance only)
- Update booking date with modal
- Add reviews (modal with rating and comment)

### Review System
- Only booked users can review
- Rating (1–5 stars), name (read-only), comment, timestamp
- Reviews displayed on room details & homepage

---

## 📱 Responsiveness
Fully responsive for mobile, tablet, and desktop with modern layout, spacing, and color contrast.

---

## Tech Stack

### Frontend
- React
- React Router
- Tailwind CSS + DaisyUI
- Framer Motion
- React Leaflet (Map)
- SweetAlert2
- React Helmet
- Axios

### Backend
- Express.js
- MongoDB
- Firebase Admin SDK
- dotenv
- CORS

---

## Security
- Environment variables used for all secrets
- Firebase & MongoDB keys are hidden
- Secure route access using JWT verification

---

## Extra Functionalities
- Room availability check
- Server-side sorting of reviews
- Cancel logic using moment/date difference
- 404 Not Found page with redirect

---

## Challenges Solved
- Review system with booking validation
- Filtering by price range
- Special Offers Modal on home
- Booking unavailability logic
- Smooth cancel + date update UX
- JWT-based role verification

--