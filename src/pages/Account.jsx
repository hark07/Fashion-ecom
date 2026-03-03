import React, { useState } from "react";
import { FiMail, FiLock, FiUser } from "react-icons/fi";

const Account = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="max-w-7xl mx-auto flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-2">
          {isLogin ? "Welcome Back 👋" : "Create Account"}
        </h2>
        <p className="text-center text-gray-500 mb-6">
          {isLogin ? "Login to continue shopping" : "Signup to get started"}
        </p>

        {/* Form */}
        <form className="space-y-5">
          {/* Name Field (Signup Only) */}
          {!isLogin && (
            <div className="relative">
              <FiUser className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          )}

          {/* Email */}
          <div className="relative">
            <FiMail className="absolute left-3 top-3.5 text-gray-400" />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full border rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <FiLock className="absolute left-3 top-3.5 text-gray-400" />
            <input
              type="password"
              placeholder="Password"
              className="w-full border rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* Confirm Password (Signup Only) */}
          {!isLogin && (
            <div className="relative">
              <FiLock className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full border rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          )}

          {/* Forgot Password (Login Only) */}
          {isLogin && (
            <div className="text-right">
              <button
                type="button"
                className="text-sm text-black hover:underline"
              >
                Forgot Password?
              </button>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        {/* Toggle */}
        <div className="text-center mt-6 text-sm">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="ml-2 text-black font-semibold hover:underline"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Account;
