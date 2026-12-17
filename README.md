# NOBZO Property Management System

A full-stack property management application built as part of the NOBZO Verse Full-Stack Developer Intern technical assessment.

The application provides a RESTful backend API for managing property listings, user authentication and role-based authorization, alongside a React Native mobile application for browsing available properties.

## Features

### Backend
- User registration and login.
- JWT-based authentication.
- Role-based authorization.
- Property CRUD operations.
- MongoDB database integration using Mongoose.
- Request validation using Zod.
- Centralized error handling.
- Interactive Swagger API documentation.

### Mobile Application
- Property listings retrieved from the backend API.
- Property images.
- Property details screen.
- Property prices and locations.
- Property type, listing type, bedrooms and bathrooms.
- Loading indicators.
- Error and empty states.
- Pull-to-refresh functionality.

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens
- bcryptjs
- Zod
- Swagger / OpenAPI

### Mobile
- React Native
- Expo
- JavaScript

### Development Tools
- Git and GitHub
- Postman
- MongoDB Atlas
- Visual Studio Code

## Project Structure

```text
nobzo-property-management-system/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── swagger/
│   ├── validators/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── mobile/
│   ├── assets/
│   ├── App.js
│   ├── app.json
│   └── package.json
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Install the following:

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Expo Go on your mobile device
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/realmitch/nobzo-property-management-system.git
```

Navigate into the project:

```bash
cd nobzo-property-management-system
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` as a template.

Configure your environment variables:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Start the development server:

```bash
npm run dev
```

The API will run at:

```text
http://localhost:5000
```

### 3. API Documentation

Once the backend server is running, access Swagger documentation at:

```text
http://localhost:5000/api-docs
```

### 4. Mobile Application Setup

Open another terminal and navigate to the mobile directory:

```bash
cd mobile
```

Install dependencies:

```bash
npm install
```

Before starting Expo, open `App.js` and update `API_URL` to use your computer's local network IP address:

```javascript
const API_URL = "http://YOUR_COMPUTER_IP:5000/api/properties";
```

Ensure your mobile device and computer are connected to the same network.

Start Expo:

```bash
npx expo start
```

Scan the QR code using Expo Go on your mobile device.

## API Endpoints

Base URL:

```text
http://localhost:5000
```

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |

### Properties

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/properties` | Retrieve all properties | Public |
| GET | `/api/properties/:id` | Retrieve a property by ID | Public |
| POST | `/api/properties` | Create a property | Admin |
| PUT | `/api/properties/:id` | Update a property | Admin |
| DELETE | `/api/properties/:id` | Delete a property | Admin |

Protected endpoints require a valid JWT bearer token and the appropriate authorization role.

## Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| NODE_ENV | Application environment |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Secret used to sign and verify JWTs |

Never commit your actual `.env` file or expose private credentials.

## Testing

The backend API was tested using Postman.

Testing covered:

- User registration and login.
- JWT authentication.
- Role-based authorization.
- Property creation, retrieval, updating and deletion.
- Request validation.
- Unauthorized access handling.
- Not-found responses.

The mobile application was tested using Expo Go, including property retrieval, image rendering, property details, navigation and pull-to-refresh.

## Author

**Micheal Giwa**

GitHub: https://github.com/realmitch