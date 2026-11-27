# 🌍 Wanderlust (Airbnb Clone)

[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-green.svg?logo=node.js)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-5.x-lightgrey.svg?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-green.svg?logo=mongodb)](https://www.mongodb.com/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)

A full-stack web application replicating core functionalities of **Airbnb**, built with **Node.js**, **Express.js**, **MongoDB**, and **EJS**. Wanderlust allows users to explore, create, edit, and manage curated travel accommodation listings around the world, as well as share and manage property reviews and ratings.

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Project Architecture](#-project-architecture)
- [RESTful Routes](#-restful-routes)
- [Prerequisites](#-prerequisites)
- [Installation & Setup](#-installation--setup)
- [Database Seeding](#-database-seeding)
- [Running the App](#-running-the-app)
- [Validation & Error Handling](#-validation--error-handling)
- [Future Enhancements](#-future-enhancements)
- [Author](#-author)
- [License](#-license)

---

## 🌟 Overview

**Wanderlust** is designed to provide travelers and hosts with an intuitive lodging marketplace experience. The application implements modular RESTful routing with Express Router, session-backed flash notifications, robust asynchronous error handling, relational data modeling with Mongoose (one-to-many relationships between listings and reviews with cascading delete cleanup), and schema validation on both client and server sides.

---

## ✨ Key Features

- **Listing Management (Full CRUD)**:
  - **Create**: Add new properties with custom titles, descriptions, pricing, locations, and images.
  - **Read**: Explore all property listings in a responsive card grid, or click into a listing for detailed views (with flash error redirection if a listing ID is not found).
  - **Update**: Edit existing listing details via pre-filled forms and redirect back to the listing's detail page.
  - **Delete**: Remove listings safely with automatic redirection and cascading deletion of associated reviews.
- **Reviews & Ratings System**:
  - Leave reviews with star ratings (1 to 5) and custom comments for any property.
  - View all community reviews presented in a clean, multi-column card layout on the listing details page.
  - Delete individual reviews with automatic Mongoose `$pull` reference cleanup from the parent listing.
- **Modular Express Routing**:
  - Clean separation of concerns with dedicated router modules in `routes/listings.js` and `routes/review.js` (using `mergeParams: true` for nested review routes).
- **Session & Flash Notifications**:
  - Cookie-based session management powered by `express-session`.
  - Dismissible success and error alert banners rendered via `connect-flash` and `views/includes/flash.ejs` for listing creation, updates, deletions, and missing-listing lookups.
- **Responsive & Modern UI**:
  - Templating powered by `ejs-mate` layouts and modular EJS partials (Navbar, Footer, Flash alerts).
  - Modern styling using Bootstrap and custom typography (Google Sans, Font Awesome).
  - Currency localized display in Indian Rupees (INR).
- **Client & Server Validation**:
  - Real-time client-side form validation feedback with custom JavaScript.
  - Robust server-side schema verification powered by **Joi** for listings and reviews.
- **Centralized Error Handling**:
  - Custom `ExpressError` class for standard HTTP status codes.
  - `wrapAsync` utility function to catch and forward asynchronous exceptions without crashing the server.
  - Dedicated user-friendly error display page and catch-all 404 handler.
- **Database Seeding**:
  - Pre-configured dataset with curated vacation stays across global destinations.

---

## 🛠 Tech Stack

### **Backend**
- **Node.js** - Asynchronous event-driven JavaScript runtime environment
- **Express.js** - Fast, minimalist web framework with modular `express.Router()`
- **MongoDB** - NoSQL document database
- **Mongoose** - Elegant MongoDB object modeling for Node.js
- **Express-Session** - Session middleware for managing user sessions and cookies
- **Connect-Flash** - Flash message middleware for displaying one-time success/error alerts
- **Joi** - Powerful schema description language and data validator
- **Method-Override** - HTTP verb simulation (`PATCH`, `DELETE`) for HTML forms

### **Frontend & Templating**
- **EJS (Embedded JavaScript)** - Templating engine for dynamic HTML rendering
- **EJS-Mate** - Layout and boilerplate engine for EJS
- **Bootstrap 6 (Alpha)** - Responsive layout and UI component library
- **Font Awesome** - Scalable vector icons
- **Custom CSS** - Styling and typography

---

## 📁 Project Architecture

```text
AirBnb/
├── init/                     # Database initialization and seed data
│   ├── data.js               # Sample listing dataset
│   └── index.js              # Script to populate MongoDB with initial data
├── models/                   # Mongoose schemas and data models
│   ├── listing.js            # Listing model definition (with reviews ref & cascade delete hook)
│   └── review.js             # Review model definition
├── public/                   # Static assets served by Express
│   ├── css/
│   │   └── style.css         # Custom layout, card, and navbar styles
│   └── js/
│       └── validateForm.js   # Client-side form validation script
├── routes/                   # Modular Express Router handlers
│   ├── listings.js           # Listing CRUD routes, validation, and flash messages
│   └── review.js             # Nested review routes and validation (mergeParams)
├── utils/                    # Helper utilities
│   ├── ExpressError.js       # Custom error class
│   └── wrapAsync.js          # Async wrapper middleware for route handlers
├── views/                    # EJS templates
│   ├── includes/             # Shared partials
│   │   ├── flash.ejs         # Dismissible success & error flash alert partial
│   │   ├── footer.ejs        # Footer component with links & social icons
│   │   └── navbar.ejs        # Responsive navigation bar
│   ├── layouts/
│   │   └── boilerplate.ejs   # Base layout with CDN links, flash partial, & boilerplate markup
│   └── listings/             # Listing view templates
│       ├── edit.ejs          # Edit listing form
│       ├── error.ejs         # Error display page
│       ├── index.ejs         # All listings catalog page
│       ├── new.ejs           # Create listing form
│       └── show.ejs          # Listing details view with review form & list
├── app.js                    # Entry point: DB connection, session/flash setup, router mounting & error middleware
├── schema.js                 # Joi validation schemas (listings & reviews)
├── package.json              # Project metadata, scripts, and dependencies
├── .gitignore                # Git ignore rules
└── README.md                 # Project documentation
```

---

## 🧭 RESTful Routes

The application follows standard REST architectural conventions, organized into modular routers in `routes/listings.js` and `routes/review.js`:

### Listings Routes (`/listings`)

| HTTP Method | Route | Description | Action / View |
|:---|:---|:---|:---|
| **GET** | `/` | Root health check | Simple landing message |
| **GET** | `/listings` | Display list of all listings | `views/listings/index.ejs` |
| **GET** | `/listings/new` | Form to create a new listing | `views/listings/new.ejs` |
| **POST** | `/listings` | Create a new listing | Validate, insert into DB, flash success & redirect to `/listings` |
| **GET** | `/listings/:id` | Show specific listing & populated reviews | Render `views/listings/show.ejs` (or flash error & redirect to `/listings` if missing) |
| **GET** | `/listings/:id/edit` | Form to edit an existing listing | `views/listings/edit.ejs` |
| **PATCH** | `/listings/:id` | Update a specific listing | Validate, update DB, flash success & redirect to `/listings/:id` |
| **DELETE** | `/listings/:id` | Delete a specific listing | Delete listing & associated reviews, flash success & redirect to `/listings` |

### Reviews Routes (`/listings/:id/reviews`)

| HTTP Method | Route | Description | Action / View |
|:---|:---|:---|:---|
| **POST** | `/listings/:id/reviews` | Create a new review for a listing | Validate, insert review, push ref to listing & redirect to `/listings/:id` |
| **DELETE** | `/listings/:id/reviews/:reviewId` | Delete a review from a listing | Remove review document, `$pull` ref from listing & redirect to `/listings/:id` |

---

## 📋 Prerequisites

Before running the project locally, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (version 18.x or higher)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) running locally on port `27017` (or a remote [MongoDB Atlas](https://www.mongodb.com/atlas) URI)
- [Git](https://git-scm.com/)

---

## 🚀 Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/anushka99rai-svg/Air-bnb.git
   cd Air-bnb
   ```

2. **Install project dependencies**:
   ```bash
   npm install
   ```

3. **Verify MongoDB Connection**:
   Make sure your local MongoDB daemon is running:
   ```bash
   # On macOS/Linux (using Homebrew/systemd)
   brew services start mongodb-community
   # Or on Windows (PowerShell / Command Prompt as Admin)
   net start MongoDB
   ```

   > Default connection URI configured in `app.js`: `mongodb://127.0.0.1:27017/wanderlust`

---

## 📦 Database Seeding

To seed your MongoDB database with sample vacation stays:

```bash
node init/index.js
```

You should see:
```text
Connection successful
Data saved successfully
```

---

## 💻 Running the App

Start the Express development server:

```bash
node app.js
```

Or with `nodemon` for auto-reloading during development:
```bash
npx nodemon app.js
```

Once started, open your web browser and navigate to:
```text
http://localhost:8080/listings
```

---

## 🛡 Validation & Error Handling

- **Client-Side Validation**:
  Forms use Bootstrap validation styles alongside custom validation logic in `public/js/validateForm.js` to prevent submitting empty or invalid inputs.

- **Server-Side Validation**:
  - Incoming listing requests are validated by `validateListing` in `routes/listings.js` against `listingSchema` in `schema.js`.
  - Incoming review requests are validated by `validateReview` in `routes/review.js` against `reviewSchema` in `schema.js` (requiring ratings between 1 and 5 and comments).
  - Any malformed data immediately triggers a `400 Bad Request` with descriptive error details.

- **Global Error Handling & Flash Feedback**:
  - Asynchronous route handlers use `wrapAsync` to forward exceptions to the centralized error middleware in `app.js`, which renders `views/listings/error.ejs` with status codes and error messages.
  - Session-backed flash messages (`express-session` + `connect-flash`) surface operation feedback via `res.locals.success` / `res.locals.error` and `views/includes/flash.ejs`.

---

## 🔮 Future Enhancements

- [ ] **User Authentication & Authorization**: User registration, login, and permissions using Passport.js.
- [x] **Reviews & Ratings**: Allow guests to leave reviews and 1–5 star ratings for stays.
- [ ] **Interactive Maps**: Integrate Mapbox SDK or Google Maps API for geolocation visualization.
- [ ] **Cloud Image Uploads**: Replace URL inputs with file uploads directly to Cloudinary or AWS S3.
- [ ] **Search & Filtering**: Search by location, title, or filter by category (Beachfront, Cabins, Iconic Cities).

---

## 👩‍💻 Author

**Anushka Rai**
- GitHub: [@anushka99rai-svg](https://github.com/anushka99rai-svg)

---

## 📄 License

This project is open-source and licensed under the [ISC License](LICENSE).
