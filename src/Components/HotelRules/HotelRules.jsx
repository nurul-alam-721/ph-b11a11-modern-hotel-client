import React from "react";
import { motion } from "framer-motion";
import { FaIdCard, FaClock, FaBed, FaWifi, FaBan, FaUtensils } from "react-icons/fa";

const HotelRules = () => (
  <div className="min-h-screen py-16 px-6 md:px-16">
    <h2 className="text-4xl font-bold text-center text-indigo-800 mb-4">
      Hotel Rules & Regulations
    </h2>
    <p className="text-center text-gray-400 text-md max-w-md mx-auto mb-12">
      Kindly review our guidelines to ensure an enjoyable and respectful experience for everyone.
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="border-l-8 border-r-8 bg-slate-50 border-indigo-600 p-6 rounded-3xl shadow-md transition-all duration-300 flex flex-col items-center text-indigo-700"
      >
        <FaIdCard className="text-4xl mb-3" />
        <h4 className="font-semibold text-lg mb-2 text-center">ID Verification</h4>
        <p className="text-gray-600 text-center">
          A valid government-issued ID is required during check-in for all guests.
        </p>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        className="border-l-8 border-r-8 bg-slate-50 border-green-500 p-6 rounded-3xl shadow-md transition-all duration-300 flex flex-col items-center text-green-600"
      >
        <FaClock className="text-4xl mb-3" />
        <h4 className="font-semibold text-lg mb-2 text-center">Check-in / Check-out</h4>
        <p className="text-gray-600 text-center">
          Check-in is at 2 PM. Check-out is at 11 AM. Late check-outs may incur fees.
        </p>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        className="border-l-8 border-r-8 bg-slate-50 border-purple-600 p-6 rounded-3xl shadow-md transition-all duration-300 flex flex-col items-center text-purple-600"
      >
        <FaBed className="text-4xl mb-3" />
        <h4 className="font-semibold text-lg mb-2 text-center">Room Occupancy</h4>
        <p className="text-gray-600 text-center">
          Each room has a maximum occupancy. Additional guests must be registered.
        </p>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        className="border-l-8 border-r-8 bg-slate-50 border-blue-600 p-6 rounded-3xl shadow-md transition-all duration-300 flex flex-col items-center text-blue-600"
      >
        <FaWifi className="text-4xl mb-3" />
        <h4 className="font-semibold text-lg mb-2 text-center">Wi-Fi Access</h4>
        <p className="text-gray-600 text-center">
          Free high-speed Wi-Fi is available in all rooms and public spaces.
        </p>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        className="border-l-8 border-r-8 bg-slate-50 border-red-500 p-6 rounded-3xl shadow-md transition-all duration-300 flex flex-col items-center text-red-500"
      >
        <FaBan className="text-4xl mb-3" />
        <h4 className="font-semibold text-lg mb-2 text-center">No Smoking</h4>
        <p className="text-gray-600 text-center">
          Smoking inside rooms is prohibited. Please use designated outdoor areas.
        </p>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        className="border-l-8 border-r-8 bg-slate-50 border-yellow-500 p-6 rounded-3xl shadow-md transition-all duration-300 flex flex-col items-center text-yellow-500"
      >
        <FaUtensils className="text-4xl mb-3" />
        <h4 className="font-semibold text-lg mb-2 text-center">Food Policy</h4>
        <p className="text-gray-600 text-center">
          Outside food is allowed. Kindly keep rooms clean and dispose waste properly.
        </p>
      </motion.div>
    </div>
  </div>
);

export default HotelRules;
