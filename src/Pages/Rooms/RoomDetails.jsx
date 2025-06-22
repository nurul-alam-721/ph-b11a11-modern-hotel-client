import React, { useContext, useState, useRef } from "react";
import { useLoaderData } from "react-router-dom";
import Swal from "sweetalert2";
import { AuthContext } from "../../Provider/AuthProvider";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Star, MapPin, Calendar } from "lucide-react";
import axios from "axios";
import BookingModal from "./BookingModal";
import { Helmet } from "react-helmet";

const RoomDetails = () => {
  const initialRoomData = useLoaderData();
  const { user } = useContext(AuthContext);

  const [room, setRoom] = useState(initialRoomData);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBooking, setIsBooking] = useState(false);

  const datePickerRef = useRef(null);

  // Format to dd-MM-yyyy
  const formatToDDMMYYYY = (date) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const handleBookNow = () => {
    if (!user) {
      return Swal.fire({
        icon: "error",
        title: "Login Required",
        text: "You must be logged in to book a room.",
      });
    }
    setIsModalOpen(true);
  };

  const confirmBooking = () => {
    setIsBooking(true);
    const bookingData = {
      roomId: room._id,
      email: user.email,
      name: room.name,
      image: room.image,
      price: room.price,
      date: formatToDDMMYYYY(selectedDate), // dd-MM-yyyy format
    };

    axios
      .post("https://modern-hotel-server-seven.vercel.app/bookings", bookingData)
      .then((res) => {
        if (res.data.insertedId) {
          Swal.fire({
            icon: "success",
            title: "Booked!",
            text: "Your room has been successfully booked.",
          });
          setRoom((prevRoom) => ({ ...prevRoom, available: false }));
          setIsModalOpen(false);
        }
      })
      .catch((err) => {
        Swal.fire({
          icon: "error",
          title: "Booking Failed",
          text: err.response?.data?.message || err.message,
        });
      })
      .finally(() => {
        setIsBooking(false);
      });
  };

  return (
    <div>
      <Helmet>
        <title>Room-Details | ModernHOTEL</title>
      </Helmet>
      <div className="min-h-screen bg-gray-50 my-8">
        <div className="relative h-96 md:h-[500px] overflow-hidden">
          <img
            src={room.image}
            alt={room.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
          <div className="absolute bottom-8 left-8 text-white">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              {room.name}
            </h1>
            <div className="flex items-center gap-2 mt-2 text-lg">
              <MapPin size={20} />
              <span>{room.location}</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <h2 className="text-3xl font-bold mb-4 text-gray-800 border-b pb-4">
                  About This Room
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {room.description}
                </p>
              </div>

              {/* Reviews */}
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <h2 className="text-3xl font-bold mb-6 text-gray-800 border-b pb-4">
                  Guest Reviews ({room.reviews.length})
                </h2>
                <div className="space-y-6">
                  {room.reviews && room.reviews.length > 0 ? (
                    room.reviews.map((review, index) => (
                      <div
                        key={index}
                        className="border-b border-gray-100 pb-6 last:border-b-0"
                      >
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="font-semibold text-gray-900 text-lg">
                            {review.user}
                          </h4>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={16}
                                className={
                                  i < review.rating
                                    ? "text-yellow-400 fill-current"
                                    : "text-gray-300"
                                }
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-gray-500 mb-3">
                          {new Date(
                            review.timestamp || review.date
                          ).toLocaleDateString()}
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                          {review.comment}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-gray-500 py-8">
                      No reviews yet for this room.
                    </p>
                  )}
                </div>
              </div>
            </div>

            
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-lg p-6 sticky top-6">
                <div className="text-center mb-5">
                  <span className="text-4xl font-bold text-gray-900">
                    BDT {room.price}
                  </span>
                  <span className="text-lg font-normal text-gray-500">
                    {" "} / night
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-lg font-medium text-gray-700 mb-2">
                      Booking Date
                    </label>
                    <div className="flex items-center gap-2 border border-gray-300 rounded-lg p-2 bg-white">
                      <button
                        type="button"
                        onClick={() => datePickerRef.current.setFocus()}
                        className="text-gray-500"
                      >
                        <Calendar size={20} />
                      </button>
                      <DatePicker
                        selected={selectedDate}
                        onChange={(date) => setSelectedDate(date)}
                        minDate={new Date()}
                        dateFormat="dd-MM-yyyy"
                        className="w-full outline-none text-gray-800"
                        placeholderText="Select date"
                        ref={datePickerRef}
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleBookNow}
                    disabled={!room.available}
                    className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-all duration-300 ${
                      room.available
                        ? "bg-black hover:bg-gray-700 shadow-md hover:shadow-lg transform hover:-translate-y-1"
                        : "bg-gray-400 cursor-not-allowed"
                    }`}
                  >
                    {room.available ? "Book Now" : "Unavailable"}
                  </button>
                </div>
                {room.available && (
                  <p className="text-center text-xs text-gray-500 mt-4">
                    You can cancel up to 24 hours before check-in.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Booking Modal */}
        <BookingModal
          isOpen={isModalOpen}
          onRequestClose={() => setIsModalOpen(false)}
          onConfirm={confirmBooking}
          room={room}
          user={user}
          selectedDate={selectedDate}
          isBooking={isBooking}
        />
      </div>
    </div>
  );
};

export default RoomDetails;
