// server.js
// Ye poore backend ka entry point hai - sabse pehle ye file chalti hai

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

dotenv.config();
connectDB();

const app = express();

// ---- Middlewares ----
app.use(
  cors({
    origin: process.env.FRONTEND_URL, // sirf hamare frontend ko allow karo
    credentials: true, // cookies ko cross-origin request me allow karta hai
  })
);
app.use(express.json()); // JSON body parse karne ke liye
app.use(cookieParser()); // Cookies ko parse karne ke liye (req.cookies)

// ---- Routes ----
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("MERN Auth API is running");
});

// ---- Global error handler (fallback) ----
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong on the server" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
