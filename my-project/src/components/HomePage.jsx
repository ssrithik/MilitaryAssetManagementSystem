import React from "react";
import { useNavigate } from "react-router-dom";
const HomePage = () => {
  const navigate = useNavigate();
  return(
  <div className="min-h-screen flex flex-col justify-center items-center bg-gray-900 px-4">
    <h1 className="text-4xl md:text-5xl font-extrabold text-white text-center mb-4 drop-shadow-lg">
      Military Asset <br className="block md:hidden" />
      Tracking System
    </h1>
    <p className="text-lg text-gray-300 text-center mb-8 max-w-xl">
      Welcome! Manage vehicles, weapons, and supplies across all bases 
      <span className="text-indigo-300 font-medium"> securely </span>
      and <span className="text-indigo-300 font-medium"> efficiently</span>.
    </p>
    <div className="flex flex-wrap gap-4 justify-center">
      <button className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded shadow-md hover:bg-indigo-500 transition" onClick={() => navigate("/login")}>
        Dashboard
      </button>
      <button className="px-6 py-3 bg-green-600 text-white font-semibold rounded shadow-md hover:bg-green-500 transition" onClick={() => navigate("/login")}>
        Purchases
      </button>
      <button className="px-6 py-3 bg-orange-600 text-white font-semibold rounded shadow-md hover:bg-orange-500 transition" onClick={() => navigate("/login")}>
        Transfers
      </button>
      <button className="px-6 py-3 bg-pink-600 text-white font-semibold rounded shadow-md hover:bg-pink-500 transition" onClick={() => navigate("/login")}>
        Assignments
      </button>
    </div>
  </div>
);
};

export default HomePage;
