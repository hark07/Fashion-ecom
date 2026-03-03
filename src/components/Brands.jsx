import React from "react";
import { assets } from "../assets/assets";

const Brands = () => {
  return (
    <div className="bg-black">
      <div className="max-w-7xl mx-auto grid grid-cols-3 sm:grid-cols-3 md:grid-cols-5 gap-6 py-5">
        <img src={assets.brand1} alt="Brand" />
        <img src={assets.brand2} alt="Brand" />
        <img src={assets.brand3} alt="Brand" />
        <img src={assets.brand4} alt="Brand" />
        <img src={assets.brand5} alt="Brand" />
      </div>
    </div>
  );
};

export default Brands;
