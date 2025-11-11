// backend/routes/userRoutes.js

const express = require("express");
const router = express.Router();
const { registerUser, loginUser, getUserProfile } = require("../controllers/userController");

// Routes
router.post("/register", registerUser);  // POST /api/users/register
router.post("/login", loginUser);        // POST /api/users/login
router.get("/profile/:id", getUserProfile); // GET /api/users/profile/:id

module.exports = router;

