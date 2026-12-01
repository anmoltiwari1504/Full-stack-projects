// middleware/authMiddleware.js
// Ye "gatekeeper" hai - kisi bhi protected API se pehle ye check karta hai
// ki request bhejne wala actually logged-in hai ya nahi.

const jwt = require("jsonwebtoken");
const User = require("../models/User");

const authMiddleware = async (req, res, next) => {
  try {
    // 1. Token ko cookie se nikaalo (ya Authorization header se, dono support karte hain)
    let token = req.cookies?.token;

    if (!token && req.headers.authorization?.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ message: "Not authorized, no token" });
    }

    // 2. Token ko verify karo
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Us user ko database se dhoondo (password ke bina)
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: "User no longer exists" });
    }

    // 4. User ko request object me attach kar do, taaki agli function (controller) use kar sake
    req.user = user;

    next(); // Sab sahi hai, request ko aage jaane do
  } catch (error) {
    return res.status(401).json({ message: "Not authorized, invalid token" });
  }
};

module.exports = authMiddleware;
