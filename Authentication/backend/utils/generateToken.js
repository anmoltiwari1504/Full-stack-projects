// utils/generateToken.js
// JWT token banane ka reusable function

const jwt = require("jsonwebtoken");

const generateToken = (userId) => {
  // payload me sirf userId rakhte hain - sensitive data kabhi mat rakho
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

module.exports = generateToken;
