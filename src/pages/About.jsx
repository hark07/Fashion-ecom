import React from "react";
import { FiTruck, FiShield, FiRefreshCw } from "react-icons/fi";
import { assets } from "../assets/assets";

const About = () => {
  return (
    <div className="max-w-7xl mx-auto p-4">
      
      {/* Hero Section */}
      <div className="bg-black text-white py-20 px-6 text-center rounded-xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          About Our Store
        </h1>
        <p className="max-w-2xl mx-auto text-gray-300 text-lg">
          We create premium fashion with quality, comfort, and style in mind.
          Our mission is to deliver the best shopping experience to our customers.
        </p>
      </div>

      {/* Story Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        
        <img
          src={assets.heroImage}
          alt="Our Story"
          className="rounded-2xl shadow-lg w-full h-[350px] object-cover"
        />

        <div>
          <h2 className="text-3xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Founded with a passion for fashion, our brand started with a simple
            idea: create stylish and affordable clothing without compromising quality.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Today, we serve thousands of happy customers and continue to grow
            with innovation and creativity.
          </p>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold">Why Choose Us?</h2>
        </div>

        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          
          <div className="bg-gray-50 p-8 rounded-2xl shadow hover:shadow-lg transition">
            <FiTruck className="text-4xl mb-4 text-black mx-auto" />
            <h3 className="font-semibold text-xl mb-2">Fast Delivery</h3>
            <p className="text-gray-600">
              We ensure quick and reliable delivery at your doorstep.
            </p>
          </div>

          <div className="bg-gray-50 p-8 rounded-2xl shadow hover:shadow-lg transition">
            <FiShield className="text-4xl mb-4 text-black mx-auto" />
            <h3 className="font-semibold text-xl mb-2">Secure Payment</h3>
            <p className="text-gray-600">
              Your transactions are safe and encrypted with us.
            </p>
          </div>

          <div className="bg-gray-50 p-8 rounded-2xl shadow hover:shadow-lg transition">
            <FiRefreshCw className="text-4xl mb-4 text-black mx-auto" />
            <h3 className="font-semibold text-xl mb-2">Easy Returns</h3>
            <p className="text-gray-600">
              Hassle-free returns within 7 days of purchase.
            </p>
          </div>

        </div>
      </div>

      {/* Call To Action */}
      <div className="bg-black text-white py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Explore Our Collection?
        </h2>
        <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
          Shop Now
        </button>
      </div>

    </div>
  );
};

export default About;