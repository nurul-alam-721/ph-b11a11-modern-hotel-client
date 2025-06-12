import React, { useState, useEffect } from 'react';
import Modal from 'react-modal';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Swal from 'sweetalert2';
import axios from 'axios';

const UpdateBookingModal = ({ isOpen, onRequestClose, booking, onUpdateSuccess }) => {
  const [newDate, setNewDate] = useState(new Date());
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (booking && booking.date) {
      setNewDate(new Date(booking.date));
    } else {
      setNewDate(new Date());
    }
  }, [booking]);

  const handleUpdateDate = () => {
    if (!newDate) {
      Swal.fire('Error', 'Please select a new date.', 'error');
      return;
    }

    setIsUpdating(true);
    const formattedDate = newDate.toISOString().split('T')[0];

    axios
      .patch(`http://localhost:3000/bookings/${booking._id}`, {
        newDate: formattedDate,
      })
      .then(res => {
        if (res.data.modifiedCount) {
          Swal.fire('Success!', 'Booking date has been updated.', 'success');
          onUpdateSuccess(booking._id, formattedDate);
          onRequestClose();
        }
      })
      .catch(err => {
        console.error(err);
      })
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      className="bg-white rounded-lg shadow-xl max-w-md mx-auto mt-20 p-6"
      overlayClassName="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
    >
      <h2 className="text-2xl font-bold mb-4 text-gray-900">Update Booking Date</h2>
      <p className="mb-4 text-gray-800">
        Room: <span className="font-semibold">{booking?.name}</span>
      </p>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Select new date:</label>
        <DatePicker
          selected={newDate}
          onChange={(date) => setNewDate(date)}
          minDate={new Date()}
          dateFormat="dd-MM-yyyy"
          className="w-full border-gray-300 rounded-md shadow-sm p-2 text-gray-900"
        />
      </div>
      <div className="flex justify-end gap-4">
        <button
          onClick={onRequestClose}
          className="px-4 py-2 bg-gray-200 rounded-md text-gray-800"
        >
          Cancel
        </button>
        <button
          onClick={handleUpdateDate}
          disabled={isUpdating}
          className="px-4 py-2 bg-blue-600 text-white rounded-md disabled:bg-blue-300"
        >
          {isUpdating ? 'Updating...' : 'Confirm Update'}
        </button>
      </div>
    </Modal>
  );
};

export default UpdateBookingModal;
