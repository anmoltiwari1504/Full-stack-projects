// models/User.js
// Ye "blueprint" batata hai ki ek User document MongoDB me kaisa dikhega.

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true, // aage-peeche ke extra spaces hata deta hai
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true, // koi 2 users same email se register nahi kar sakte
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      select: false, // by default queries me password wapas nahi aayega
    },

    // Email verification ke liye fields
    isVerified: {
      type: Boolean,
      default: false,
    },
    verificationToken: {
      type: String,
      select: false,
    },
    verificationTokenExpires: {
      type: Date,
      select: false,
    },

    // Forgot / Reset password ke liye fields
    resetPasswordToken: {
      type: String,
      select: false,
    },
    resetPasswordExpires: {
      type: Date,
      select: false,
    },
  },
  {
    timestamps: true, // createdAt aur updatedAt automatically add ho jayenge
  }
);

module.exports = mongoose.model("User", userSchema);
