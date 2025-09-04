// RegisterLanding.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import storeIcon from "../../assets/logo.png"; 

const RegisterLanding = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex">
  
      <div className="w-1/2 bg-blue-100 flex items-center justify-center">
        <img
          src={storeIcon}
          alt="Store Rating App"
          className="w-2/3 h-2/3 object-contain"
        />
      </div>

      
      <div className="w-1/2 flex flex-col items-center justify-center gap-6 p-6 bg-white">
        <h1 className="text-3xl font-bold text-center">Welcome to StoreRating App</h1>
        <p className="text-gray-700 text-center">
          Choose how you want to register:
        </p>

        <div className="flex flex-col gap-4 w-2/3">
          <button
            onClick={() => navigate("/signup")}
            className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600 transition"
          >
            User Signup
          </button>
          <button
            onClick={() => navigate("/store-signup")}
            className="bg-green-500 text-white px-6 py-3 rounded-md hover:bg-green-600 transition"
          >
            Register as Store Owner
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterLanding;
