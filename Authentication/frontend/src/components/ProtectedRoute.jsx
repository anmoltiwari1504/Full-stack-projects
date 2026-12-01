// src/components/ProtectedRoute.jsx
// Ye component kisi bhi page ko "wrap" karke usse protected bana deta hai.
// Agar user logged in nahi hai, toh /login pe bhej deta hai.

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // Jab tak hum backend se check kar rahe hain ki user logged in hai ya nahi,
  // tab tak kuch bhi decide mat karo - warna refresh pe galti se logout dikh sakta hai
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
