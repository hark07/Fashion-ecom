import React, { useState } from "react";
import { assets } from "../assets/assets";
import { FaStar, FaRegStarHalfStroke } from "react-icons/fa6";

const ProductDetails = () => {
  const images = [
    assets.image9,
    assets.image10,
    assets.image11,
    assets.image12,
  ];

  const [selectedImage, setSelectedImage] = useState(images[0]);
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* ================= MAIN LAYOUT ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* ================================================= */}
        {/* LEFT → IMAGES */}
        {/* ================================================= */}
        <div className="lg:col-span-2 flex flex-col lg:flex-row gap-6">
          {/* Main Image */}
          <div className="flex-1 border rounded-xl bg-gray-50 p-6 flex items-center justify-center order-1 lg:order-2">
            <img
              src={selectedImage}
              alt="product"
              className="w-64 sm:w-80 md:w-96 object-contain hover:scale-105 transition"
            />
          </div>

          {/* Thumbnails */}
          <div className="flex lg:flex-col gap-4 order-2 lg:order-1 justify-center">
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setSelectedImage(img)}
                className={`w-16 h-16 border rounded-md p-2 cursor-pointer 
                ${selectedImage === img ? "border-black" : "border-gray-200"}`}
                alt=""
              />
            ))}
          </div>
        </div>

        {/* ================================================= */}
        {/* RIGHT → DETAILS */}
        {/* ================================================= */}
        <div className="space-y-6">
          {/* Title */}
          <h1 className="text-2xl md:text-3xl font-bold">
            T-shirt with Tape Details
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-3">
            <div className="flex text-yellow-400 gap-1">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaRegStarHalfStroke />
            </div>
            <span className="text-sm text-gray-500">(120 Reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-4">
            <p className="text-3xl font-bold">$120</p>
            <p className="text-lg line-through text-gray-400">$150</p>
            <span className="bg-red-100 text-red-500 text-sm px-3 py-1 rounded-full">
              -20%
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-500 leading-relaxed">
            Premium cotton t-shirt with stylish tape details. Designed for
            comfort and daily wear. Soft fabric with modern casual look.
          </p>

          {/* Size */}
          <div>
            <p className="font-semibold mb-3">Select Size</p>
            <div className="flex gap-3">
              {["S", "M", "L", "XL"].map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`px-5 py-2 border rounded-md transition
                  ${
                    size === s
                      ? "bg-black text-white border-black"
                      : "hover:bg-black hover:text-white"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <p className="font-semibold mb-3">Quantity</p>
            <div className="flex items-center border w-fit rounded-md">
              <button
                onClick={() => qty > 1 && setQty(qty - 1)}
                className="px-4 py-2 text-lg"
              >
                −
              </button>
              <span className="px-5">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="px-4 py-2 text-lg"
              >
                +
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="bg-black text-white py-3 rounded-md w-full hover:opacity-90">
              Add to Cart
            </button>

            <button className="border py-3 rounded-md w-full hover:bg-gray-100">
              Buy Now
            </button>
          </div>

          {/* Extra Info */}
          <div className="text-sm text-gray-500 pt-4 space-y-1">
            <p>✔ Free Shipping</p>
            <p>✔ 7 Days Return Policy</p>
            <p>✔ Secure Payment</p>
          </div>
        </div>
      </div>

      <div className="mt-20">
        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-bold uppercase text-center mb-10">
          You Might Also Like
        </h1>
        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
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
            <div className="flex flex-col items-start gap-2 mt-4 cursor-pointer">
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
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
