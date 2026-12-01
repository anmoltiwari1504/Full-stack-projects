// src/context/AuthContext.jsx
// Ye poore app ka "authentication brain" hai.
// Backend hi source of truth hai - hum kabhi "isLoggedIn = true" jaisi
// koi fake local value pe bharosa nahi karte.

import { createContext, useContext, useState, useEffect } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // logged-in user ka data (ya null)
  const [loading, setLoading] = useState(true); // "abhi check kar rahe hain" state

  // checkAuth: Backend se pucho "kya main abhi logged in hoon?"
  // Isse hum page refresh hone ke baad bhi login state restore kar paate hain,
  // kyunki httpOnly cookie backend automatically bhej deta hai.
  const checkAuth = async () => {
    try {
      const res = await api.get("/auth/me");
      setUser(res.data);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const register = async (formData) => {
    try {
      const res = await api.post("/auth/register", formData);
      toast.success(res.data.message);
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || "Registration failed";
      toast.error(message);
      return { success: false, message };
    }
  };

  const login = async (formData) => {
    try {
      const res = await api.post("/auth/login", formData);
      setUser(res.data.user);
      toast.success("Logged in successfully");
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || "Login failed";
      toast.error(message);
      return { success: false, message };
    }
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      // even if API fails, hum frontend state clear kar dete hain
    } finally {
      setUser(null);
      toast.info("Logged out");
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, checkAuth }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook - isse har component me "useContext(AuthContext)" likhne ki
// zarurat nahi, sirf "useAuth()" bolo
export const useAuth = () => useContext(AuthContext);
