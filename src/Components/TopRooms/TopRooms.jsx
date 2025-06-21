import React, { use } from "react";
import TopRoomsCard from "./TopRoomsCard";
import { motion } from "framer-motion";
import { Fade } from "react-awesome-reveal";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const TopRooms = ({ TopRoomsPromise }) => {
  const topRooms = use(TopRoomsPromise);

  return (
    <div>
      <h2 className="text-4xl font-extrabold text-center my-16 text-gray-800">
        Our <span className="text-blue-600">Top Rated</span> Rooms
      </h2>

    
      <motion.div
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 my-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        
        {topRooms.map((room) => (
          <Fade key={room._id} triggerOnce cascade damping={0.3}>
            <TopRoomsCard room={room} />
          </Fade>
        ))}
      </motion.div>
    </div>
  );
};

export default TopRooms;
