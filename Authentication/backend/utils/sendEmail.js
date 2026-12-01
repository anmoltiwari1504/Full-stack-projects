// utils/sendEmail.js
// Ye function kisi bhi email ko bhejne ke liye reusable hai
// (verification email ho ya password reset email, dono isi se jayenge)

const nodemailer = require("nodemailer");

const sendEmail = async ({ to, subject, html }) => {
  // Transporter = ek "postman" jo actually email bhejta hai
  const transporter = nodemailer.createTransport({
    service: "gmail", // agar Gmail use kar rahe ho
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD, // Gmail App Password (normal password nahi)
    },
  });

  await transporter.sendMail({
    from: `"MERN Auth App" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  });
};

module.exports = sendEmail;
