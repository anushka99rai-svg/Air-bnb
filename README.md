# 🌍 Wanderlust (Airbnb Clone)

[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-green.svg?logo=node.js)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-5.x-lightgrey.svg?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-green.svg?logo=mongodb)](https://www.mongodb.com/)
[![Passport.js](https://img.shields.io/badge/Auth-Passport.js-blue.svg?logo=passport)](https://www.passportjs.org/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)

A full-stack web application replicating core functionalities of **Airbnb**, built with **Node.js**, **Express.js**, **MongoDB**, **Passport.js**, and **EJS**. Wanderlust follows an **MVC (Model-View-Controller)** architecture and allows users to sign up, log in, explore, create, edit, and manage curated travel accommodation listings around the world, as well as share and manage property reviews and ratings.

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

**Wanderlust** is designed to provide travelers and hosts with an intuitive lodging marketplace experience. The application follows an **MVC pattern** with dedicated controllers (`controls/`), Mongoose models (`models/`), EJS views (`views/`), modular Express routers (`routes/`), and centralized auth/validation middleware (`middleware.js`). It includes Passport.js local authentication, owner/author-based authorization, session-backed flash notifications, relational data modeling (users, listings, and reviews with cascading delete cleanup), and schema validation on both client and server sides.

---

## ✨ Key Features

- **User Authentication & Authorization**:
  - User registration (`/signup`), login (`/login`), and logout (`/logout`) powered by **Passport.js** (`passport-local` and `passport-local-mongoose`).
  - Protected routes via `isLoggedIn`, `isOwner`, and `isreviewAuthor` middleware in `middleware.js`.
  - Automatic redirect back to the originally requested page after login (`saveUrl`).
- **Listing Management (Full CRUD)**:
  - **Create**: Authenticated users can add new listings with custom titles, descriptions, pricing, locations, countries, and images (automatically linked to `req.user._id` as owner).
  - **Read**: Explore all property listings in a responsive card grid, or click into a listing for detailed views with owner and populated review author info (with flash error redirection if a listing ID is not found).
  - **Update**: Only the listing owner can edit listing details via pre-filled forms and redirect back to the listing's detail page.
  - **Delete**: Only the listing owner can remove a listing, with cascading deletion of all associated reviews.
- **Reviews & Ratings System**:
  - Authenticated users can leave reviews with ratings (1 to 5) and comments for any property.
  - View all community reviews presented in a clean card layout on the listing details page.
  - Only the review author can delete their review, with automatic Mongoose `$pull` reference cleanup from the parent listing.
- **MVC Architecture & Modular Routing**:
  - Separation of concerns across `models/`, `views/`, `controls/`, `routes/`, and `middleware.js` (using `mergeParams: true` in `routes/review.js` for nested review routes).
- **Session & Flash Notifications**:
  - Cookie-based session management powered by `express-session`.
  - Dismissible success and error alert banners rendered via `connect-flash` and `views/includes/flash.ejs`, with `currUser`, `success`, and `error` exposed globally via `res.locals`.
- **Responsive & Modern UI**:
  - Templating powered by `ejs-mate` layouts and modular EJS partials (Navbar, Footer, Flash alerts).
  - Styling using Bootstrap 6 (Alpha), Google Fonts (`Google Sans`, `Plus Jakarta Sans`, `DM Sans`), and Font Awesome.
  - Currency localized display in Indian Rupees (INR).
- **Client & Server Validation**:
  - Client-side form validation feedback with `public/js/validateForm.js`.
  - Server-side schema verification powered by **Joi** (`schema.js`) for listings and reviews.
- **Centralized Error Handling**:
  - Custom `ExpressError` class for standard HTTP status codes.
  - `wrapAsync` utility function to catch and forward asynchronous exceptions without crashing the server.
  - Dedicated error display page (`views/listings/error.ejs`) and catch-all 404 handler.
- **Database Seeding**:
  - Pre-configured dataset with curated vacation stays across global destinations.

---

## 🛠 Tech Stack

### **Backend**
- **Node.js** - Asynchronous event-driven JavaScript runtime environment
- **Express.js** - Fast, minimalist web framework with modular `express.Router()`
- **MongoDB** - NoSQL document database
- **Mongoose** - MongoDB object modeling for Node.js
- **Passport.js** (`passport`, `passport-local`, `passport-local-mongoose`) - Authentication and password hashing/salting middleware
- **Express-Session** - Session middleware for managing user sessions and cookies
- **Connect-Flash** - Flash message middleware for displaying one-time success/error alerts
- **Joi** - Schema description language and server-side data validator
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
├── controls/                 # MVC Controller handlers
│   ├── listing.js            # Listing controller actions (showAll, showNew, addNew, showListing, showEdit, editListing, deleteListing)
│   └── review.js             # Review controller actions (addReview, deleteReview)
├── init/                     # Database initialization and seed data
│   ├── data.js               # Sample listing dataset
│   └── index.js              # Script to populate MongoDB with initial data and default owner
├── models/                   # Mongoose schemas and data models
│   ├── listing.js            # Listing schema (owner ref, reviews ref & cascade delete hook)
│   ├── review.js             # Review schema (author ref, rating 1-5, comment)
│   └── user.js               # User schema with passport-local-mongoose plugin
├── public/                   # Static assets served by Express
│   ├── css/
│   │   └── style.css         # Custom layout, card, and navbar styles
│   └── js/
│       └── validateForm.js   # Client-side form validation script
├── routes/                   # Modular Express Router definitions
│   ├── listings.js           # Listing CRUD routes mapped to controls/listing.js
│   ├── review.js             # Nested review routes (mergeParams: true)
│   └── user.js               # User signup, login, and logout routes
├── utils/                    # Helper utilities
│   ├── ExpressError.js       # Custom error class
│   └── wrapAsync.js          # Async wrapper middleware for route handlers
├── views/                    # EJS templates
│   ├── includes/             # Shared partials
│   │   ├── flash.ejs         # Dismissible success & error flash alert partial
│   │   ├── footer.ejs        # Footer component with links & social icons
│   │   └── navbar.ejs        # Responsive navigation bar (auth-aware links)
│   ├── layouts/
│   │   └── boilerplate.ejs   # Base layout with CDN links, flash partial, & boilerplate markup
│   ├── listings/             # Listing view templates
│   │   ├── edit.ejs          # Edit listing form
│   │   ├── error.ejs         # Error display page
│   │   ├── index.ejs         # All listings catalog page
│   │   ├── new.ejs           # Create listing form
│   │   └── show.ejs          # Listing details view with review form & list
│   └── users/                # User authentication view templates
│       ├── login.ejs         # Login form
│       └── signup.ejs        # Sign up form
├── app.js                    # Entry point: DB connection, session/passport/flash setup, router mounting & error middleware
├── middleware.js             # Auth, ownership, redirect URL, and review validation middleware
├── schema.js                 # Joi validation schemas (listings & reviews)
├── package.json              # Project metadata, scripts, and dependencies
├── .gitignore                # Git ignore rules
└── README.md                 # Project documentation
```

---

## 🧭 RESTful Routes

The application follows standard REST architectural conventions, organized into modular routers in `routes/listings.js`, `routes/review.js`, and `routes/user.js`:

### Listings Routes (`/listings`)

| HTTP Method | Route | Middleware | Description | Action / View |
|:---|:---|:---|:---|:---|
| **GET** | `/` | — | Root health check | Simple landing message |
| **GET** | `/listings` | — | Display list of all listings | `controls/listing.js` (`showAll`) → `views/listings/index.ejs` |
| **GET** | `/listings/new` | `isLoggedIn` | Form to create a new listing | `controls/listing.js` (`showNew`) → `views/listings/new.ejs` |
| **POST** | `/listings` | `validateListing`, `isLoggedIn` | Create a new listing | `controls/listing.js` (`addNew`) → Save with owner, flash success & redirect to `/listings` |
| **GET** | `/listings/:id` | — | Show specific listing, owner & reviews | `controls/listing.js` (`showListing`) → `views/listings/show.ejs` (or flash error & redirect if missing) |
| **GET** | `/listings/:id/edit` | `isLoggedIn`, `isOwner` | Form to edit an existing listing | `controls/listing.js` (`showEdit`) → `views/listings/edit.ejs` |
| **PATCH** | `/listings/:id` | `validateListing`, `isLoggedIn`, `isOwner` | Update a specific listing | `controls/listing.js` (`editListing`) → Update DB, flash success & redirect to `/listings/:id` |
| **DELETE** | `/listings/:id` | `isLoggedIn`, `isOwner` | Delete a specific listing | `controls/listing.js` (`deleteListing`) → Delete listing & associated reviews, flash success & redirect to `/listings` |

### Reviews Routes (`/listings/:id/reviews`)

| HTTP Method | Route | Middleware | Description | Action / View |
|:---|:---|:---|:---|:---|
| **POST** | `/listings/:id/reviews` | `isLoggedIn`, `validateReview` | Create a new review for a listing | Validate, save review with author, push ref to listing & redirect to `/listings/:id` |
| **DELETE** | `/listings/:id/reviews/:reviewId` | `isLoggedIn`, `isreviewAuthor` | Delete a review from a listing | Remove review document, `$pull` ref from listing & redirect to `/listings/:id` |

### User & Authentication Routes (`/`)

| HTTP Method | Route | Middleware | Description | Action / View |
|:---|:---|:---|:---|:---|
| **GET** | `/signup` | — | Render user registration form | `views/users/signup.ejs` |
| **POST** | `/signup` | — | Register and log in a new user | Create user via `User.register`, log in, flash welcome & redirect to `/listings` |
| **GET** | `/login` | — | Render user login form | `views/users/login.ejs` |
| **POST** | `/login` | `saveUrl`, `passport.authenticate` | Authenticate existing user | Flash success & redirect to saved URL or `/listings` |
| **GET** | `/logout` | — | Log out the current user | End session via `req.logout`, flash message & redirect to `/listings` |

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
Connection succesful
Data saved succesfully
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
  - Incoming review requests are validated by `validateReview` in `middleware.js` against `reviewSchema` in `schema.js` (requiring ratings between 1 and 5 and comments).
  - Any malformed data immediately triggers a `400 Bad Request` with descriptive error details.

- **Global Error Handling & Flash Feedback**:
  - Asynchronous route handlers use `wrapAsync` to forward exceptions to the centralized error middleware in `app.js`, which renders `views/listings/error.ejs` with status codes and error messages.
  - Session-backed flash messages (`express-session` + `connect-flash`) surface operation feedback via `res.locals.success` / `res.locals.error` and `views/includes/flash.ejs`.

---

## 🔮 Future Enhancements

- [x] **User Authentication & Authorization**: User registration, login, and ownership/author permissions using Passport.js.
- [x] **Reviews & Ratings**: Allow guests to leave reviews and 1–5 star ratings for stays.
- [x] **MVC Refactoring**: Separate controller logic into `controls/` (`controls/listing.js` implemented; `controls/review.js` created).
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
