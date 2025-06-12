// src/components/BookingModal.jsx
import React from "react";
import Modal from "react-modal";

Modal.setAppElement("#root");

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
      className="bg-white rounded-lg shadow-xl max-w-lg mx-auto mt-20 p-6"
      overlayClassName="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
    >
      <h2 className="text-2xl font-bold mb-4">Confirm Your Booking</h2>
      <div className="bg-gray-50 rounded-lg p-4 space-y-2">
        <p>Room: {room.name}</p>
        <p>Guest: {user?.email}</p>
        <p>Date: {selectedDate.toISOString().split("T")[0]}</p>
        <p>Total Price: ${room.price}</p>
      </div>
      <div className="flex justify-end gap-4 mt-6">
        <button
          onClick={onRequestClose}
          className="px-4 py-2 bg-gray-200 rounded-md"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          disabled={isBooking}
          className="px-4 py-2 bg-blue-600 text-white rounded-md disabled:bg-blue-300"
        >
          {isBooking ? "Processing..." : "Confirm & Book"}
        </button>
      </div>
    </Modal>
  );
};

export default BookingModal;
