import React from "react";
import { assets } from "../assets/assets";

const PartyDress = () => {
  return (
    <div className="max-w-7xl mx-auto p-10 bg-gray-100 rounded-xl mt-10">
      <h1 className="text-3xl md:text-5xl font-bold uppercase text-center mb-10">
        Browse By Dress Style
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="relative h-64 rounded-2xl overflow-hidden group cursor-pointer">
          {/* Image */}
          <img
            src={assets.casual}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/20" />

          {/* Text */}
          <h2 className="absolute top-4 left-4 text-2xl md:text-3xl font-semibold text-black px-4 py-1 rounded-lg">
            Casual
          </h2>
        </div>

        <div className="relative h-64 rounded-2xl overflow-hidden group cursor-pointer">
          {/* Image */}
          <img
            src={assets.formal}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/20" />

          {/* Text */}
          <h2 className="absolute top-4 left-4 text-2xl md:text-3xl font-semibold text-black px-4 py-1 rounded-lg">
            Formal
          </h2>
        </div>

        <div className="relative h-64 rounded-2xl overflow-hidden group cursor-pointer">
          {/* Image */}
          <img
            src={assets.party}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/20" />

          {/* Text */}
          <h2 className="absolute top-4 left-4 text-2xl md:text-3xl font-semibold text-black px-4 py-1 rounded-lg">
            Party
          </h2>
        </div>

        <div className="relative h-64 rounded-2xl overflow-hidden group cursor-pointer">
          {/* Image */}
          <img
            src={assets.gym}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/20" />

          {/* Text */}
          <h2 className="absolute top-4 left-4 text-2xl md:text-3xl font-semibold text-black px-4 py-1 rounded-lg">
            Gym
          </h2>
        </div>
      </div>
    </div>
  );
};

export default PartyDress;
