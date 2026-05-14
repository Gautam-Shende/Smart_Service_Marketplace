import React from "react";
import {
  FaChartLine,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaEnvelope,
  FaPhone
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Top */}
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <FaChartLine className="text-blue-400 text-2xl" />
            <span className="text-xl font-bold">SmartService</span>
          </div>
          <p className="text-gray-400 text-sm">
            Verified professionals for all your service needs.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="hover:text-blue-400 cursor-pointer">About</li>
            <li className="hover:text-blue-400 cursor-pointer">Services</li>
            <li className="hover:text-blue-400 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Contact + Social */}
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <div className="space-y-2 text-sm text-gray-400 mb-3">
            <div className="flex items-center gap-2">
              <FaEnvelope className="text-blue-400" /> support@smartservice.com
            </div>
            <div className="flex items-center gap-2">
              <FaPhone className="text-blue-400" /> +1 555 123 4567
            </div>
          </div>

          <div className="flex gap-3">
            <FaFacebook className="hover:text-blue-400 cursor-pointer" />
            <FaTwitter className="hover:text-blue-400 cursor-pointer" />
            <FaInstagram className="hover:text-blue-400 cursor-pointer" />
            <FaLinkedin className="hover:text-blue-400 cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 text-center text-gray-400 text-xs py-3">
        © {new Date().getFullYear()} SmartService. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
