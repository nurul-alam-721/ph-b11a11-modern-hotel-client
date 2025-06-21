import React from "react";
import Modal from "react-modal";
import { CalendarDays, Mail, DollarSign, Hotel } from "lucide-react";

Modal.setAppElement("#root");

const formatToDDMMYYYY = (date) => {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day}-${month}-${year}`;
};

const BookingModal = ({
  isOpen,
  onRequestClose,
  onConfirm,
  room,
  user,
  selectedDate,
  isBooking,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      className="bg-white text-black rounded-lg shadow-2xl max-w-xl w-full mx-auto mt-20 p-6 relative"
      overlayClassName="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
    >
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-900">
        Confirm Your Booking
      </h2>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 space-y-4 text-sm shadow-sm">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-gray-600">
            <Hotel size={18} /> Room
          </span>
          <span className="text-gray-900 font-semibold">{room.name}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-gray-600">
            <Mail size={18} /> Guest
          </span>
          <span className="text-gray-900">{user?.email}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-gray-600">
            <CalendarDays size={18} /> Date
          </span>
          <span className="text-gray-900">
            {formatToDDMMYYYY(selectedDate)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-gray-600">
            <DollarSign size={18} /> Total Price
          </span>
          <span className="text-gray-900 font-semibold">${room.price}</span>
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-6">
        <button
          onClick={onRequestClose}
          className="px-5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-md font-medium border transition"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          disabled={isBooking}
          className="px-5 py-2 bg-black hover:bg-gray-700 text-white rounded-md font-medium transition disabled:opacity-50"
        >
          {isBooking ? "Processing..." : "Confirm & Book"}
        </button>
      </div>
    </Modal>
  );
};

export default BookingModal;
