import React, { use } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import hotelLogo from "./../assets/hotel-logo.jpg";
import Swal from "sweetalert2";

const Navbar = () => {
  const { user, signOutUser } = use(AuthContext);
  const navigate = useNavigate();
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
        navigate('/login');
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-full font-medium hover:bg-slate-800 hover:text-white  transition-all ${
      isActive
        ? "bg-gray-900 text-white"
        : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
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
    <nav className="bg-slate-50 border-gray-200 shadow-xl sticky top-0 z-1000">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="lg:hidden">
              <div className="dropdown">
                <button
                  tabIndex={0}
                  className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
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
                      d="M4 6h16M4 12h8m-8 6h16"
                    />
                  </svg>
                </button>
                <ul
                  tabIndex={0}
                  className="absolute left-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-gray-200 p-2 z-50"
                >
                  {navLinks}
                </ul>
              </div>
            </div>

            <Link to="/" className="flex items-center space-x-3 ml-4 lg:ml-0">
              <img
                src={hotelLogo}
                alt="Hotel Logo"
                className="w-10 h-10 rounded-2xl object-cover border-2 border-gray-200"
              />
              <span className="text-xl font-bold text-gray-900">
                Modern<span className="text-blue-600">HOTEL</span>
              </span>
            </Link>
          </div>

          <div className="hidden lg:flex items-center space-x-2">
            <ul className="flex items-center space-x-2">{navLinks}</ul>
          </div>

          <div className="flex items-center space-x-3">
            {!user ? (
              <div className="flex items-center space-x-2">
                <NavLink
                  to="/login"
                  className={linkClass}
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className={linkClass}
                >
                  Register
                </NavLink>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleSignOut}
                  className="px-6 py-2 bg-black rounded-full text-white hover:bg-slate-500 font-medium transition-colors"
                >
                  Sign Out
                </button>
                <Link to="/profile" className="flex-shrink-0">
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
