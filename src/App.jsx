import React from "react";
import './index.css';

const shoots = [
  {
    name: "Bridal Saree Shoot",
    date: "25 Jan",
    price: "₹40,000",
    desc: "Traditional · Premium look",
    img: "./saree.png"
  },
  {
    name: "Valentine’s Shoot",
    date: "14 Feb",
    price: "₹32,000",
    desc: "Romantic · Editorial style",
    img: "./valentine.png"
  },
  {
    name: "Barbie Doll Shoot",
    date: "15 Mar",
    price: "₹70,000",
    desc: "Glam · High-fashion theme",
    img: "./barbie.png"
  },
];

export default function App() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-purple-900 via-red-700 to-orange-500 text-white font-sans overflow-x-hidden">

      {/* Hero Section with reduced top margin */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center min-h-[70vh] px-4">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-2xl animate-fadeIn">
          Upcoming Fashion Shoots 2026
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-3xl drop-shadow-lg animate-fadeIn delay-500">
          High-paid professional shoots · Limited slots · Freshers welcome
        </p>
        <button className="px-10 py-3 bg-gradient-to-r from-pink-500 to-yellow-400 text-black font-bold rounded-full shadow-2xl hover:scale-105 hover:shadow-3xl transition transform animate-pulse md:mb-0 mb-10">
          Apply Now
        </button>
      </section>

      {/* Shoot Cards Section */}
      <section className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 -mt-16">
        {shoots.map((shoot, i) => (
          <div
            key={i}
            className="relative bg-black/60 backdrop-blur-md rounded-xl overflow-hidden shadow-2xl transform transition hover:scale-105 hover:shadow-3xl cursor-pointer"
          >
            {/* Image */}
            <img
              src={shoot.img}
              alt={shoot.name}
              className="w-full h-120 object-cover"
            />

            {/* Text always visible */}
            <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-6 flex flex-col">
              <h3 className="text-2xl font-bold">{shoot.name}</h3>
              <p className="text-gray-200 mt-1">{shoot.desc}</p>
              <p className="text-gray-300 mt-1">{shoot.date}</p>
              <p className="text-xl font-bold mt-2">{shoot.price}</p>
              <button className="mt-4 px-4 py-2 bg-yellow-400 text-black font-bold rounded-full shadow-lg hover:scale-105 transition transform">
                Book Now
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="relative z-10 mt-12 text-center space-y-4 px-4 py-10 bg-black/30 backdrop-blur-md rounded-t-3xl">
        <p className="text-2xl font-semibold drop-shadow-lg">Freshers may also apply</p>
        <p className="text-2xl font-semibold drop-shadow-lg">Become the next supermodel of the year</p>
        <button className="mt-4 px-8 py-3 bg-gradient-to-r from-pink-500 to-yellow-400 text-black font-bold rounded-full shadow-2xl hover:scale-105 hover:shadow-3xl transition transform animate-pulse">
          Apply Now
        </button>
      </footer>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 1.5s forwards; }
        .animate-fadeIn.delay-500 { animation-delay: 0.5s; }
        .animate-pulse {
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
}


