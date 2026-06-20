# ShopEZ E-Commerce Platform
## Full Stack Development (MERN) Project Documentation

### 1. Introduction
- **Project Title**: ShopEZ E-Commerce Platform
- **Team Members and Roles**:
  - *Frontend Developer*: [Enter Name] - Built responsive UI layout components, page routing, and state handlers.
  - *Backend Developer*: [Enter Name] - Set up Express server routes, controllers, middleware, and database models.
  - *Database Administrator*: [Enter Name] - Modeled Mongoose database schemas, indexing, and seed scripts.
  - *UI/UX Designer*: [Enter Name] - Structured the light/dark themes, CSS layout rules, and interactive elements.

---

### 2. Project Overview
- **Purpose**: ShopEZ is a robust, full-featured MERN (MongoDB, Express.js, React, Node.js) stack e-commerce platform designed to deliver a smooth and secure online shopping experience. It connects a React-based frontend with a modular Node.js API to process product catalog browsing, cart operations, user/admin authentication, and transactional checkouts.
- **Core Features**:
  - *Secure Authentication*: Dual user-authentication structures supporting role-based logins (Customer vs. Admin) backed by JWT (JSON Web Tokens) and bcrypt password hashing. Regular sign-ups register as Customers (`usertype: "user"` by default), and the database includes a pre-seeded Admin account.
  - *Interactive Product Catalog*: Dynamic grid sorting and filtering by categories (Mobiles, Electronics, Sports-Equipment, Fashion, Groceries), gender (Men, Women, Unisex), and text searches.
  - *Advanced Details View*: Dedicated product pages featuring visual image carousels, responsive item attributes (size selection or storage capacity), live pricing computations, and a reviews section.
  - *Persistent Shopping Cart*: Fully synchronized database-driven shopping cart allowing item additions, quantity manipulation, and item removal linked to user sessions.
  - *Checkout & Invoice System*: Real-time billing calculations including MRP, discounts, shipping fee exemption (free delivery for all orders), and standard 18% GST calculation. Supports UPI, Card, Net Banking, and Cash on Delivery payment options.
  - *User Profile & Order History*: Interactive user area showing current registration details and a detailed order history log, complete with active status trackers and cancellation triggers.
  - *Admin Dashboard & Inventory Control*: Central management suite exposing high-level sales statistics (Total Revenue, Active Users, Total Products, Total Orders), live inventory tables (Create, Read, Update, Delete products), order execution tracking (Updating status from "Pending" through "Delivered"), and user account promotions/deletions.

---

### 3. Architecture
The application implements a decoupled client-server architecture with the database acting as a single source of truth:

```mermaid
graph TD
 Client[React Frontend - Vite] <-->|HTTP REST APIs + JWT Bearer| Server[Node.js / Express API Server]
 Server <-->|Mongoose ODM| DB[(MongoDB Database)]
```

- **Frontend (Client)**: Built using React 18 and Vite for fast HMR (Hot Module Replacement). State management is unified under React component states (`useState`, `useEffect`) and localStorage for user session storage. Styled using Vanilla CSS variables supporting responsive designs and custom light/dark color palettes.
- **Backend (Server)**: Powered by Node.js and Express.js. Configured with standard security middleware including `cors` (restricted to frontend origins) and `express.json()`. Implements a controller-router pattern to divide logic, with custom token verification middleware (`authMiddleware.js`) and error handlers (`errorMiddleware.js`).
- **Database (MongoDB)**: Utilizes MongoDB utilizing Mongoose ODM schemas. The models comprise:
  1. **User Model**: Contains username, email, password, and usertype (Admin/Customer).
  2. **Product Model**: Stores product metadata including title, description, mainImg, carousel, sizes, category, gender, price, discount, and reviews.
  3. **Admin Model**: Separate configuration collection containing dedicated administrative settings (like banner images).
  4. **Cart Model**: Stores database records mapping users to their selected items, prices, sizes, and quantities.
  5. **Order Model**: Stores permanent invoice snapshots containing shipping addresses, item quantities, delivery timetables, and order tracking statuses.

---

### 4. Setup Instructions
#### Prerequisites
- **Node.js** (v18.0.0 or higher recommended)
- **npm** (bundled with Node.js)
- **MongoDB Community Server** (running locally on port 27017) or a **MongoDB Atlas** account.

