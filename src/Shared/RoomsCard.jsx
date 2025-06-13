import React from "react";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

const RoomsCard = ({ room }) => {
  const { _id, name, image, price, available, description, averageRating } = room;

  return (
    <Link to={`/roomDetails/${_id}`}>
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
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-xl font-semibold text-gray-900">{name}</h3>
            <div className="flex items-center gap-1">
              <FaStar className="text-yellow-500" size={18} />
              <span className="text-sm font-medium text-gray-800">
                {averageRating ? averageRating.toFixed(1) : "N/A"}
              </span>
            </div>
          </div>

          <p className="text-gray-600 text-sm mb-6 line-clamp-2">{description}</p>

          <div className="flex items-center justify-between">
            <span className="text-gray-500 text-sm font-medium">Price</span>
            <span className="text-2xl font-bold text-gray-900">${price}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default RoomsCard;
