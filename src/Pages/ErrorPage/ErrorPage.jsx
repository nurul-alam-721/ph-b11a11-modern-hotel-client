import React from "react";
import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center p-6">
      <h1 className="text-9xl font-extrabold text-red-600 mb-6 select-none">404</h1>
      <p className="text-2xl md:text-3xl font-semibold mb-4 text-gray-800">
        Oops! Page Not Found.
      </p>
      <p className="mb-8 text-gray-600 max-w-md text-center">
        The page you’re looking for doesn’t exist or has been moved.
      </p>
      <Link
        to="/"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-800 transition"
      >
        Go Home
      </Link>
    </div>
  );
};

export default ErrorPage;
