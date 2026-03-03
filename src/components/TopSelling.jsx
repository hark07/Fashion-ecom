import React from "react";
import { assets } from "../assets/assets";
import { FaStar, FaRegStarHalfStroke } from "react-icons/fa6";

const TopSelling = () => {
  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* Title */}
      <h1 className="text-3xl md:text-5xl font-bold uppercase text-center mb-10">
        Top Selling
      </h1>

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        <div className="bg-[#F0EEED] rounded-xl p-4 shadow-sm hover:shadow-lg transition duration-300">
          {/* Image */}
          <div className="flex items-center justify-center">
            <img
              src={assets.image6}
              alt="Product"
              className="w-40 h-52 object-contain hover:scale-105 transition"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col items-start gap-2 mt-4">
            <h4 className="text-sm md:text-base font-semibold">
              Courage Graphic T-shirt
            </h4>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex gap-1 text-yellow-400">
                <FaStar size={14} />
                <FaStar size={14} />
                <FaStar size={14} />
                <FaStar size={14} />
                <FaRegStarHalfStroke size={14} />
              </div>
              <p className="text-xs font-semibold">
                4.5/<span className="text-gray-500">5</span>
              </p>
            </div>

            {/* Price */}
            <p className="text-lg font-bold">$145</p>
          </div>
        </div>

        <div className="bg-[#F0EEED] rounded-xl p-4 shadow-sm hover:shadow-lg transition duration-300">
          {/* Image */}
          <div className="flex items-center justify-center">
            <img
              src={assets.image7}
              alt="Product"
              className="w-40 h-52 object-contain hover:scale-105 transition"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col items-start gap-2 mt-4">
            <h4 className="text-sm md:text-base font-semibold">
              Loose Fit Bermuda Shorts
            </h4>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex gap-1 text-yellow-400">
                <FaStar size={14} />
                <FaStar size={14} />
                <FaStar size={14} />
                <FaStar size={14} />
              </div>
              <p className="text-xs font-semibold">
                4/<span className="text-gray-500">5</span>
              </p>
            </div>

            {/* Price */}
            <div className="flex items-center gap-5">
              <p className="text-lg font-bold">$145</p>
              <p className="text-lg font-semibold text-gray-400">$158</p>
              <p className="text-sm text-red-500 bg-red-100 px-4 py-1 rounded-full">
                -20%
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#F0EEED] rounded-xl p-4 shadow-sm hover:shadow-lg transition duration-300">
          {/* Image */}
          <div className="flex items-center justify-center">
            <img
              src={assets.image8}
              alt="Product"
              className="w-40 h-52 object-contain hover:scale-105 transition"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col items-start gap-2 mt-4">
            <h4 className="text-sm md:text-base font-semibold">
              Faded Skinny Jeans
            </h4>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex gap-1 text-yellow-400">
                <FaStar size={14} />
                <FaStar size={14} />
                <FaStar size={14} />
                <FaRegStarHalfStroke size={14} />
              </div>
              <p className="text-xs font-semibold">
                3.5/<span className="text-gray-500">5</span>
              </p>
            </div>

            {/* Price */}
            <p className="text-lg font-bold">$170</p>
          </div>
        </div>

        <div className="bg-[#F0EEED] rounded-xl p-4 shadow-sm hover:shadow-lg transition duration-300">
          {/* Image */}
          <div className="flex items-center justify-center">
            <img
              src={assets.image11}
              alt="Product"
              className="w-40 h-52 object-contain hover:scale-105 transition"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col items-start gap-2 mt-4">
            <h4 className="text-sm md:text-base font-semibold">
              Polo with Contrast Trims
            </h4>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex gap-1 text-yellow-400">
                <FaStar size={14} />
                <FaStar size={14} />
                <FaStar size={14} />
                <FaStar size={14} />
                <FaRegStarHalfStroke size={14} />
              </div>
              <p className="text-xs font-semibold">
                4.5/<span className="text-gray-500">5</span>
              </p>
            </div>

            {/* Price */}
            <div className="flex items-center gap-5">
              <p className="text-lg font-bold">$145</p>
              <p className="text-lg font-semibold text-gray-400">$158</p>
              <p className="text-sm text-red-500 bg-red-100 px-4 py-1 rounded-full">
                -30%
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#F0EEED] rounded-xl p-4 shadow-sm hover:shadow-lg transition duration-300">
          {/* Image */}
          <div className="flex items-center justify-center">
            <img
              src={assets.image12}
              alt="Product"
              className="w-40 h-52 object-contain hover:scale-105 transition"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col items-start gap-2 mt-4">
            <h4 className="text-sm md:text-base font-semibold">
              Gradient Graphics T-shirt
            </h4>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex gap-1 text-yellow-400">
                <FaStar size={14} />
                <FaStar size={14} />
                <FaStar size={14} />
                <FaStar size={14} />
                <FaStar size={14} />
              </div>
              <p className="text-xs font-semibold">
                5.0/<span className="text-gray-500">5</span>
              </p>
            </div>

            {/* Price */}
            <div className="flex items-center gap-5">
              <p className="text-lg font-bold">$120</p>
              <p className="text-lg font-semibold text-gray-400">$150</p>
              <p className="text-sm text-red-500 bg-red-100 px-4 py-1 rounded-full">
                -20%
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center mt-5">
        <button className="px-15 py-2 border border-gray-400 text-black text-sm font-semibold hover:bg-black hover:text-white rounded-full transition">
          View All
        </button>
      </div>
    </div>
  );
};

export default TopSelling;
