// src/pages/VerifyEmail.jsx

import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

const VerifyEmail = () => {
  const { token } = useParams();
  const [status, setStatus] = useState("verifying"); // verifying | success | error
  const [message, setMessage] = useState("");

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await api.get(`/auth/verify-email/${token}`);
        setStatus("success");
        setMessage(res.data.message);
      } catch (error) {
        setStatus("error");
        setMessage(error.response?.data?.message || "Verification failed");
      }
    };
    verify();
  }, [token]);

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md">
        {status === "verifying" && <p>Verifying your email...</p>}
        {status === "success" && (
          <>
            <h2 className="text-xl font-bold text-green-600 mb-2">
              Email Verified!
            </h2>
            <p className="mb-4">{message}</p>
            <Link to="/login" className="text-blue-600">
              Go to Login
            </Link>
          </>
        )}
        {status === "error" && (
          <>
            <h2 className="text-xl font-bold text-red-600 mb-2">
              Verification Failed
            </h2>
            <p className="mb-4">{message}</p>
            <Link to="/login" className="text-blue-600">
              Back to Login
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
