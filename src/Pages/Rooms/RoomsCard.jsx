import React from "react";
import { Link } from "react-router-dom";

const RoomsCard = ({ room }) => {
  const { name, image, price, available, description } = room;

  return (
    <Link to={`/roomDetails/${room._id}`}>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group">
        <div className="relative overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div
            className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium ${
              available
                ? "bg-emerald-100 text-emerald-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {available ? "Available" : "Unavailable"}
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-3">{name}</h3>

          <p className="text-gray-600 text-sm mb-6 line-clamp-2">
            {description}
          </p>

          <div className="flex items-center justify-between mb-6">
            <span className="text-gray-500 text-sm font-medium">Price</span>
            <span className="text-2xl font-bold text-gray-900">${price}</span>
          </div>

          <Link className="block w-full bg-gray-900 hover:bg-gray-800 text-white text-center font-medium py-3 px-6 rounded-lg transition-colors duration-200">
            View Details
          </Link>
        </div>
      </div>
    </Link>
  );
};

export default RoomsCard;
