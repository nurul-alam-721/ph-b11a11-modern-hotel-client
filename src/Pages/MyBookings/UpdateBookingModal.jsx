import React, { useState, useEffect } from "react";
import { Calendar, X, Clock, MapPin } from "lucide-react";
import Swal from "sweetalert2";

const UpdateBookingModal = ({
  isOpen,
  onRequestClose,
  booking,
  onUpdateSuccess,
}) => {
  const [newDate, setNewDate] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const date = booking?.date ? new Date(booking.date) : new Date();
    setNewDate(date.toISOString().split("T")[0]);
  }, [booking]);

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    return new Date(dateStr).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleUpdateDate = () => {
    if (!newDate) return;

    setIsUpdating(true);

    new Promise((resolve) => setTimeout(resolve, 1000))
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Booking date updated!",
          timer: 1200,
          showConfirmButton: false,
        });
        onUpdateSuccess?.(booking._id, newDate);
        onRequestClose();
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "Update Failed",
          text: error.message || "Something went wrong.",
        });
      })
      .finally(() => {
        setIsUpdating(false);
      });
  };

  const getToday = () => new Date().toISOString().split("T")[0];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-lg transition-all">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <div className="flex items-center gap-2">
            <div className="bg-blue-50 p-2 rounded-lg">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">
              Update Booking Date
            </h2>
          </div>
          <button
            onClick={onRequestClose}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-gray-50 p-4 rounded-lg space-y-2">
            <div className="flex items-center text-sm text-gray-700">
              <MapPin className="w-4 h-4 mr-2 text-gray-400" />
              Room: <span className="ml-1 font-medium">{booking?.name}</span>
            </div>
            <div className="flex items-center text-sm text-gray-700">
              <Clock className="w-4 h-4 mr-2 text-gray-400" />
              Current Date:{" "}
              <span className="ml-1 font-medium">
                {formatDate(booking?.date)}
              </span>
            </div>
          </div>

          <div>
            <label
              htmlFor="new-date"
              className="block mb-1 text-sm font-semibold text-gray-800"
            >
              Select New Booking Date
            </label>
            <div className="relative">
              <input
                id="new-date"
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                min={getToday()}
                className="w-full bg-white text-gray-900 placeholder-gray-400 px-4 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300 focus:outline-none"
              />

              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
            {newDate && (
              <p className="text-sm text-gray-600 mt-2">
                New Booking Date:{" "}
                <span className="font-medium">{formatDate(newDate)}</span>
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-end items-center gap-3 p-6 border-t bg-gray-50 rounded-b-2xl">
          <button
            onClick={onRequestClose}
            className="px-5 py-2 text-sm text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleUpdateDate}
            disabled={isUpdating || !newDate}
            className={`px-6 py-2 text-sm font-medium text-white rounded-lg ${
              isUpdating || !newDate
                ? "bg-blue-300 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isUpdating ? (
              <div className="flex items-center gap-2">
                <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                Updating...
              </div>
            ) : (
              "Update Booking"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateBookingModal;
