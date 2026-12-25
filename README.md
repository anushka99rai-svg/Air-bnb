# 🌍 Wanderlust (Airbnb Clone)

[![Node.js](https://img.shields.io/badge/Node.js-24.13.0-green.svg?logo=node.js)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-5.x-lightgrey.svg?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-green.svg?logo=mongodb)](https://www.mongodb.com/)
[![Passport.js](https://img.shields.io/badge/Auth-Passport.js-blue.svg?logo=passport)](https://www.passportjs.org/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Render-46E3B7.svg?logo=render)](https://wanderlust-xeu7.onrender.com/listings)

A full-stack web application replicating core functionalities of **Airbnb**, built with **Node.js**, **Express.js**, **MongoDB**, **Passport.js**, **Cloudinary**, **Mapbox**, and **EJS**. Wanderlust follows an **MVC (Model-View-Controller)** architecture and allows users to sign up, log in, explore and filter curated stays by category, upload listing images to the cloud, view geocoded property locations on interactive maps, and manage property reviews and star ratings.

> 🌐 **Live Demo:** [https://wanderlust-xeu7.onrender.com/listings](https://wanderlust-xeu7.onrender.com/listings)

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Project Architecture](#-project-architecture)
- [RESTful Routes](#-restful-routes)
- [Prerequisites](#-prerequisites)
- [Installation & Setup](#-installation--setup)
- [Environment Variables](#-environment-variables)
- [Database Seeding](#-database-seeding)
- [Running the App](#-running-the-app)
- [Live Demo](#-live-demo)
- [Validation & Error Handling](#-validation--error-handling)
- [Future Enhancements](#-future-enhancements)
- [Author](#-author)
- [License](#-license)

---

## 🌟 Overview

**Wanderlust** is designed to provide travelers and hosts with a full-featured lodging marketplace experience. The application follows an **MVC pattern** with dedicated controllers (`controls/`), Mongoose models (`models/`), EJS views (`views/`), modular Express routers (`routes/`), cloud storage configuration (`cloudConfig.js`), and centralized auth/validation middleware (`middleware.js`). It includes Passport.js local authentication, owner/author-based authorization, Cloudinary image uploads via Multer, Mapbox forward geocoding and interactive maps, category filtering with a tax-display toggle, session-backed flash notifications, and client/server schema validation.

---

## ✨ Key Features

- **User Authentication & Authorization**:
  - User registration (`/signup`), login (`/login`), and logout (`/logout`) powered by **Passport.js** (`passport-local` and `passport-local-mongoose`).
  - Protected routes via `isLoggedIn`, `isOwner`, and `isreviewAuthor` middleware in `middleware.js`.
  - Automatic redirect back to the originally requested page after login (`saveUrl`).
- **Listing Management (Full CRUD)**:
  - **Create**: Authenticated users can add listings with a title, description, price, location, country, category, and uploaded image (`multer` + `multer-storage-cloudinary`), automatically geocoded to GeoJSON `Point` coordinates and linked to `req.user._id` as owner.
  - **Read**: Browse all stays in a responsive card grid, filter by category (`?category=...`), or open a listing's detail page with owner info, populated review authors, and an interactive Mapbox map.
  - **Update**: Only the listing owner can edit listing details (with optional replacement image upload and automatic re-geocoding when location changes).
  - **Delete**: Only the listing owner can remove a listing, triggering cascading deletion of all associated reviews via a Mongoose `findOneAndDelete` post hook.
- **Category Filtering & Tax Toggle**:
  - Filter listings by 10 categories (`Trending`, `Room`, `Iconic cities`, `Mountains`, `Castle`, `Fun pools`, `Camping`, `Farms`, `Boats`, `Igloo`) via `GET /listings?category=...`.
  - Responsive filter bar that collapses into a **Filters** toggle button on viewports below `768px`.
  - Interactive **"Display Total after taxes"** switch in `views/listings/index.ejs` to toggle `+ 18%GST` display on listing prices.
- **Cloud Image Uploads**:
  - Direct image uploads (`png`, `jpg`, `jpeg`) handled by `multer` and stored in the `wanderlust_DEV` folder on **Cloudinary** (`cloudConfig.js`), with thumbnail URL transformation on the edit page.
- **Interactive Maps & Geocoding**:
  - Forward geocoding via `@mapbox/mapbox-sdk` (`controls/listing.js` and `init/index.js`) converts `location` and `country` into `[lng, lat]` GeoJSON coordinates stored in `listing.geometry`.
  - Interactive **Mapbox GL JS** (`v3.37.0`) map with navigation controls and a red marker on `views/listings/show.ejs` (`public/js/map.js`).
- **Reviews & Star Ratings System**:
  - Authenticated users can submit ratings (`1` to `5`) using the `starability-basic` star rating UI (`public/css/rating.css`) and comments.
  - Community reviews render with `starability-result` star displays on the listing detail page.
  - Only the review author can delete their review, with `$pull` reference cleanup on the parent listing.
- **Session & Flash Notifications**:
  - Session management powered by `express-session` with MongoDB session storage (`connect-mongo`) and `SECRET` / `MONGODB_URI` environment configuration.
  - Dismissible success and error alert banners rendered via `connect-flash` and `views/includes/flash.ejs`, with `currUser`, `success`, and `error` exposed via `res.locals`.
- **Responsive & Modern UI**:
  - Templating powered by `ejs-mate` layouts (`views/layouts/boilerplate.ejs`) and modular partials (`navbar.ejs`, `footer.ejs`, `flash.ejs`).
  - Styled with **Bootstrap 6 (`v6.0.0-alpha.1`)**, responsive drawer navigation (`<dialog class="drawer drawer-end">`), Google Fonts, Font Awesome (`v7.3.1`), custom SVG compass favicon, and INR (`₹`) currency formatting.
- **Client & Server Validation & Error Handling**:
  - Client-side validation with `public/js/validateForm.js` and server-side **Joi** schemas (`schema.js`).
  - Custom `ExpressError` class, `wrapAsync` async wrapper, catch-all 404 handler, and `views/listings/error.ejs`.

---

## 🛠 Tech Stack

### **Backend**
- **Node.js (`24.13.0`)** - JavaScript runtime environment (`engines.node` in `package.json`)
- **Express.js (`^5.3.0`)** - Web framework with modular `express.Router()`
- **MongoDB & Mongoose (`^9.11.4`)** - NoSQL database and ODM with GeoJSON support and middleware hooks
- **Passport.js** (`passport`, `passport-local`, `passport-local-mongoose`) - Authentication and password hashing/salting
- **Cloudinary & Multer** (`cloudinary`, `multer`, `multer-storage-cloudinary`) - Cloud image storage and multipart form handling
- **Mapbox SDK** (`@mapbox/mapbox-sdk`) - Server-side forward geocoding
- **Express-Session, Connect-Mongo & Connect-Flash** - MongoDB-backed session management and flash alerts
- **Joi (`^18.3.2`)** - Server-side schema validation
- **Dotenv** - Environment variable loading in development
- **Method-Override** - HTTP verb simulation (`PATCH`, `DELETE`) for HTML forms

### **Frontend & Templating**
- **EJS (`^7.0.2`) & EJS-Mate** - Templating and layout engine
- **Bootstrap 6 (`v6.0.0-alpha.1`)** - Responsive grid, drawer, collapse, and UI utilities
- **Mapbox GL JS (`v3.37.0`)** - Interactive client-side maps
- **Font Awesome (`v7.3.1`)** - Vector icons
- **Custom CSS** - Layout, card, map, navbar, and Starability rating styles (`public/css/style.css`, `public/css/rating.css`)

---

## 📁 Project Architecture

```text
AirBnb/
├── controls/                 # MVC Controller handlers
│   ├── listing.js            # Listing CRUD, category filtering & Mapbox geocoding
│   └── review.js             # Review creation and deletion handlers
├── init/                     # Database initialization and seed data
│   ├── data.js               # Sample listing dataset with categories
│   └── index.js              # Seeds MongoDB with geocoded sample listings
├── models/                   # Mongoose schemas and data models
│   ├── listing.js            # Listing schema (image, geometry Point, category enum, owner & reviews refs, cascade delete hook)
│   ├── review.js             # Review schema (author ref, rating 1-5, comment, createdAt)
│   └── user.js               # User schema with passport-local-mongoose plugin
├── public/                   # Static assets served by Express
│   ├── css/
│   │   ├── rating.css        # Starability star rating styles
│   │   └── style.css         # Custom layout, card, navbar, and map styles
│   └── js/
│       ├── map.js            # Mapbox GL JS initialization & marker rendering
│       └── validateForm.js   # Client-side form validation script
├── routes/                   # Modular Express Router definitions
│   ├── listings.js           # Listing CRUD routes + Multer upload & Joi validation
│   ├── review.js             # Nested review routes (mergeParams: true)
│   └── user.js               # User signup, login, and logout routes
├── utils/                    # Helper utilities
│   ├── ExpressError.js       # Custom error class
│   └── wrapAsync.js          # Async wrapper for route handlers
├── views/                    # EJS templates
│   ├── includes/             # Shared partials
│   │   ├── flash.ejs         # Dismissible success & error flash alerts
│   │   ├── footer.ejs        # Footer component with links & social icons
│   │   └── navbar.ejs        # Responsive drawer navbar with search bar UI & auth-aware links
│   ├── layouts/
│   │   └── boilerplate.ejs   # Base layout with CDN links, SVG favicon & flash partial
│   ├── listings/             # Listing view templates
│   │   ├── edit.ejs          # Edit listing form (with image preview & category selection)
│   │   ├── error.ejs         # Error display page
│   │   ├── index.ejs         # Listings catalog with collapsible category filters & GST toggle
│   │   ├── new.ejs           # Create listing form
│   │   └── show.ejs          # Listing details, Starability reviews & Mapbox map
│   └── users/                # User authentication view templates
│       ├── login.ejs         # Login form
│       └── signup.ejs        # Sign up form
├── app.js                    # Entry point: DB connection, session/passport/flash setup, router mounting & error middleware
├── cloudConfig.js            # Cloudinary & Multer-Storage-Cloudinary configuration
├── middleware.js             # Auth, ownership, redirect URL, and review validation middleware
├── schema.js                 # Joi validation schemas (listings & reviews)
├── package.json              # Project metadata, scripts, and dependencies
├── .gitignore                # Git ignore rules
└── README.md                 # Project documentation
```

---

## 🧭 RESTful Routes

The application follows REST conventions across `routes/listings.js`, `routes/review.js`, and `routes/user.js`:

### Listings Routes (`/listings`)

| HTTP Method | Route | Middleware | Description | Action / View |
|:---|:---|:---|:---|:---|
| **GET** | `/` | — | Root health check | Simple landing message |
| **GET** | `/listings` | — | Display all listings (supports `?category=...`) | `controls/listing.js` (`showAll`) → `views/listings/index.ejs` |
| **GET** | `/listings/new` | `isLoggedIn` | Form to create a new listing | `controls/listing.js` (`showNew`) → `views/listings/new.ejs` |
| **POST** | `/listings` | `isLoggedIn`, `upload.single`, `validateListing` | Create a new listing with image & geocoding | `controls/listing.js` (`addNew`) → Save & redirect to `/listings` |
| **GET** | `/listings/:id` | — | Show listing details, owner, reviews & map | `controls/listing.js` (`showListing`) → `views/listings/show.ejs` |
| **GET** | `/listings/:id/edit` | `isLoggedIn`, `isOwner` | Form to edit an existing listing | `controls/listing.js` (`showEdit`) → `views/listings/edit.ejs` |
| **PATCH** | `/listings/:id` | `isLoggedIn`, `isOwner`, `upload.single`, `validateListing` | Update listing, optional image & coordinates | `controls/listing.js` (`editListing`) → Save & redirect to `/listings/:id` |
| **DELETE** | `/listings/:id` | `isLoggedIn`, `isOwner` | Delete a listing and its reviews | `controls/listing.js` (`deleteListing`) → Redirect to `/listings` |

### Reviews Routes (`/listings/:id/reviews`)

| HTTP Method | Route | Middleware | Description | Action / View |
|:---|:---|:---|:---|:---|
| **POST** | `/listings/:id/reviews` | `isLoggedIn`, `validateReview` | Create a new review for a listing | `controls/review.js` (`addReview`) → Save & redirect to `/listings/:id` |
| **DELETE** | `/listings/:id/reviews/:reviewId` | `isLoggedIn`, `isreviewAuthor` | Delete a review from a listing | `controls/review.js` (`deleteReview`) → `$pull` ref & redirect to `/listings/:id` |

### User & Authentication Routes (`/`)

| HTTP Method | Route | Middleware | Description | Action / View |
|:---|:---|:---|:---|:---|
| **GET** | `/signup` | — | Render user registration form | `views/users/signup.ejs` |
| **POST** | `/signup` | — | Register and log in a new user | Create user via `User.register`, log in & redirect to `/listings` |
| **GET** | `/login` | — | Render user login form | `views/users/login.ejs` |
| **POST** | `/login` | `saveUrl`, `passport.authenticate` | Authenticate existing user | Flash success & redirect to saved URL or `/listings` |
| **GET** | `/logout` | — | Log out the current user | End session via `req.logout` & redirect to `/listings` |

---

## 📋 Prerequisites

Before running the project locally, ensure you have:

- [Node.js](https://nodejs.org/) (`24.13.0` specified in `package.json` `engines`)
- [MongoDB](https://www.mongodb.com/) (a [MongoDB Atlas](https://www.mongodb.com/atlas) URI or local [MongoDB Community Server](https://www.mongodb.com/try/download/community) running on port `27017`)
- A [Cloudinary](https://cloudinary.com/) account (for image uploads)
- A [Mapbox](https://www.mapbox.com/) access token (for geocoding and interactive maps)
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

3. **Configure environment variables** (see [Environment Variables](#-environment-variables) below).

4. **Verify MongoDB Connection**:
   Use a **MongoDB Atlas** cluster URI in `MONGODB_URI`, or ensure your local MongoDB daemon is running if using a local URI (`mongodb://127.0.0.1:27017/wanderlust`):
   ```bash
   # On macOS/Linux (using Homebrew/systemd)
   brew services start mongodb-community
   # Or on Windows (PowerShell / Command Prompt as Admin)
   net start MongoDB
   ```

   > Both `app.js` and `init/index.js` connect to the MongoDB URI defined in `MONGODB_URI` (via `.env`).

---

## 🔐 Environment Variables

Create a `.env` file in the root directory (ignored by Git via `.gitignore`) with the following keys:

```env
MONGODB_URI=your_mongodb_connection_string
SECRET=your_session_secret_key
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
MAP_TOKEN=your_mapbox_access_token
```

---

## 📦 Database Seeding

To populate your MongoDB database with sample vacation stays (each automatically geocoded via Mapbox):

```bash
node init/index.js
```

You should see:
```text
Connection succesful
Data saved succesfully
```

---

## 💻 Running the App

Start the Express server:

```bash
node app.js
```

Or with `nodemon` for auto-reloading during development:
```bash
npx nodemon app.js
```

Once started, open your browser and navigate to:
```text
http://localhost:8080/listings
```

---

## 🌐 Live Demo

The application is deployed on **Render** and backed by **MongoDB Atlas**:

- **Live App:** [https://wanderlust-xeu7.onrender.com/listings](https://wanderlust-xeu7.onrender.com/listings)

### Deployment Notes (Render)
- Configure the same keys from [Environment Variables](#-environment-variables) (`MONGODB_URI`, `SECRET`, `CLOUD_NAME`, `API_KEY`, `API_SECRET`, `MAP_TOKEN`) in Render's **Environment** settings.
- Allow Render's outbound connections in **MongoDB Atlas → Network Access** (e.g., `0.0.0.0/0`).
- Use `node app.js` as the start command.

---

## 🛡 Validation & Error Handling

- **Client-Side Validation**:
  Forms use Bootstrap validation attributes alongside custom validation logic in `public/js/validateForm.js`.
- **Server-Side Validation**:
  - Listing payloads are validated by `validateListing` in `routes/listings.js` against `listingSchema` in `schema.js`.
  - Review payloads are validated by `validateReview` in `middleware.js` against `reviewSchema` in `schema.js` (ratings `1`–`5` and non-empty comment).
  - Invalid payloads throw an `ExpressError` with `400 Bad Request`.
- **Global Error Handling & Flash Feedback**:
  - Async route handlers use `wrapAsync` to forward errors to the centralized error middleware in `app.js`, which renders `views/listings/error.ejs`.
  - Session-backed flash messages (`express-session` + `connect-flash`) surface operation feedback via `res.locals.success` / `res.locals.error` and `views/includes/flash.ejs`.

---

## 🔮 Future Enhancements

- [x] **User Authentication & Authorization**: Registration, login, and ownership/author permissions using Passport.js.
- [x] **Reviews & Star Ratings**: 1–5 star ratings (`starability`) and review management.
- [x] **MVC Refactoring**: Controllers separated into `controls/listing.js` and `controls/review.js`.
- [x] **Interactive Maps**: Mapbox forward geocoding and Mapbox GL JS property maps.
- [x] **Cloud Image Uploads**: Multer + Cloudinary image upload and storage.
- [x] **Category Filtering & Tax Toggle**: Category filter bar with responsive mobile collapse and GST price toggle.
- [ ] **Location Search**: Wire the navbar search form in `views/includes/navbar.ejs` to filter listings by location/destination on the backend.

---

## 👩‍💻 Author

**Anushka Rai**
- GitHub: [@anushka99rai-svg](https://github.com/anushka99rai-svg)

---

## 📄 License

This project is open-source and licensed under the [ISC License](LICENSE).
