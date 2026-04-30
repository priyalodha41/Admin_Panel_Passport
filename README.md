# Admin Panel Passport

A secure and scalable Admin Panel built with **Node.js**, **Express.js**, **EJS**, and **Passport.js**.
This project provides a complete authentication system for admin users with secure login, session handling, password recovery, and protected dashboard access.

It is designed as a strong backend/admin foundation for web applications where secure admin management is required.

---

## Features

* Admin Authentication with Passport.js
* Secure Login System
* Session Management
* Forgot Password Functionality
* Reset Password System
* Change Password Feature
* Protected Admin Routes
* Dashboard Access Control
* Flash Messages for Alerts
* Secure Password Hashing
* Clean MVC Structure

---

## Tech Stack

### Backend

* Node.js
* Express.js

### Frontend

* EJS
* HTML5
* CSS3
* Bootstrap

### Authentication & Security

* Passport.js
* Express Session
* Bcrypt.js
* Connect Flash

### Database

* MongoDB
* Mongoose

---

## Project Structure

```bash
Admin_Panel_Passport/
│── config/             # Database and Passport configuration
│── controllers/        # Business logic
│── models/             # Database schemas
│── routes/             # Application routes
│── views/              # EJS templates
│── public/             # Static assets (CSS, JS, Images)
│── middleware/         # Custom middleware
│── app.js              # Main application entry point
│── package.json        # Project metadata and dependencies
```

---

## Authentication Flow

This project includes a complete admin authentication flow:

1. Admin Login
2. Session Creation
3. Protected Dashboard Access
4. Forgot Password Request
5. Reset Password via Secure Flow
6. Change Password After Login
7. Logout & Session Destroy

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/priyalodha41/Admin_Panel_Passport.git
```

### 2. Navigate to project folder

```bash
cd Admin_Panel_Passport
```

### 3. Install dependencies

```bash
npm install
```

### 4. Setup environment variables

Create a `.env` file in the root directory and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_session_secret
EMAIL_USER=your_email
EMAIL_PASS=your_email_password
```

---

## Run the Project

### Development mode

```bash
npm run dev
```

### Production mode

```bash
npm start
```

---

## Main Functionalities

### Admin Login

Secure admin login using Passport.js local strategy.

### Forgot Password

Allows admin users to request password reset securely.

### Reset Password

Admins can reset their password through a protected reset flow.

### Change Password

Logged-in admins can update their password securely.

### Protected Dashboard

Only authenticated admins can access dashboard routes.

### Session Management

Maintains secure login sessions and handles logout properly.

---

## Security Features

* Password hashing with Bcrypt
* Secure session handling
* Protected routes with middleware
* Authentication using Passport.js
* Flash messaging for authentication errors
* Password recovery flow
* Access control for admin-only routes

---

## Future Improvements

* Role-based access control (RBAC)
* Admin profile management
* Email verification
* Two-factor authentication (2FA)
* Activity logs
* Admin analytics dashboard

---

## Author

**Priya Lodha**

GitHub: [@priyalodha41](https://github.com/priyalodha41)

---

## License

This project is licensed under the MIT License.

---

## Contributing

Contributions, issues, and feature requests are welcome.
Feel free to fork this repository and submit a pull request.

---

## Support

If you found this project helpful, give it a ⭐ on GitHub.
