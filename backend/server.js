const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
const blogRoutes = require("./routes/blogRoutes");
const userRoutes = require("./routes/userRouters");
app.use("/api/blogs", blogRoutes);
app.use("/api/users", userRoutes);

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/blogapp")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log(err));

// Server Start
app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});

