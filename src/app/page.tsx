"use client";

import React from "react";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-red-700 to-pink-500 flex flex-col justify-center items-center text-center px-6 py-12 space-y-8">
      {/* Heading */}
      <h1 className="text-5xl font-extrabold text-white drop-shadow-lg">
        Find Your Blood Group
      </h1>

      {/* Description */}
      <p className="text-lg text-white max-w-2xl">
        Knowing your blood group is essential for emergencies, health care, 
        and donating blood to save lives. Check your blood group and stay safe.
      </p>

      {/* Image */}
      <img
        src="blood.jpg"
        alt="Blood Donation"
        className="rounded-2xl shadow-lg max-w-md w-full"
      />

      {/* Button */}
      <button className="px-8 py-3 bg-black text-white text-lg font-semibold rounded-full shadow-lg hover:bg-gray-800 transition">
        Check Now
      </button>
    </div>
  );
};

export default HomePage;