#### Installation Steps
1. **Extract/Clone the Repository**
   ```bash
   cd ShopEZ-Session1
   ```
2. **Install Client Dependencies**
   ```bash
   cd ShopEZ/client
   npm install
   ```
3. **Install Server Dependencies**
   ```bash
   cd ../server
   npm install
   ```
4. **Configure Environment Variables**
   Create a new file named `.env` in the root of the `server/` directory and populate it with:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/shopez
   CLIENT_URL=http://localhost:5173
   JWT_SECRET=your_jwt_secret_change_in_production
   NODE_ENV=development
   ```
   *Note: Environment variables for Vite are set up in `client/.env` containing:*
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
5. **Start Database Service**
   Ensure your local MongoDB daemon is running:
   - **Windows (PowerShell)**: `Start-Service MongoDB`
   - **macOS/Linux**: `brew services start mongodb-community`

---

### 5. Folder Structure
```
ShopEZ E-Commerce Application/
├── client/                  # Frontend Application (React + Vite)
│   ├── public/              # Static asset folder
│   │   └── images/          # Seeded product images
│   ├── src/                 # React source files
│   │   ├── assets/          # Icons and general styling assets
│   │   ├── components/      # Reusable interface widgets
│   │   │   ├── Navbar.jsx   # Main navigation, categories, search, theme toggler
│   │   │   └── Footer.jsx   # Info footer
│   │   ├── pages/           # View pages / routing screens
│   │   │   ├── Home.jsx           # Main home page with promotional slider
│   │   │   ├── Products.jsx       # Filterable catalog product grid
│   │   │   ├── ProductDetails.jsx # Detailed specs, reviews, and add-to-cart
│   │   │   ├── Cart.jsx           # Cart items summary and quantity adjustments
│   │   │   ├── Checkout.jsx       # Shipping form and payment selection
│   │   │   ├── Orders.jsx         # User transaction history list
│   │   │   ├── Profile.jsx        # Profile details, logout, and admin panel entry
│   │   │   ├── Login.jsx          # User login page
│   │   │   ├── Register.jsx       # User register page (dropdown removed)
│   │   │   └── Admin.jsx          # Admin control dashboard
│   │   ├── App.jsx          # Main routing table and view layout container
│   │   ├── index.css        # Theme palettes, resets, and layout CSS
│   │   └── main.jsx         # React DOM mounting entrypoint
│   ├── package.json         # Client dependencies & scripts
│   └── vite.config.js       # Vite bundler configurations
│
└── server/                  # Backend REST API Server (Node + Express)
    ├── config/              # Configuration files
    │   ├── db.js            # MongoDB Mongoose database connector
    │   └── seeder.js        # Seed handler (inserts 15 items & seeds default Admin)
    ├── controllers/         # Express Route Handlers (Business Logic)
    │   ├── authController.js    # JWT signup, login, and logout endpoints
    │   ├── userController.js    # User profile getters and updates
    │   ├── productController.js # Product lists, CRUD, and reviews
    │   ├── cartController.js    # Shopping cart CRUD operations
    │   └── orderController.js   # Checkout validation and order cancellation
    ├── middleware/          # Security, filter, and error catchers
    │   ├── authMiddleware.js    # JWT validation and Admin check guards
    │   └── errorMiddleware.js   # Express error catcher and 404 response handler
    ├── models/              # Mongoose Database Data Models
    │   ├── User.js          # User records schema
    │   ├── Product.js       # Catalog item schema (contains nested review schema)
    │   ├── Admin.js         # Global admin configurations (banner URL)
    │   ├── Cart.js          # User active cart item schema
    │   └── Order.js         # Order summary schema
    ├── routes/              # Express Router endpoints
    │   ├── authRoutes.js    # Auth routing paths
    │   ├── userRoutes.js    # Profile routing paths
    │   ├── productRoutes.js # Product and review routing paths
    │   ├── cartRoutes.js    # Cart routing paths
    │   ├── orderRoutes.js   # Order transaction paths
    │   └── adminRoutes.js   # Admin dashboard, stats, reseed, and banner configurations
    ├── .env                 # Server variables file
    ├── index.js             # Application entrypoint & server bootstrap
    └── package.json         # Server dependencies & nodemon runner scripts
