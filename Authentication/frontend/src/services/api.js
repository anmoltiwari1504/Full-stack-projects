// src/services/api.js
// Ye ek "central" Axios instance hai jise pura app use karega
// Isse har jagah base URL aur settings baar-baar likhne ki zarurat nahi

import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // backend ka address
  withCredentials: true, // IMPORTANT: httpOnly cookie ko automatically bhejta/leta hai
});

export default api;
