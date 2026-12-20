# VivahMyntra — Your Wedding, Our Services 👑💍

> **India's Premier Wedding Planning Marketplace & Vendor Reservation Platform**  
> Celebrating Sacred Unions with Royal Elegance, Transparent Pricing, and Guaranteed Date Availability.

[![License: ISC](https://img.shields.io/badge/License-ISC-641B2E.svg)](https://opensource.org/licenses/ISC)
[![React](https://img.shields.io/badge/Frontend-React%2019%20%7C%20Vite%208-C9A45C.svg)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Styling-TailwindCSS%20v4-38B2AC.svg)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express%205-339933.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248.svg)](https://www.mongodb.com/atlas)
[![Razorpay](https://img.shields.io/badge/Payments-Razorpay%20Gateway-0C2340.svg)](https://razorpay.com/)
[![Meta WhatsApp](https://img.shields.io/badge/Notifications-Meta%20WhatsApp%20Cloud%20API-25D366.svg)](https://developers.facebook.com/)

---

## 📖 Overview

**VivahMyntra** bridges royal heritage wedding traditions with modern digital transparency. Designed for Indian couples and families, it eliminates double-booking chaos and opaque vendor pricing. Couples can browse verified banquet halls, caterers, photographers, decorators, DJs, bridal wear, and mehendi artists, check real-time date availability, lock dates with secure online advance payments, and receive official printable booking vouchers.

Vendors receive an all-in-one portal to manage online bookings, block offline dates, track payouts, and communicate directly with clients via WhatsApp and phone. Administrators have full visibility into platform analytics, vendor verification, revenue, and automated notification logs.

---

## ✨ Key Features

### 👰 Customer Portal
- **Royal Heritage Visual Aesthetic:** Traditional palette featuring Royal Maroon (`#641B2E`), Deep Burgundy (`#3B101D`), Antique Gold (`#C9A45C`), and Warm Ivory (`#FFF8ED`) with Playfair Display typography.
- **Date Availability Calendar:** Live 7-day schedule tracker displaying booked, reserved, and open auspicious dates.
- **Hierarchical Location Search:** Pinpoint wedding services by State, District, and Village/Locality across India.
- **Secure Online Advance Booking:** Direct integration with Razorpay for online advance deposits, locking dates instantly and leaving remaining balances for offline settlement.
- **Digital Vouchers & PDF Receipts:** Browser-printable booking vouchers and payment receipts with transaction IDs.
- **Wishlist & Verified Reviews:** Save favourite wedding services and submit authentic customer reviews.

### 🏪 Vendor Partner Portal
- **Partner Onboarding & Verification:** Guided registration with business credential and document upload workflow.
- **Schedule Conflict Prevention:** Offline date-blocking engine that synchronizes with the public calendar to prevent double-bookings.
- **Service Management:** Full CRUD operations for wedding packages, cover images, customizable add-on services, and tiered pricing.
- **Booking Requests Workflow:** Accept or reject bookings, inspect customer event details, and initiate one-click WhatsApp/phone communication.
- **Business Performance Analytics:** Track profile completion, total revenue, upcoming events, and client ratings.

### 🛡️ Administrative Portal
- **12-KPI Platform Dashboard:** Real-time visibility into total bookings, platform revenue, verified vendors, active clients, and category volume.
- **Vendor Moderation & Verification:** Review business licenses, identity documents, portfolio samples, and toggle approval badges.
- **Platform Bookings Oversight:** Monitor all platform transactions, view payment statuses, and inspect automated WhatsApp notification delivery logs.
- **Category & Service Moderation:** Manage wedding categories, inspect service listings, and moderate customer reviews.
- **Dual Table/Card Responsive Pattern:** Full data tables on desktop and touch-optimized card stacks on mobile devices.

### 📲 Meta WhatsApp Cloud API Integration
- Automatic WhatsApp confirmation messages sent to clients upon booking submission.
- Real-time vendor notification when a new booking request is placed.
- Payment confirmation messages with booking slip details.
- Robust webhook verification and delivery status tracking (sent, delivered, read).

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, React Router v7, Tailwind CSS v4, Lucide/React Icons, Recharts, Swiper, jsPDF |
| **Backend** | Node.js, Express 5, Mongoose 9, Multer, Cloudinary v2, Razorpay SDK, Nodemailer, Bcrypt.js, JSON Web Tokens (JWT) |
| **Database** | MongoDB Atlas (Cloud) / Local MongoDB instance |
| **Cloud Storage**| Cloudinary CDN (Images, wedding portfolios, verification documents) |
| **Payment Gateway** | Razorpay Payment Gateway (Checkout.js + Webhook Signature Verification) |
| **Messaging** | Meta WhatsApp Cloud API (Graph API v21.0) |

---

## 📁 Project Architecture & Folder Structure

```
VivahMyntra/
│
├── client/                          # React Frontend (Vite + Tailwind CSS)
│   ├── public/                      # Static assets, logos, favicons, hero banners
│   ├── src/
│   │   ├── assets/                  # High-res logos, brand images, and base64 assets
│   │   ├── components/              # Modular UI components
│   │   │   ├── Admin/               # Admin sidebar, layout, and table components
│   │   │   ├── Vendor/              # Vendor sidebar, topbar, offline booking modal
│   │   │   ├── AvailabilityCalendar.jsx
│   │   │   ├── BookingModal.jsx
│   │   │   ├── BookingReceiptModal.jsx
│   │   │   ├── LocationSelector.jsx
│   │   │   ├── navbar.jsx           # Responsive mobile drawer navigation
│   │   │   └── ServiceCard.jsx
│   │   ├── context/                 # AuthContext, VendorAuthContext, ToastContext
│   │   ├── data/                    # Static categories and location datasets
│   │   ├── pages/                   # Application route views
│   │   │   ├── Admin/               # 10 Admin management and analytics pages
│   │   │   ├── Vendor/              # 8 Vendor portal management pages
│   │   │   ├── Home.jsx             # Landing page with hero slider & curated services
│   │   │   ├── Services.jsx         # Search and filtering directory
│   │   │   ├── ServiceDetails.jsx   # Package gallery and booking form
│   │   │   ├── MyBookings.jsx       # Customer booking history & receipts
│   │   │   ├── PaymentSuccess.jsx   # Post-payment confirmation & receipt
│   │   │   └── VendorProfile.jsx    # Public vendor portfolio & reviews
│   │   ├── routes/                  # ProtectedRoute, VendorProtectedRoute, AdminProtectedRoute
│   │   ├── services/                # Axios API client instance with JWT interceptors
│   │   ├── App.jsx                  # Main route configuration
│   │   ├── index.css                # Royal wedding theme variables & responsive styles
│   │   └── main.jsx                 # React root entry point
│   ├── index.html                   # HTML entry with Razorpay SDK script
│   ├── vite.config.js               # Vite build configuration
│   ├── package.json                 # Client dependencies & scripts
│   ├── .env.example                 # Frontend environment template
│   └── .gitignore                   # Client ignore rules
│
├── server/                          # Express.js REST API Backend
│   ├── config/                      # Database (Mongoose), Cloudinary, and Razorpay configs
│   ├── controllers/                 # Auth, booking, vendor, admin, and payment controllers
│   ├── data/                        # Static geographic master data
│   ├── middleware/                  # JWT auth verification, admin guard, error handling
│   ├── models/                      # Mongoose schemas: User, Vendor, Service, Booking, Review, etc.
│   ├── routes/                      # API endpoints mounted under /api/*
│   ├── uploads/                     # Local temporary upload directory (.gitkeep)
│   ├── utils/                       # WhatsApp Cloud API client and token helpers
│   ├── server.js                    # Express application entry point
│   ├── package.json                 # Backend dependencies & scripts
│   ├── .env.example                 # Backend environment variable template
│   └── .gitignore                   # Server ignore rules
│
├── .gitignore                       # Master Git ignore rules
├── .env.example                     # Root environment configuration reference
├── README.md                        # Master project documentation
└── package.json                     # Monorepo convenience scripts
```

---

## 🚀 Getting Started & Installation

### Prerequisites
- **Node.js**: v18.0.0 or higher (v20+ recommended)
- **npm**: v9.0.0 or higher
- **MongoDB**: A free MongoDB Atlas cluster connection string or local MongoDB instance

---

### Step 1: Clone the Repository
```bash
git clone https://github.com/Anshumankusahawha/Vivah.git
cd Vivah
```

---

### Step 2: Backend Configuration & Setup

1. Navigate to the server folder:
   ```bash
   cd server
   ```

2. Install backend dependencies:
   ```bash
   npm install
   ```

3. Create the backend environment file:
   ```bash
   cp .env.example .env
   ```

4. Configure `server/.env` with your actual credentials:
   ```env
   # Server Network
   PORT=5000
   CLIENT_URL=http://localhost:5173

   # Database (Replace with your actual MongoDB Atlas connection URI)
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/vivahmyntra?retryWrites=true&w=majority

   # JWT Secret Key
   JWT_SECRET=your_super_secret_jwt_key_at_least_32_characters

   # Cloudinary Media Storage (https://cloudinary.com)
   CLOUD_NAME=your_cloudinary_cloud_name
   API_KEY=your_cloudinary_api_key
   API_SECRET=your_cloudinary_api_secret

   # Razorpay Payment Gateway (https://dashboard.razorpay.com)
   RAZORPAY_KEY_ID=rzp_test_your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret
   RAZORPAY_WEBHOOK_SECRET=your_razorpay_webhook_secret
   ADVANCE_PAYMENT_AMOUNT=1000
   BUSINESS_UPI_ID=vivahmyntra@upi

   # Meta WhatsApp Cloud API (https://developers.facebook.com)
   WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id
   WHATSAPP_BUSINESS_ACCOUNT_ID=your_business_account_id
   WHATSAPP_ACCESS_TOKEN=your_meta_system_user_token
   WHATSAPP_VERIFY_TOKEN=your_custom_webhook_verify_token
   WHATSAPP_APP_SECRET=your_meta_app_secret
   WHATSAPP_API_VERSION=v21.0

   # Initial Superadmin Credentials (seeded automatically on first startup)
   ADMIN_EMAIL=admin@vivahmyntra.com
   ADMIN_PASSWORD=Admin@VivahMyntra2026
   ```

5. Start the backend server:
   ```bash
   # Development mode with nodemon:
   npm run dev

   # Or standard production mode:
   npm start
   ```
   *The server will start on `http://localhost:5000`.*

---

### Step 3: Frontend Configuration & Setup

1. Open a new terminal and navigate to the client folder:
   ```bash
   cd client
   ```

2. Install frontend dependencies:
   ```bash
   npm install
   ```

3. Create the frontend environment file (optional for local defaults):
   ```bash
   cp .env.example .env
   ```
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   VITE_RAZORPAY_KEY_ID=rzp_test_your_razorpay_key_id
   ```

4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *The application will be live at `http://localhost:5173`.*

---

### Convenient Monorepo Root Commands

From the root `Vivah/` folder, you can run:

```bash
# Start frontend from root:
npm run client

# Start backend from root:
npm run server

# Build client for production:
npm run client:build

# Preview client production build:
npm run client:preview
```

---

## 📡 REST API Reference Overview

The Express backend exposes endpoints under the `/api/` prefix:

| Module | Method & Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| **Auth** | `POST /api/auth/register` | Register new customer account | No |
| | `POST /api/auth/login` | Login customer / vendor / admin | No |
| | `POST /api/auth/forgot-password` | Request password reset token | No |
| | `POST /api/auth/reset-password` | Reset account password | No |
| **Services** | `GET /api/services` | Query services with search, category, location | No |
| | `GET /api/services/:id` | Fetch detailed service package & reviews | No |
| | `POST /api/services` | Create new wedding service | Vendor Token |
| | `PUT /api/services/:id` | Update wedding service | Vendor Token |
| | `DELETE /api/services/:id` | Remove wedding service | Vendor / Admin |
| **Bookings** | `POST /api/bookings` | Create new wedding booking request | Customer Token |
| | `GET /api/bookings/my-bookings` | Fetch customer booking history | Customer Token |
| | `GET /api/bookings/vendor` | Fetch vendor incoming booking requests | Vendor Token |
| | `PUT /api/bookings/:id/status` | Update booking status (Accept / Reject / Complete) | Vendor / Admin |
| | `GET /api/bookings/availability/:serviceId`| Query unavailable & booked dates | No |
| **Payments** | `POST /api/payments/create-order` | Generate Razorpay order for advance payment | Customer Token |
| | `POST /api/payments/verify` | Verify Razorpay SHA256 payment signature | Customer Token |
| | `POST /api/payments/webhook` | Webhook endpoint for Razorpay payment captures | No (Signature Checked) |
| **Vendor** | `POST /api/vendor/register` | Register vendor with business info | No |
| | `GET /api/vendor/profile` | Fetch vendor dashboard profile & metrics | Vendor Token |
| | `PUT /api/vendor/profile` | Update vendor details & documents | Vendor Token |
| | `POST /api/vendor/block-dates` | Block offline dates to avoid double-bookings | Vendor Token |
| | `DELETE /api/vendor/unblock-date/:id` | Remove offline date block | Vendor Token |
| **WhatsApp** | `POST /api/whatsapp/webhook` | Meta Cloud API webhook receiver | No (Meta Verified) |
| | `GET /api/whatsapp/webhook` | Meta Cloud API webhook verification challenge | No |
| **Admin** | `GET /api/admin/dashboard` | Fetch 12 platform statistical metrics | Admin Token |
| | `GET /api/admin/vendors` | List and filter all vendors | Admin Token |
| | `PUT /api/admin/vendors/:id/verify` | Approve or reject vendor credentials | Admin Token |
| | `GET /api/admin/bookings` | Global platform bookings directory | Admin Token |
| | `GET /api/admin/payments` | Global platform payments ledger | Admin Token |

---

## 🔒 Security Best Practices

1. **Environment Secrets Isolation:**
   - Real `.env` files must **NEVER** be committed to Git.
   - All private keys (Razorpay Key Secret, Cloudinary API Secret, Meta WhatsApp Access Token, JWT Secret, MongoDB credentials) reside exclusively on the server.
2. **Payment Verification:**
   - Online payments are verified server-side using Razorpay HMAC-SHA256 signature verification before booking status is transitioned to `Advance Paid`.
3. **Role-Based Access Control (RBAC):**
   - JWT tokens encode user roles (`customer`, `vendor`, `admin`). Endpoints are secured via role verification middlewares (`authMiddleware`, `vendorMiddleware`, `adminMiddleware`).
4. **Input Sanitization & Injection Prevention:**
   - Mongoose strictly validates schemas against NoSQL injection.
   - Password hashes use `bcryptjs` with salt rounds.
5. **CORS Whitelisting:**
   - Cross-Origin Resource Sharing is restricted via `cors` middleware bound to the client URL in production.

---

## 📄 License

This project is licensed under the **ISC License**.

---

<p align="center">
  <b>VivahMyntra</b> • Crafted for Auspicious Unions & Royal Indian Celebrations
</p>
#   V i v a h m y n t r a  
 