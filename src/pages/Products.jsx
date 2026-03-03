import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import { FaRegStarHalfStroke, FaStar } from "react-icons/fa6";
import { ImEqualizer2 } from "react-icons/im";
import { IoIosArrowDown } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

const Products = () => {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="max-w-7xl mx-auto py-4 relative">
      <div className="flex gap-10 w-full">
        {/* ================= DESKTOP SIDEBAR ================= */}
        <div className="hidden lg:block w-[20%] border border-gray-200 rounded-md p-4">
          <div className="flex items-center justify-between">
            <p className="text-lg font-semibold">Filters</p>
            <ImEqualizer2 size={18} className="text-gray-500" />
          </div>

          <div className="border my-5"></div>

          <Sidebar />
        </div>

        {/* ================= PRODUCTS ================= */}
        <div className="w-full lg:w-[75%]">
          {/* Mobile Filter Button */}
          <div className="lg:hidden flex justify-end mb-4">
            <button
              onClick={handleToggle}
              className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-md"
            >
              <ImEqualizer2 size={18} />
              Filters
            </button>
          </div>

          {/* Header */}
          <div className="flex items-center justify-between mb-4 px-4">
            <h2 className="text-lg font-bold">Casual</h2>

            <div className="flex items-center gap-5">
              <p className="text-gray-400 hidden sm:block">
                Showing 1-10 of 100 Products
              </p>

              <p className="flex items-center gap-2 text-gray-400">
                Sort by: <span className="text-black">Most Popular</span>
                <IoIosArrowDown size={16} className="text-black" />
              </p>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 px-4">
            <div className="bg-[#F0EEED] rounded-xl p-4 shadow-sm hover:shadow-lg transition duration-300">
              {/* Image */}
              <div className="flex items-center justify-center">
                <img
                  src={assets.image1}
                  alt="Product"
                  className="w-40 h-52 object-contain hover:scale-105 transition"
                />
              </div>

              {/* Info */}
              <div
                onClick={() => navigate("/product/abc")}
                className="flex flex-col items-start gap-2 mt-4 cursor-pointer"
              >
                <h4 className="text-sm md:text-base font-semibold">
                  T-shirt with Tape Details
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
                <p className="text-lg font-bold">$120</p>
              </div>
            </div>

            <div className="bg-[#F0EEED] rounded-xl p-4 shadow-sm hover:shadow-lg transition duration-300">
              {/* Image */}
              <div className="flex items-center justify-center">
                <img
                  src={assets.image2}
                  alt="Product"
                  className="w-40 h-52 object-contain hover:scale-105 transition"
                />
              </div>

              {/* Info */}
              <div className="flex flex-col items-start gap-2 mt-4">
                <h4 className="text-sm md:text-base font-semibold">
                  T-shirt with Tape Details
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
                  <p className="text-lg font-bold">$240</p>
                  <p className="text-lg font-semibold text-gray-400">$260</p>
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
                  src={assets.image3}
                  alt="Product"
                  className="w-40 h-52 object-contain hover:scale-105 transition"
                />
              </div>

              {/* Info */}
              <div className="flex flex-col items-start gap-2 mt-4">
                <h4 className="text-sm md:text-base font-semibold">
                  Checkered Shirt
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
                <p className="text-lg font-bold">$180</p>
              </div>
            </div>

            <div className="bg-[#F0EEED] rounded-xl p-4 shadow-sm hover:shadow-lg transition duration-300">
              {/* Image */}
              <div className="flex items-center justify-center">
                <img
                  src={assets.image4}
                  alt="Product"
                  className="w-40 h-52 object-contain hover:scale-105 transition"
                />
              </div>

              {/* Info */}
              <div className="flex flex-col items-start gap-2 mt-4">
                <h4 className="text-sm md:text-base font-semibold">
                  Sleeve Striped T-shirt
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
                  <p className="text-lg font-bold">$160</p>
                  <p className="text-lg font-semibold text-gray-400">$160</p>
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
                  src={assets.image5}
                  alt="Product"
                  className="w-40 h-52 object-contain hover:scale-105 transition"
                />
              </div>

              {/* Info */}
              <div className="flex flex-col items-start gap-2 mt-4">
                <h4 className="text-sm md:text-base font-semibold">
                  Vertical Striped Shirt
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
                  <p className="text-lg font-bold">$212</p>
                  <p className="text-lg font-semibold text-gray-400">$232</p>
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
          </div>

          {/* ================= MOBILE DRAWER SIDEBAR ================= */}
          <div
            className={`fixed top-0 left-0 h-full w-72 bg-white shadow-lg z-50 transform transition-transform duration-300 lg:hidden
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
          >
            <div className="p-4 flex justify-between items-center border-b">
              <p className="font-semibold">Filters</p>
              <button onClick={handleToggle}>✕</button>
            </div>

            <div className="p-4">
              <Sidebar />
            </div>
          </div>

          {/* ================= OVERLAY ================= */}
          {isOpen && (
            <div
              onClick={handleToggle}
              className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
