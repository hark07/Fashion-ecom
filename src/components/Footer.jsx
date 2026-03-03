import React from "react";
import { assets } from "../assets/assets";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-50 mt-20">
      {/* MAIN GRID */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-5 gap-10">
        {/* Logo + About (full width mobile, 2 cols desktop) */}
        <div className="space-y-4 md:col-span-2">
          <img
            src={assets.logo}
            alt="logo"
            className="w-24 h-12 object-contain"
          />

          <p className="text-gray-500 text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            <br />
            Unde suscipit autem laboriosam cupiditate.
          </p>

          <div className="flex gap-4 text-gray-600 text-lg">
            <FaFacebookF className="hover:text-black cursor-pointer" />
            <FaTwitter className="hover:text-black cursor-pointer" />
            <FaLinkedinIn className="hover:text-black cursor-pointer" />
            <FaGithub className="hover:text-black cursor-pointer" />
          </div>
        </div>

        {/* Other sections */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 md:col-span-3">
          {/* Company */}
          <div>
            <h2 className="text-lg font-semibold uppercase">Company</h2>
            <ul className="space-y-2 mt-4 text-gray-500">
              <li>About</li>
              <li>Features</li>
              <li>Works</li>
              <li>Career</li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h2 className="text-lg font-semibold uppercase">Help</h2>
            <ul className="space-y-2 mt-4 text-gray-500">
              <li>Customer Support</li>
              <li>Delivery Details</li>
              <li>Terms</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-lg font-semibold uppercase">FAQ</h2>
            <ul className="space-y-2 mt-4 text-gray-500">
              <li>Account</li>
              <li>Orders</li>
              <li>Payments</li>
              <li>Deliveries</li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h2 className="text-lg font-semibold uppercase">Resources</h2>
            <ul className="space-y-2 mt-4 text-gray-500">
              <li>eBooks</li>
              <li>Tutorials</li>
              <li>Blog</li>
              <li>YouTube</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t text-center py-4 text-gray-500 text-sm">
        © 2026 Hark Dhami. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
