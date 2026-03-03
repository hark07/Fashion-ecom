import React from "react";
import { FiTrash2 } from "react-icons/fi";
import { assets } from "../assets/assets";

const Cart = () => {
  return (
    <div className="max-w-7xl mx-auto p-4 md:p-10">
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold mb-8">YOUR CART</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* LEFT SIDE - CART ITEMS */}
        <div className="flex-1 bg-white rounded-2xl shadow-md p-6 space-y-6">
          {/* ITEM 1 */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b pb-6">
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <img
                src={assets.image12}
                alt="Product"
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div>
                <h2 className="font-semibold text-lg">
                  Gradient Graphic T-shirt
                </h2>
                <p className="text-sm text-gray-500">Size: Large</p>
                <p className="text-sm text-gray-500">Color: White</p>
                <p className="font-semibold mt-2">$145</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              {/* Quantity */}
              <div className="flex items-center border rounded-full px-3 py-1">
                <button className="px-2 text-lg">-</button>
                <span className="px-2">1</span>
                <button className="px-2 text-lg">+</button>
              </div>

              {/* Delete */}
              <FiTrash2 className="text-red-500 cursor-pointer" />
            </div>
          </div>

          {/* ITEM 2 */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b pb-6">
            <div className="flex items-center gap-4">
              <img
                src={assets.image3}
                alt="Product"
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div>
                <h2 className="font-semibold text-lg">Checkered Shirt</h2>
                <p className="text-sm text-gray-500">Size: Medium</p>
                <p className="text-sm text-gray-500">Color: Red</p>
                <p className="font-semibold mt-2">$180</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center border rounded-full px-3 py-1">
                <button className="px-2 text-lg">-</button>
                <span className="px-2">1</span>
                <button className="px-2 text-lg">+</button>
              </div>

              <FiTrash2 className="text-red-500 cursor-pointer" />
            </div>
          </div>

          {/* ITEM 3 */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src={assets.image2}
                alt="Product"
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div>
                <h2 className="font-semibold text-lg">Skinny Fit Jeans</h2>
                <p className="text-sm text-gray-500">Size: Large</p>
                <p className="text-sm text-gray-500">Color: Blue</p>
                <p className="font-semibold mt-2">$240</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center border rounded-full px-3 py-1">
                <button className="px-2 text-lg">-</button>
                <span className="px-2">1</span>
                <button className="px-2 text-lg">+</button>
              </div>

              <FiTrash2 className="text-red-500 cursor-pointer" />
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - ORDER SUMMARY */}
        <div className="w-full lg:w-1/3 bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

          <div className="space-y-3 text-gray-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>$565</span>
            </div>

            <div className="flex justify-between text-red-500">
              <span>Discount (-20%)</span>
              <span>-$113</span>
            </div>

            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span>$15</span>
            </div>

            <div className="border-t pt-4 flex justify-between font-semibold text-black text-lg">
              <span>Total</span>
              <span>$467</span>
            </div>
          </div>

          {/* Promo Code */}
          <div className="mt-6 flex gap-2">
            <input
              type="text"
              placeholder="Add promo code"
              className="flex-1 border rounded-full px-4 py-2 outline-none"
            />
            <button className="bg-black text-white px-6 rounded-full hover:bg-gray-800">
              Apply
            </button>
          </div>

          {/* Checkout Button */}
          <button className="w-full mt-6 bg-black text-white py-3 rounded-full">
            Go to Checkout →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
