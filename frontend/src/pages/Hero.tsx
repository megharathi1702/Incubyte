import React from 'react';
import { useNavigate } from 'react-router-dom';
// import sweetsImg from '../assets/sweetsImg.jpg';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-screen bg-gradient-to-r from-pink-200 via-yellow-100 to-pink-100 flex items-center justify-center">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 px-4">
        
        {/* Left content */}
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-5xl md:text-6xl font-bold text-pink-600 mb-4">
            Welcome to Sweet Shop 🍬
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-6">
            Explore the most delicious sweets from all around the world. Freshly made, irresistibly sweet, and delivered just for you!
          </p>
          <div className="flex gap-4 justify-center md:justify-start">
            <button
              onClick={() => navigate('/login')}
              className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 px-6 rounded-lg transition"
            >
              Login
            </button>
            <button
              onClick={() => navigate('/register')}
              className="bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-2 px-6 rounded-lg transition"
            >
              Register
            </button>
          </div>
        </div>

        {/* Right image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="https://srmsweets.com/online/wp-content/uploads/2022/07/38985.jpg"
            alt="sweets"
            className="rounded-3xl shadow-lg max-w-full h-96 object-cover"
          />
        </div>
      </div>
    </div>
  );
}
