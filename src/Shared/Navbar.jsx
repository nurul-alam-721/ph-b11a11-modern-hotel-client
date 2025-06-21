import React, { useState, useContext, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";
import hotelLogo from "./../assets/hotel-logo.jpg";
import Swal from "sweetalert2";

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "User Successfully Signed Out!",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate("/login");
      })
      .catch((error) => console.log(error));
  };

  const linkClass = ({ isActive }) =>
    `px-2 md:px-4 py-1 md:py-2 md:mb-0 text-sm md:text-base rounded-full font-medium transition-all ${
      isActive
        ? "bg-gray-900 text-white"
        : "text-gray-700 hover:bg-slate-800 hover:text-white"
    }`;

  const navLinks = (
    <>
      <li>
        <NavLink to="/" className={linkClass}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/rooms" className={linkClass}>
          Rooms
        </NavLink>
      </li>
      <li>
        <NavLink to="/myBookings" className={linkClass}>
          My Bookings
        </NavLink>
      </li>
      <li>
        <NavLink to="/contactUs" className={linkClass}>
          Contact Us
        </NavLink>
      </li>
    </>
  );

  return (
    <nav className="bg-slate-50 border-gray-200 shadow-xl sticky top-0 z-[1000] px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center h-16 relative">
          <div className="flex items-center">
            <div className="lg:hidden relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="p-2 rounded-full border border-gray-300 bg-white shadow-sm text-gray-700 hover:bg-gray-100 transition-all"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
              {isDropdownOpen && (
                <ul className="absolute top-12 left-0 w-44 bg-white rounded-xl shadow-xl border border-gray-200 z-50 py-2">
                  <li>
                    <NavLink
                      to="/"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-slate-800 hover:text-white transition-colors"
                    >
                      Home
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/rooms"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-slate-800 hover:text-white transition-colors"
                    >
                      Rooms
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/myBookings"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-slate-800 hover:text-white transition-colors"
                    >
                      My Bookings
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/contactUs"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-slate-800 hover:text-white transition-colors"
                    >
                      Contact Us
                    </NavLink>
                  </li>
                </ul>
              )}
            </div>
            <Link to="/" className="flex items-center space-x-3 ml-4 lg:ml-0">
              <img
                src={hotelLogo}
                alt="Hotel Logo"
                className="w-10 h-10 rounded-2xl hidden md:flex object-cover border-2 border-gray-200"
              />
              <span className="text-xl font-bold text-gray-900 hidden md:flex">
                Modern<span className="text-blue-600">HOTEL</span>
              </span>
            </Link>
          </div>
          <div className="hidden lg:flex items-center space-x-2">
            <ul className="flex items-center space-x-2">{navLinks}</ul>
          </div>
          <div className="flex items-center space-x-3">
            {!user ? (
              <>
                <NavLink to="/login" className={linkClass}>
                  Login
                </NavLink>
                <NavLink to="/register" className={linkClass}>
                  Register
                </NavLink>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleSignOut}
                  className="px-4 md:px-6 text-xs md:text-base py-2 bg-black rounded-full text-white hover:bg-slate-500 font-medium transition-colors"
                >
                  Sign Out
                </button>
                <Link to="/profile">
                  <img
                    src={user?.photoURL}
                    alt="Profile"
                    className="w-10 h-10 rounded-full object-cover border-2 border-gray-200 hover:border-gray-300 transition-colors"
                  />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
