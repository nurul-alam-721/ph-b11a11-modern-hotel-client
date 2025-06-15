import React, { useState, useContext, useEffect } from "react";
import Modal from "react-modal";
import ReactStars from "react-stars";
import Swal from "sweetalert2";
import axios from "axios";
import { AuthContext } from "../../Provider/AuthProvider";

const HotelReviewModal = ({
  isOpen,
  onRequestClose,
  booking,
  onReviewSuccess,
}) => {
  const { user } = useContext(AuthContext);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRating(0);
      setComment("");
    }
  }, [isOpen]);

  const handlePostReview = () => {
    if (!rating || !comment.trim()) {
      return Swal.fire("Incomplete", "Rating and comment required.", "warning");
    }

    setIsSubmittingReview(true);

    const reviewData = {
      user: user.displayName,
      rating,
      comment,
      timestamp: new Date().toISOString(), // consistent date format
    };

    axios
      .post(`http://localhost:3000/rooms/${booking.roomId}/reviews`, reviewData)
      .then((res) => {
        if (res.data.modifiedCount) {
          Swal.fire("Thank you!", "Review posted.", "success");
          if (typeof onReviewSuccess === "function") onReviewSuccess();
          onRequestClose();
        } else {
          Swal.fire("Oops", "Review could not be posted.", "error");
        }
      })
      .catch(() => {
        Swal.fire("Error", "Please try again later.", "error");
      })
      .finally(() => setIsSubmittingReview(false));
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      className="bg-white text-black rounded-lg shadow-xl max-w-lg w-full mx-auto mt-24 p-6"
      overlayClassName="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
    >
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-900">
        Review {booking?.name}
      </h2>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1">
            Your Name
          </label>
          <input
            type="text"
            value={user?.displayName}
            readOnly
            className="w-full bg-gray-100 border border-gray-300 rounded-md p-2 text-black"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Rate the hotel
          </label>
          <div className="flex items-center gap-1">
            <div>
              <ReactStars
              count={5}
              onChange={setRating}
              size={28}
              value={rating}
              color2="#ffd700"
            />
            </div>
            <div className="text-xl font-semibold text-gray-600">{rating.toFixed(1)}</div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Your Review
          </label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows="4"
            className="w-full border border-gray-300 rounded-md p-3 text-black bg-white focus:outline-none focus:ring-1 focus:ring-gray-500"
            placeholder="Share your experience..."
          />
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-6">
        <button
          onClick={onRequestClose}
          className="px-4 py-2 bg-gray-200 text-black rounded-md hover:bg-gray-300"
        >
          Cancel
        </button>
        <button
          onClick={handlePostReview}
          disabled={isSubmittingReview}
          className="px-4 py-2 bg-black hover:bg-gray-700 text-white rounded-md disabled:bg-gray-300 transition"
        >
          {isSubmittingReview ? "Submitting..." : "Submit Review"}
        </button>
      </div>
    </Modal>
  );
};

export default HotelReviewModal;
