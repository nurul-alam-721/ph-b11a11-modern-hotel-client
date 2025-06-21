import React from "react";
import RoomsCard from "../../Shared/RoomsCard";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const TopRoomsCard = ({ room }) => {
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
      className="rounded-lg"
    >
      <RoomsCard room={room} />
    </motion.div>
  );
};

export default TopRoomsCard;
