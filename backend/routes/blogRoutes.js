
const express = require("express");
const router = express.Router();
const { registerUser, loginUser, getUserProfile ,createBlog } = require("../controllers/userController");

// Signup route
router.post("/register", registerUser);

// Login route
router.post("/login", loginUser);

// Profile route
router.get("/profile/:id", getUserProfile);

// ✅ Add blog route
router.post("/add", createBlog);

// ✅ Get all blogs route
router.get("/all", getAllBlogs);

module.exports = router;

