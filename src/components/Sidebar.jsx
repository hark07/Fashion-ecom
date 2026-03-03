import React from "react";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";
import { ImEqualizer2 } from "react-icons/im";

const Sidebar = () => {
  return (
    <div className="w-full">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400">T-shirts</p>
          <IoIosArrowForward size={18} className="text-gray-500" />
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400">Shorts</p>
          <IoIosArrowForward size={18} className="text-gray-500" />
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400">Shirts</p>
          <IoIosArrowForward size={18} className="text-gray-500" />
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400">Hoodie</p>
          <IoIosArrowForward size={18} className="text-gray-500" />
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400">Jeans</p>
          <IoIosArrowForward size={18} className="text-gray-500" />
        </div>
      </div>
      <div className="border border-gray-300 my-5"></div>

      {/* Price Filter */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between cursor-pointer">
          <p className="text-lg font-semibold">Price</p>
          <IoIosArrowUp size={18} />
        </div>

        <input type="range" min={50} />
      </div>

      <div className="border border-gray-300 my-5"></div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between cursor-pointer">
          <p className="text-lg font-semibold">Price</p>
          <IoIosArrowUp size={18} />
        </div>
        <div className="grid grid-cols-5 gap-5">
          <span className="bg-green-500 p-4 rounded-full"></span>
          <span className="bg-red-500 p-4 rounded-full"></span>
          <span className="bg-yellow-500 p-4 rounded-full"></span>
          <span className="bg-orange-500 p-4 rounded-full"></span>
          <span className="bg-blue-500 p-4 rounded-full"></span>
          <span className="bg-purple-500 p-4 rounded-full"></span>
          <span className="bg-pink-500 p-4 rounded-full"></span>
          <span className="bg-black p-4 rounded-full"></span>
          <span className="bg-white p-4 rounded-full border border-gray-200"></span>
        </div>
      </div>

      <div className="border border-gray-300 my-5"></div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between cursor-pointer">
          <p className="text-lg font-semibold">Price</p>
          <IoIosArrowUp size={18} />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <span className="bg-gray-100 text-black py-2 rounded-full text-center w-full">
            XX-Small
          </span>
          <span className="bg-gray-100 text-black py-2 rounded-full text-center w-full">
            X-Small
          </span>
          <span className="bg-gray-100 text-black py-2 rounded-full text-center w-full">
            Small
          </span>
          <span className="bg-gray-100 text-black py-2 rounded-full text-center w-full">
            Medium
          </span>
          <span className="bg-black text-white py-2 rounded-full text-center w-full">
            Large
          </span>
          <span className="bg-gray-100 text-black py-2 rounded-full text-center w-full">
            X-Large
          </span>
          <span className="bg-gray-100 text-black py-2 rounded-full text-center w-full">
            XX-Large
          </span>
        </div>
      </div>

      <div className="border border-gray-300 my-5"></div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between cursor-pointer">
          <p className="text-lg font-semibold">Price</p>
          <IoIosArrowUp size={18} />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">Causal</p>
            <IoIosArrowForward size={18} className="text-gray-500" />
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">Formal</p>
            <IoIosArrowForward size={18} className="text-gray-500" />
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">Party</p>
            <IoIosArrowForward size={18} className="text-gray-500" />
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">Gym</p>
            <IoIosArrowForward size={18} className="text-gray-500" />
          </div>
        </div>
      </div>

      <button className="w-full bg-black text-white py-2 rounded-full mt-5">
        Apply Filter
      </button>
    </div>
  );
};

export default Sidebar;
