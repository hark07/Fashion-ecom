import React from "react";
import { assets } from "../assets/assets";

const HeroBanner = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center gap-10">
      {/* Left Content */}
      <div className="flex-1 flex flex-col justify-center gap-6 text-center md:text-left">
        <h2 className="uppercase text-5xl font-bold leading-tight">
          Find Clothes<br/>That Matches<br/>Your Style
        </h2>

        <p className="text-gray-600">
          Browse through our diverse range of meticulously crafted garments,
          designed to bring out your individuality and cater to your sense of
          style.
        </p>

        <button className="self-center md:self-start px-6 py-2 bg-black text-white hover:text-black hover:bg-transparent border border-black rounded-full transition-all duration-300">
          Shop Now
        </button>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-6">
          <div>
            <p className="text-lg font-bold">200+</p>
            <span className="text-gray-500 text-sm">International Brands</span>
          </div>

          <div>
            <p className="text-lg font-bold">2000+</p>
            <span className="text-gray-500 text-sm">High-Quality Products</span>
          </div>

          <div className="col-span-2 md:col-span-1">
            <p className="text-lg font-bold">30000+</p>
            <span className="text-gray-500 text-sm">Happy Customers</span>
          </div>
        </div>
      </div>

      {/* Right Image */}
      <div className="flex-1 flex justify-center md:justify-end">
        <img
          src={assets.heroImage}
          alt="Banner"
          className="w-full max-w-md md:max-w-lg object-contain"
        />
      </div>
    </div>
  );
};

export default HeroBanner;
