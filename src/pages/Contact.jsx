import React from "react";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";

const Contact = () => {
  return (
    <div className="max-w-7xl mx-auto p-4">

      {/* Hero Section */}
      <div className="bg-black text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
        <p className="max-w-2xl mx-auto text-gray-300 text-lg">
          We'd love to hear from you. Reach out for any questions, support, or feedback.
        </p>
      </div>

      {/* Contact Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">

        {/* Left Side - Contact Info */}
        <div className="space-y-8">
          
          <div className="flex items-start gap-4">
            <div className="bg-black text-white p-3 rounded-full">
              <FiMapPin size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Our Location</h3>
              <p className="text-gray-600">
                Kathmandu, Nepal
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-black text-white p-3 rounded-full">
              <FiPhone size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Phone Number</h3>
              <p className="text-gray-600">
                +977-98XXXXXXXX
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-black text-white p-3 rounded-full">
              <FiMail size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Email Address</h3>
              <p className="text-gray-600">
                support@yourstore.com
              </p>
            </div>
          </div>

        </div>

        {/* Right Side - Contact Form */}
        <div className="bg-white shadow-lg rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-6">Send a Message</h2>

          <form className="space-y-5">
            
            <div>
              <label className="block text-sm mb-2">Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Message</label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>

      {/* Optional Map Section */}
      <div className="px-6 pb-16">
        <div className="max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-md">
          <iframe
            title="map"
            src="https://maps.google.com/maps?q=Kathmandu&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-[300px] md:h-[400px]"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>

    </div>
  );
};

export default Contact;