// controllers/authController.js
// Ye file har auth-related request ka "actual kaam" karti hai.

const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const sendEmail = require("../utils/sendEmail");

// Cookie options - reusable
const cookieOptions = {
  httpOnly: true, // JavaScript se cookie access nahi ho sakti (XSS se bachata hai)
  secure: process.env.NODE_ENV === "production", // production me sirf HTTPS pe bheji jayegi
  sameSite: "lax", // CSRF se bachne me help karta hai
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 din (milliseconds me)
};

// ---------------------------------------------------------
// @route   POST /api/auth/register
// @desc    Naya user register karo
// ---------------------------------------------------------
exports.register = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    // 1. Validation
    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    // 2. Check karo email pehle se hai ya nahi
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ message: "Email is already registered" });
    }

    // 3. Password ko hash karo (plain text kabhi save nahi karte)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4. Verification token banao (raw token email me jayega,
    //    hashed version DB me save hoga - jaise password ke saath karte hain)
    const rawVerificationToken = crypto.randomBytes(32).toString("hex");
    const hashedVerificationToken = crypto
      .createHash("sha256")
      .update(rawVerificationToken)
      .digest("hex");

    // 5. User ko database me save karo
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      verificationToken: hashedVerificationToken,
      verificationTokenExpires: Date.now() + 24 * 60 * 60 * 1000, // 24 ghante
    });

    // 6. Verification email bhejo
    const verifyUrl = `${process.env.FRONTEND_URL}/verify-email/${rawVerificationToken}`;
    try {
      await sendEmail({
        to: user.email,
        subject: "Verify your email",
        html: `
          <h2>Welcome, ${user.name}!</h2>
          <p>Please verify your email by clicking the link below:</p>
          <a href="${verifyUrl}">${verifyUrl}</a>
          <p>This link will expire in 24 hours.</p>
        `,
      });
    } catch (emailError) {
      console.error("Email sending failed:", emailError.message);
      // User toh ban chuka hai, bas email fail hui - isliye register fail nahi karte
    }

    // 7. Response bhejo (password kabhi mat bhejo!)
    return res.status(201).json({
      message:
        "Registration successful. Please check your email to verify your account.",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ---------------------------------------------------------
// @route   GET /api/auth/verify-email/:token
// @desc    Email verify karo token se
// ---------------------------------------------------------
exports.verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;

    // Frontend se aaya raw token ko hash karo (DB me hashed version hi hai)
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    const user = await User.findOne({
      verificationToken: hashedToken,
      verificationTokenExpires: { $gt: Date.now() }, // expire toh nahi hua
    }).select("+verificationToken +verificationTokenExpires");

    if (!user) {
      return res
        .status(400)
        .json({ message: "Invalid or expired verification link" });
    }

    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpires = undefined;
    await user.save();

    return res.status(200).json({ message: "Email verified successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ---------------------------------------------------------
// @route   POST /api/auth/resend-verification
// @desc    Naya verification email bhejo
// ---------------------------------------------------------
exports.resendVerification = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase() });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    if (user.isVerified) {
      return res.status(400).json({ message: "Email is already verified" });
    }

    const rawVerificationToken = crypto.randomBytes(32).toString("hex");
    const hashedVerificationToken = crypto
      .createHash("sha256")
      .update(rawVerificationToken)
      .digest("hex");

    user.verificationToken = hashedVerificationToken;
    user.verificationTokenExpires = Date.now() + 24 * 60 * 60 * 1000;
    await user.save();

    const verifyUrl = `${process.env.FRONTEND_URL}/verify-email/${rawVerificationToken}`;
    await sendEmail({
      to: user.email,
      subject: "Verify your email (resent)",
      html: `<p>Click to verify: <a href="${verifyUrl}">${verifyUrl}</a></p>`,
    });

    return res.status(200).json({ message: "Verification email resent" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ---------------------------------------------------------
// @route   POST /api/auth/login
// @desc    User ko login karo
// ---------------------------------------------------------
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // Password field by default select:false hai, isliye +password explicitly maango
    const user = await User.findOne({ email: email.toLowerCase() }).select(
      "+password"
    );

    // Generic error - "user not found" ya "wrong password" alag se mat batao
    // (security best practice - attacker ko pata nahi chalna chahiye email exist karta hai ya nahi)
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (!user.isVerified) {
      return res
        .status(403)
        .json({ message: "Please verify your email before logging in" });
    }

    const token = generateToken(user._id);

    // Token ko httpOnly cookie me bhejo
    res.cookie("token", token, cookieOptions);

    return res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ---------------------------------------------------------
// @route   POST /api/auth/logout
// ---------------------------------------------------------
exports.logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  return res.status(200).json({ message: "Logged out successfully" });
};

// ---------------------------------------------------------
// @route   GET /api/auth/me
// @desc    Currently logged-in user ki info do
// ---------------------------------------------------------
exports.getMe = async (req, res) => {
  // req.user authMiddleware ne attach kiya hoga
  return res.status(200).json({
    id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    isVerified: req.user.isVerified,
  });
};

// ---------------------------------------------------------
// @route   POST /api/auth/forgot-password
// ---------------------------------------------------------
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase() });

    // Security: chaahe user mile ya na mile, same success message bhejo
    // (isse attacker guess nahi kar payega ki konsa email registered hai)
    if (!user) {
      return res.status(200).json({
        message: "If that email exists, a reset link has been sent",
      });
    }

    const rawResetToken = crypto.randomBytes(32).toString("hex");
    const hashedResetToken = crypto
      .createHash("sha256")
      .update(rawResetToken)
      .digest("hex");

    user.resetPasswordToken = hashedResetToken;
    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000; // 15 minute
    await user.save();

    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${rawResetToken}`;
    await sendEmail({
      to: user.email,
      subject: "Reset your password",
      html: `
        <p>You requested a password reset.</p>
        <p>Click here (valid for 15 minutes): <a href="${resetUrl}">${resetUrl}</a></p>
        <p>If you didn't request this, ignore this email.</p>
      `,
    });

    return res
      .status(200)
      .json({ message: "If that email exists, a reset link has been sent" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ---------------------------------------------------------
// @route   POST /api/auth/reset-password/:token
// ---------------------------------------------------------
exports.resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password, confirmPassword } = req.body;

    if (!password || !confirmPassword) {
      return res.status(400).json({ message: "Both password fields are required" });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }

    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() },
    }).select("+resetPasswordToken +resetPasswordExpires");

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired reset link" });
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    // Token ko turant invalidate karo (reuse na ho sake)
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    return res.status(200).json({ message: "Password reset successful" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};
