import React from "react";
import hotelLogo from "./../assets/hotel-logo.jpg";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-50 shadow-inner">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 justify-between gap-10  md:gap-20 lg:gap-40 items-center">
          <div className="flex items-center space-x-5">
            <img
              src={hotelLogo}
              alt="Hotel Logo"
              className="w-20 h-20 rounded-2xl object-cover border border-gray-300 shadow-sm"
            />
            <div>
              <h2 className="text-2xl font-extrabold text-gray-900 mb-3">
                Modern<span className="text-blue-600">HOTEL</span>
              </h2>
              <p className="text-gray-600 leading-relaxed max-w-xs">
                Providing exceptional hospitality and premium accommodations
                since 1992.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-5">
              Quick Links
            </h3>
            <nav className="flex flex-col space-y-3 text-gray-700 text-sm font-medium">
              <a
                href="/rooms"
                className="hover:text-blue-600 transition-colors duration-200"
              >
                Our Rooms
              </a>
              <a
                href="/about"
                className="hover:text-blue-600 transition-colors duration-200"
              >
                About Us
              </a>
              <a
                href="/contactUs"
                className="hover:text-blue-600 transition-colors duration-200"
              >
                Contact Us
              </a>
            </nav>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-5">
              Contact Info
            </h3>
            <address className="not-italic space-y-1 mb-7 text-gray-600 text-sm">
              <p>Modern Hotel Headquarters</p>
              <p>123 Luxury Ave, Dhaka, Bangladesh</p>
              <p>
                <strong>Email:</strong> support@modernhotel.com
              </p>
              <p>
                <strong>Phone:</strong> +880 1234 567890
              </p>
              <p>
                <strong>Hours:</strong> Mon - Fri, 9:00 AM - 6:00 PM
              </p>
            </address>

            <div className="flex space-x-4">
              {[
                {
                  href: "https://facebook.com",
                  label: "Facebook",
                  icon: <FaFacebookF className="w-5 h-5" />,
                },
                {
                  href: "https://twitter.com",
                  label: "Twitter",
                  icon: <FaTwitter className="w-5 h-5" />,
                },
                {
                  href: "https://instagram.com",
                  label: "Instagram",
                  icon: <FaInstagram className="w-5 h-5" />,
                },
              ].map(({ href, label, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-11 h-11 bg-white border border-gray-300 rounded-lg flex items-center justify-center text-gray-700 hover:bg-blue-600 hover:text-white transition-colors duration-300 shadow-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-gray-500 text-sm">
          <p>© 2025 ModernHOTEL. All rights reserved.</p>
          <div className="flex space-x-8">
            <a
              href="/privacy"
              className="hover:text-blue-600 transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="hover:text-blue-600 transition-colors duration-200"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
