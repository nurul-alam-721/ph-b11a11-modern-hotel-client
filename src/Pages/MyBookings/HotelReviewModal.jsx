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
      timestamp: new Date().toLocaleString(),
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
      className="bg-white rounded-lg shadow-xl max-w-lg mx-auto mt-20 p-6"
      overlayClassName="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
    >
      <h2 className="text-2xl font-bold mb-4">Review {booking?.name}</h2>

      <div className="space-y-4">
        <input
          type="text"
          value={user?.displayName}
          readOnly
          className="w-full bg-gray-100 rounded-md p-2"
        />

        <div>
          <label className="text-sm font-medium">Rate the hotel</label>
          <div className="flex items-center gap-3">
            <ReactStars count={5} onChange={setRating} size={30} value={rating} color2="#ffd700" />
            <span>{rating.toFixed(1)}</span>
          </div>
        </div>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows="4"
          className="w-full border rounded-md p-2"
          placeholder="Share your experience..."
        />
      </div>

      <div className="flex justify-end gap-4 mt-6">
        <button onClick={onRequestClose} className="px-4 py-2 bg-gray-200 rounded-md">
          Cancel
        </button>
        <button
          onClick={handlePostReview}
          disabled={isSubmittingReview}
          className="px-4 py-2 bg-purple-600 text-white rounded-md disabled:bg-purple-300"
        >
          {isSubmittingReview ? "Submitting..." : "Submit Review"}
        </button>
      </div>
    </Modal>
  );
};

export default HotelReviewModal;
