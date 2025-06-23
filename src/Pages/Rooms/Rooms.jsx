import React, { useState } from "react";
import { useLoaderData } from "react-router-dom";
import RoomsCard from "../../Shared/RoomsCard";
import { motion } from "framer-motion";
import { Fade } from "react-awesome-reveal";
import { Helmet } from "react-helmet";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const Rooms = () => {
  const initialRooms = useLoaderData();
  const [rooms, setRooms] = useState(initialRooms);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFilter = async () => {
    try {
      setLoading(true);
      const query = `?minPrice=${minPrice}&maxPrice=${maxPrice}`;
      const res = await fetch(`https://modern-hotel-server-seven.vercel.app/rooms${query}`);
      const data = await res.json();
      setRooms(data);
    } catch (error) {
      console.error("Error fetching filtered rooms:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="my-8">
      <Helmet>
        <title>Rooms | ModernHOTEL</title>
      </Helmet>

      <h3 className="text-3xl text-gray-900 my-3 font-bold text-center">
        Total Rooms: {rooms.length}
      </h3>

      <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-6">
        <input
          type="number"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          className="input input-bordered w-40"
        />
        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="input input-bordered w-40"
        />
        <button
          onClick={handleFilter}
          className="btn bg-blue-600 px-6 border-0"
        >
          Filter
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-40">
          <span className="loading loading-spinner text-primary w-16 h-16"></span>
        </div>
      ) : rooms.length > 0 ? (
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {rooms.map((room) => (
            <Fade key={room._id} triggerOnce cascade damping={0.25}>
              <RoomsCard room={room} />
            </Fade>
          ))}
        </motion.div>
      ) : (
        <div className="text-center bg-purple-100 text-red-700 p-10 my-10 rounded-xl shadow-md max-w-xl mx-auto">
          <h2 className="text-2xl font-semibold mb-2">
            No rooms found in this price range.
          </h2>
          <p className="text-gray-700">
            Try adjusting your price range and search again.
          </p>
        </div>
      )}
    </div>
  );
};

export default Rooms;
