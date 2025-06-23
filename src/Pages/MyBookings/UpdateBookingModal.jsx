import React, { useState, useEffect } from "react";
import { Calendar, X, Clock, MapPin } from "lucide-react";
import Swal from "sweetalert2";
import axios from "axios"; 

const UpdateBookingModal = ({
  isOpen,
  onRequestClose,
  booking,
  onUpdateSuccess,
}) => {
  const [newDate, setNewDate] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  const formatToDDMMYYYY = (date) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const parseDDMMYYYY = (dateStr) => {
    const [day, month, year] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
  };

  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return "N/A";
    const date = parseDDMMYYYY(dateStr);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  useEffect(() => {
    if (booking?.date) {
      setNewDate(booking.date);
    }
  }, [booking]);

  const handleUpdateDate = async () => { 
    if (!newDate) return;

    setIsUpdating(true);

    try {
      
      const response = await axios.patch(`https://modern-hotel-server-seven.vercel.app/bookings/${booking._id}`, {
        newDate: newDate,
      });

      if (response.data.modifiedCount > 0 || response.data.acknowledged === true) { 
        Swal.fire({
          icon: "success",
          title: "Booking date updated!",
          timer: 1200,
          showConfirmButton: false,
        });
        onUpdateSuccess?.(booking._id, newDate);
        onRequestClose();
      } else {
        Swal.fire({
          icon: "info",
          title: "No changes made",
          text: "The booking date might already be the selected date.",
        });
      }
    } catch (error) {
      console.error("Error updating booking:", error);
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: error.response?.data?.message || "Something went wrong while updating the booking.",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const getToday = () => {
    const today = new Date();
    return formatToDDMMYYYY(today);
  };

  const handleDateChange = (e) => {
    const isoDate = e.target.value;
    if (isoDate) {
      const formattedDate = formatToDDMMYYYY(isoDate);
      setNewDate(formattedDate);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-lg transition-all">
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
                {formatDateDisplay(booking?.date)}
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
                value={newDate ? parseDDMMYYYY(newDate).toISOString().split('T')[0] : ''}
                onChange={handleDateChange}
                min={getToday()}
                className="w-full bg-white text-gray-900 placeholder-gray-400 px-4 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300 focus:outline-none"
              />
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
            {newDate && (
              <p className="text-sm text-gray-600 mt-2">
                New Booking Date:{" "}
                <span className="font-medium">{formatDateDisplay(newDate)}</span>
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
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-black hover:bg-gray-700"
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