import React from "react";
import { motion } from "framer-motion";
import {
  FaIdCard,
  FaClock,
  FaBed,
  FaBan,
  FaUtensils,
  FaVolumeMute
} from "react-icons/fa";

const ruleVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
  hover: { scale: 1.03, boxShadow: "0 10px 20px rgba(0,0,0,0.15)", transition: { duration: 0.2 } },
};

const iconVariants = {
  hover: { rotateY: 180, transition: { duration: 0.4 } },
};

const rulesData = [
  {
    icon: FaIdCard,
    title: "ID Verification",
    desc: "A valid government-issued ID is required during check-in for all guests to ensure security.",
  },
  {
    icon: FaClock,
    title: "Check-in / Check-out",
    desc: "Check-in is at 2 PM. Check-out is at 11 AM. Please inform reception for late check-out requests.",
  },
  {
    icon: FaBed,
    title: "Room Occupancy",
    desc: "Each room has a maximum occupancy clearly stated. Kindly register any additional guests at the front desk.",
  },
  {
    icon: FaBan,
    title: "Non-Smoking Policy",
    desc: "Our hotel maintains a strict non-smoking policy inside all rooms. Designated smoking zones are available outdoors.",
  },
  {
    icon: FaUtensils,
    title: "Food & Beverage",
    desc: "Outside food is permitted. We kindly ask guests to maintain cleanliness and dispose of waste properly.",
  },
  {
    icon: FaVolumeMute,
    title: "Quiet Hours",
    desc: "Please observe quiet hours from 10 PM to 7 AM to ensure a peaceful environment for all guests.",
  }
];

const iconColors = [
  "text-indigo-600",
  "text-green-600",
  "text-purple-600",
  "text-blue-600",
  "text-red-600",
  "text-yellow-600",
  "text-gray-600",
  "text-orange-600",
];

const HotelRules = () => {
  return (
    <div className="relative min-h-screen py-16 px-6 md:px-16 bg-gradient-to-br from-white to-gray-50 overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>

      
      <div className="max-w-6xl mx-auto z-10 relative">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-extrabold text-center text-gray-900 mb-2 leading-tight"
        >
          Hotel Rules & <span className="text-indigo-600">Guidelines</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center text-gray-600 text-sm max-w-xl mx-auto mb-16 px-4"
        >
          To ensure a pleasant and harmonious stay for all our guests, we kindly request you to review and respect our hotel's regulations.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {rulesData.map((rule, index) => (
            <motion.div
              key={index}
              variants={ruleVariants}
              initial="hidden"
              whileInView="visible"
              whileHover="hover"
              viewport={{ once: true, amount: 0.3 }}
              className="relative bg-white/70 backdrop-blur-md rounded-4xl p-1 shadow-xl hover:shadow-2xl transition-all duration-300 group cursor-pointer max-w-sm w-full"
            >
              {/* Animated border */}
              <div
                className="absolute inset-0.5 rounded-3xl bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 opacity-75 group-hover:opacity-100 blur transition-all duration-500 animate-gradientMove"
                style={{ zIndex: 0 }}
              ></div>

              {/* Card Content */}
              <div className="relative rounded-[calc(2rem-2px)] bg-white p-8 flex flex-col items-center text-center h-full transform group-hover:-translate-y-1 transition-transform duration-300">
                <motion.div
                  variants={iconVariants}
                  className={`text-4xl mb-5 ${iconColors[index % iconColors.length]}`}
                >
                  <rule.icon />
                </motion.div>
                <h4 className={`font-bold text-xl mb-3 ${iconColors[index % iconColors.length]}`}>
                  {rule.title}
                </h4>
                <p className="text-gray-700 text-base leading-relaxed">
                  {rule.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite cubic-bezier(0.6, -0.28, 0.735, 0.045);
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradientMove {
          background-size: 200% 200%;
          animation: gradientMove 8s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default HotelRules;