```

---

### 6. Running the Application
To run the application locally in development mode, open two separate terminal instances:

* **Terminal 1: Backend Server**
  ```bash
  cd ShopEZ/server
  npm run dev
  ```
  Launches the Express API server on **http://localhost:5000** (using nodemon).
  
* **Terminal 2: Frontend Client**
  ```bash
  cd ShopEZ/client
  npm run dev
  ```
  Launches the Vite development server on **http://localhost:5173**.

---

### 7. API Documentation
All API endpoints are prefixed with `/api` and expect JSON payloads where appropriate.

#### 1. Authentication & Profile
- `POST /api/auth/register` - Registers a new user. Role is defaulted to `"user"` on the backend.
  - Payload: `{ username, email, password }`
- `POST /api/auth/login` - Authenticates user. Returns user data and JWT token.
  - Payload: `{ email, password }`
- `POST /api/auth/logout` - Logs user out.
  - Security: Required headers `[Authorization: Bearer <Token>]`
- `GET /api/users/:id` - Fetches user profile data.
- `PUT /api/users/:id` - Updates user profile data (username, email).
  - Payload: `{ username, email }`

#### 2. Products Catalog (`/api/products`)
- `GET /` - Returns product list.
- `GET /:id` - Returns product matching target ID.
- `POST /` - Creates a new product.
  - Security: Required headers `[Authorization: Bearer <Token>]` (Admin-only)
  - Payload: `{ title, description, mainImg, carousel, sizes, category, gender, price, discount }`
- `PUT /:id` - Updates an existing product details.
  - Security: Required headers `[Authorization: Bearer <Token>]` (Admin-only)
- `DELETE /:id` - Deletes product from inventory.
  - Security: Required headers `[Authorization: Bearer <Token>]` (Admin-only)
- `POST /:id/reviews` - Adds a review rating and comment to a product.
  - Payload: `{ name, rating, comment }`

#### 3. Shopping Cart (`/api/cart`)
- `GET /:userid` - Returns active cart item documents.
- `POST /add` - Adds or updates items in the user's cart.
  - Payload: `{ userId, title, description, mainImg, size, quantity, price, discount }`
- `PUT /update` - Modifies cart item quantity.
  - Payload: `{ id, quantity }`
- `DELETE /:id` - Removes a product item by database cart item ID.

#### 4. Order Processing (`/api/orders`)
- `POST /` - Submits a checkout order and clears the user's active cart.
  - Payload: `{ userId, name, email, mobile, address, pincode, paymentMethod }`
- `GET /:userid` - Fetches order history for a specific user.
- `PUT /:id/cancel` - Cancels an active order.
  - Payload: `{ cancellationReason }`

#### 5. Admin Utilities (`/api/admin`)
- `GET /stats` - Fetches database totals (users, products, orders) and active banner image URL.
  - Security: Required headers `[Authorization: Bearer <Token>]` (Admin-only)
- `GET /users` - Returns a list of all registered user profiles.
  - Security: Required headers `[Authorization: Bearer <Token>]` (Admin-only)
- `GET /orders` - Returns all orders in the system.
  - Security: Required headers `[Authorization: Bearer <Token>]` (Admin-only)
- `PUT /orders/:id/status` - Updates tracking status of an order.
  - Security: Required headers `[Authorization: Bearer <Token>]` (Admin-only)
  - Payload: `{ orderStatus }`
- `GET /banner` - Retrieves the current promo banner.
- `POST /banner` - Sets the promo banner URL.
  - Security: Required headers `[Authorization: Bearer <Token>]` (Admin-only)
  - Payload: `{ bannerUrl }`
- `GET /reseed` & `POST /reseed` - Reseed products database.
  - Security: Required headers `[Authorization: Bearer <Token>]` (Admin-only)

---

### 8. Authentication & Authorization
ShopEZ utilizes a JWT Bearer Token protocol to protect user resources and implement role-based controls:

```
[Client Login] ──> Hashed Verify (bcrypt) ──> Generate JWT (jsonwebtoken) ──> [Saved in LocalStorage]
[Client Request] ──> Headers: Authorization: Bearer <Token> ──> Express authMiddleware ──> Access Granted
```

- **Token Generation**: Upon successful login or registration, the backend signs a JSON Web Token payload containing the user's Mongoose ID (id) using the secret string stored in `JWT_SECRET`.
- **Request Verification**: Protected routes on both frontend and backend use this token:
  - **Backend**: The `protect` middleware checks for the presence of the Bearer token inside the request's Authorization header, decrypts it using `jwt.verify()`, and attaches the resulting Mongoose user record (`req.user`) to the request object.
  - **Frontend**: Intercepts protected page links (e.g. Profile, Checkout, Admin area) and attaches the token found in localStorage to all fetch headers.
  - **Role Protection**: Admin routes are doubly protected. After going through the `protect` check, requests must pass the `admin` validation, which ensures that `req.user.usertype === 'admin'` before executing administrative controllers.

---

### 9. User Interface Design & Themes
- **Light/Dark Toggle**: The theme toggler on the navigation bar updates CSS custom variables inside `index.css` dynamically.
- **Pages**:
  - **Landing Page**: Features a large carousel/hero banner (dynamic URL editable by Admin), a neat category circle slider, and a trending products grid.
  - **Catalog Page (Products)**: Grid display of items, with categories/gender sidebar filters, search field, and sorting options (low to high, discount, etc.).
  - **Login / Register Page**: Sleek, focused forms. The role-selection dropdown is completely removed; all registration flows default to Customer.
  - **Product Details**: Product gallery, size option buttons, quantity controller, and community reviews list.
  - **Shopping Cart**: Item quantity increment/decrement, list deletions, and real-time total invoice breakdown (inclusive of 18% GST).
  - **Checkout / Payment**: Split screen containing shipping forms, payment method selection (UPI, Credit Card, COD, etc.), and invoice summary.
  - **Admin Dashboard**: Toggle panels for database statistics, managing inventory (adding, updating, and removing products), managing order statuses, and changing the banner.

---

### 10. Testing
Currently, testing of API endpoints and UI widgets can be conducted through manual verification:
#### Manual Test Flow Checklist
1. **Authentication Test**: Register a customer account, log out, and log back in. Verify if credentials generate appropriate error messages.
2. **Catalog Navigation**: Apply various category, gender, and sorting configurations. Check search functionality.
3. **Shopping Cart**: Add products, update quantities, choose sizes, and check if calculations match expected outcomes.
4. **Checkout Procedure**: Populate the delivery fields, choose payment method, and complete order. Verify if the cart is cleared post-purchase.
5. **Profile Checks**: Navigate to the user profile. Ensure the order history matches recent checkouts. Cancel an order and verify the status update.
6. **Admin Verification**: Log in with the pre-seeded admin account (`admin@shopez.com` / `admin123`). Access dashboard metrics, order status logs, reseed the database, and create/edit catalog products.

#### Automated Integration Recommendations
- *Backend Testing*: Integrate `mocha`/`jest` combined with `supertest` to test controllers and route access protections.
- *Frontend Testing*: Configure `vitest` with `@testing-library/react` to test page rendering and Mock API interactions.

---

### 11. Known Issues & Limitations
1. **Form Fields Validation**: Client-side forms check for basic presence/length but do not strictly validate email domains or phone formats before submitting.
2. **Dynamic Seeder Checks**: The seeder resets the products database when explicitly triggered by the Admin panel.
3. **Mismatched Admin Privileges**: Admin users cannot buy products directly in client mode (this is protected both in the UI and backend controllers).

---

### 12. Future Enhancements
- *Online Payment Gateway*: Integrate actual credit/debit card processors or gateways like Stripe or Razorpay.
- *Real-time Stock Control*: Subtract item amounts from product inventories upon checkout and block "Add to Cart" triggers when items go out of stock.
- *Review System Implementation*: Refactor Mongoose database reviews schema to support image attachments and verified purchaser badges.
- *Automated Email Invoices*: Use mail services (like nodemailer) to send automated invoice PDFs to customer emails.
- *Search Engine Optimization (SEO)*: Implement server-side rendering or React Helmet meta-tag controllers to inject metadata on dynamic catalog routes.
