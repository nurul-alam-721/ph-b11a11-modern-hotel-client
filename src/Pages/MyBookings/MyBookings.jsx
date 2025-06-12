import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../Provider/AuthProvider";
import Swal from "sweetalert2";
import UpdateBookingModal from "./UpdateBookingModal";
import PostReviewModal from "./PostReviewModal";
import { FaCalendarAlt, FaStar, FaTimes } from "react-icons/fa";

const MyBookings = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [modalType, setModalType] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    if (!user?.email) return;

    axios
      .get(`http://localhost:3000/bookings?email=${user.email}`)
      .then((res) => {
        setBookings(res.data);
        setError(null);
      })
      .catch((err) => {
        setError("Failed to fetch bookings");
        console.error(err);
      })
      .finally(() => setLoading(false));
  }, [user]);

  const handleCancel = (id) => {
    Swal.fire({
      title: "Cancel this booking?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, cancel it!",
      cancelButtonText: "No, keep it",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`http://localhost:3000/bookings/${id}`)
          .then((res) => {
            if (res.data.deletedCount) {
              Swal.fire(
                "Cancelled!",
                "Your booking has been cancelled.",
                "success"
              );
              setBookings((prev) => prev.filter((b) => b._id !== id));
            }
          })
          .catch(() => {
            Swal.fire("Error", "A network error occurred.", "error");
          });
      }
    });
  };

  const handleModal = (type, booking) => {
    setSelectedBooking(booking);
    setModalType(type);
  };

  const handleUpdateSuccess = (updatedBookingId, newDate) => {
    setBookings((prev) =>
      prev.map((b) =>
        b._id === updatedBookingId ? { ...b, date: newDate } : b
      )
    );
  };

  if (loading)
    return (
      <div className="text-center font-semibold my-20 text-xl text-green-600">
        Loading your bookings...
      </div>
    );
  if (error)
    return (
      <div className="text-center mt-20 text-red-500 text-xl">
        Error: {error}
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
        My Bookings
      </h1>
      {bookings.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          You have no bookings yet.
        </p>
      ) : (
        <div className="space-y-6">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="flex flex-col md:flex-row items-center gap-6 border border-gray-200 rounded-lg p-4 bg-white shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <img
                src={booking.image}
                alt={booking.name}
                className="w-full md:w-48 h-40 object-cover rounded-md"
              />
              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-gray-900">
                  {booking.name}
                </h2>
                <p className="text-md text-gray-600 mt-1">
                  Booking Date:{" "}
                  <span className="font-medium text-gray-800">
                    {booking.date}
                  </span>
                </p>
                <p className="text-md text-gray-600">
                  Price per night:{" "}
                  <span className="font-medium text-gray-800">
                    ${booking.price}
                  </span>
                </p>
              </div>
              <div className="flex flex-col gap-2 justify-center md:justify-end">
                <button
                  onClick={() => handleModal("update", booking)}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-md flex items-center gap-2 transition duration-200"
                >
                  <FaCalendarAlt className="text-white" /> Update Date
                </button>

                <button
                  onClick={() => handleModal("review", booking)}
                  className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold px-4 py-2 rounded-md flex items-center gap-2 transition duration-200"
                >
                  <FaStar className="text-yellow-300" /> Post Review
                </button>

                <button
                  onClick={() => handleCancel(booking._id)}
                  className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-2 rounded-md flex items-center gap-2 transition duration-200"
                >
                  <FaTimes className="text-white" /> Cancel Booking
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalType === "update" && selectedBooking && (
        <UpdateBookingModal
          isOpen={true}
          onRequestClose={() => setModalType(null)}
          booking={selectedBooking}
          onUpdateSuccess={handleUpdateSuccess}
        />
      )}

      {modalType === "review" && selectedBooking && (
        <PostReviewModal
          isOpen={true}
          onRequestClose={() => setModalType(null)}
          booking={selectedBooking}
          onReviewSuccess={() => console.log("Review posted")}
        />
      )}
    </div>
  );
};

export default MyBookings;
