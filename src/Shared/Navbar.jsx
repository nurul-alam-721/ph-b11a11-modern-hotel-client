import React, { use } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";

const Navbar = () => {
  const { user, signOutUser } = use(AuthContext);
  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        console.log("User Sign OUt successfull");
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const navLinks = (
    <>
      <li>
        <NavLink to={"/"}>Home</NavLink>
      </li>
      <li>
        <NavLink to={"/rooms"}>Rooms</NavLink>
      </li>
      <li>
        <NavLink to={"/myBookings"}>My Bookings</NavLink>
      </li>
    </>
  );
  return (
    <div className="navbar bg-base-100 boreder-b shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {navLinks}
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">ModernHOTEL</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{navLinks}</ul>
      </div>
      <div className="navbar-end">
        {!user ? (
          <>
            <button className="btn">
              <NavLink to={"/login"}>Login</NavLink>
            </button>
            <button className="btn">
              <NavLink to={"/register"}>Register</NavLink>
            </button>
          </>
        ) : (
          <button onClick={handleSignOut} className="btn">
            <NavLink to={"/login"}>Sign Out</NavLink>
          </button>
        )}
      </div>
        <Link to={'/profile'}><img src={user?.photoURL} alt="User" className="w-10 h-10 object-cover rounded-full" /></Link>
    </div>
  );
};

export default Navbar;
