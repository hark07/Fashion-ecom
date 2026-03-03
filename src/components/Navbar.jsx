import React, { useState, useRef, useEffect } from "react";
import { assets } from "../assets/assets";
import { CiSearch } from "react-icons/ci";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaRegUserCircle, FaBars, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const navigate = useNavigate();

  const toggleMenu = () => setMenuOpen(!menuOpen);

  // Close menu if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-4 flex items-center justify-between relative">
      {/* Logo */}
      <div onClick={() => navigate("/")} className="flex-shrink-0">
        <img
          src={assets.logo}
          alt="Logo"
          className="w-[120px] h-[60px] object-contain"
        />
      </div>

      {/* Desktop Nav Items */}
      <nav className="hidden md:flex items-center gap-6 text-gray-700 font-medium">
        <p
          onClick={() => navigate("/")}
          className="cursor-pointer hover:text-gray-900"
        >
          Home
        </p>
        <p
          onClick={() => navigate("/product")}
          className="cursor-pointer hover:text-gray-900"
        >
          Shop
        </p>
        <p
          onClick={() => navigate("/about")}
          className="cursor-pointer hover:text-gray-900"
        >
          About
        </p>
        <p
          onClick={() => navigate("/contact")}
          className="cursor-pointer hover:text-gray-900"
        >
          Contact
        </p>
      </nav>

      {/* Search Bar - hidden on mobile */}
      <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-full px-3 py-1 flex-1 max-w-xs mx-4">
        <CiSearch size={20} className="text-gray-500" />
        <input
          type="search"
          className="outline-none bg-transparent w-full"
          placeholder="Search for products..."
        />
      </div>

      {/* Cart & Profile */}
      <div className="flex items-center gap-5 text-gray-700">
        <MdOutlineShoppingCart
          onClick={() => navigate("/cart")}
          size={24}
          className="cursor-pointer hover:text-gray-900"
        />
        <FaRegUserCircle
          onClick={() => navigate("/account")}
          size={24}
          className="cursor-pointer hover:text-gray-900"
        />

        {/* Mobile Hamburger Menu */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="focus:outline-none">
            {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          ref={menuRef}
          className="absolute top-full left-0 w-full bg-white shadow-md md:hidden flex flex-col items-start gap-4 py-4 z-10 px-4"
        >
          <p
            onClick={() => navigate("/home")}
            className="cursor-pointer hover:text-gray-900"
          >
            Home
          </p>
          <p
            onClick={() => navigate("/product")}
            className="cursor-pointer hover:text-gray-900"
          >
            Shop
          </p>
          <p
            onClick={() => navigate("/about")}
            className="cursor-pointer hover:text-gray-900"
          >
            About
          </p>
          <p
            onClick={() => navigate("/contact")}
            className="cursor-pointer hover:text-gray-900"
          >
            Contact
          </p>
        </div>
      )}
    </div>
  );
};

export default Navbar;
