import React from "react";
import hotelLogo from "./../assets/hotel-logo.jpg";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-100 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <div className="flex space-x-4 items-center">
            <img 
              src={hotelLogo} 
              className="w-16 h-16 rounded-xl object-cover border border-gray-200" 
              alt="Hotel Logo" 
            />
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">ModernHOTEL</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Providing exceptional hospitality and premium accommodations since 1992
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h3>
            <div className="space-y-2">
              <a href="/rooms" className="block text-gray-600 hover:text-gray-900 text-sm transition-colors">
                Our Rooms
              </a>
              <a href="/about" className="block text-gray-600 hover:text-gray-900 text-sm transition-colors">
                About Us
              </a>
              <a href="/contact" className="block text-gray-600 hover:text-gray-900 text-sm transition-colors">
                Contact
              </a>
              <a href="/booking" className="block text-gray-600 hover:text-gray-900 text-sm transition-colors">
                Book Now
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Info</h3>
            <div className="space-y-2 mb-6">
              <p className="text-gray-600 text-sm">123 Oceanview Boulevard</p>
              <p className="text-gray-600 text-sm">Miami, FL 33101</p>
              <p className="text-gray-600 text-sm">Phone: (123) 456-7890</p>
              <p className="text-gray-600 text-sm">Email: info@modernhotel.com</p>
            </div>
            
            <div className="flex space-x-4">
              <a 
                href="https://facebook.com" 
                aria-label="Facebook"
                className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-900 hover:text-white transition-all"
              >
                <FaFacebookF className="w-4 h-4" />
              </a>
              <a 
                href="https://twitter.com" 
                aria-label="Twitter"
                className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-900 hover:text-white transition-all"
              >
                <FaTwitter className="w-4 h-4" />
              </a>
              <a 
                href="https://instagram.com" 
                aria-label="Instagram"
                className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-900 hover:text-white transition-all"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-600 text-sm">
              © 2025 ModernHOTEL. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="/privacy" className="text-gray-600 hover:text-gray-900 transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="text-gray-600 hover:text-gray-900 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;