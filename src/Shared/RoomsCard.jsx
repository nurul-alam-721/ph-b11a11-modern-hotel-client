import React from "react";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

const RoomsCard = ({ room }) => {
  const { _id, name, image, price, available, description, averageRating } = room;

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ scale: 1.03 }}
      className="rounded-lg transition-transform duration-300"
    >
      <Link to={`/roomDetails/${_id}`}>
        <div className="group bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 relative">
         
          <div className="absolute inset-0 rounded-xl  transition-all duration-300 pointer-events-none"></div>
          
          <div className="relative overflow-hidden">
            <img
              src={image}
              alt={name}
              className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div
              className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium ${
                available
                  ? "bg-emerald-100 text-blue-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {available ? "Available" : "Unavailable"}
            </div>
          </div>

          {/* Card Content */}
          <div className="p-6">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-xl font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors duration-300 relative">
                {name}
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full duration-300"></span>
              </h3>
              <div className="flex items-center gap-1">
                <FaStar className="text-yellow-500" size={18} />
                <span className="text-sm font-medium text-gray-800 group-hover:text-yellow-600 transition-colors duration-300">
                  {averageRating ? averageRating.toFixed(1) : "N/A"}
                </span>
              </div>
            </div>

            <p className="text-gray-600 text-sm mb-6 line-clamp-2 group-hover:text-gray-800 transition-colors duration-300">
              {description}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-gray-500 text-sm font-medium">Price</span>
              <span className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors duration-300">
                BDT {price}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default RoomsCard;
