// src/pages/Dashboard.jsx

import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="bg-white p-6 rounded-lg shadow max-w-md">
        <p className="mb-2">
          <strong>Name:</strong> {user?.name}
        </p>
        <p className="mb-2">
          <strong>Email:</strong> {user?.email}
        </p>
        <p>
          <strong>Verified:</strong> {user?.isVerified ? "Yes ✅" : "No ❌"}
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
