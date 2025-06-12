import React, { useState, useContext, useEffect } from 'react';
import Modal from 'react-modal';
import ReactStars from 'react-stars';
import Swal from 'sweetalert2';
import axios from 'axios';
import { AuthContext } from '../../Provider/AuthProvider';

const PostReviewModal = ({ isOpen, onRequestClose, booking, onReviewSuccess }) => {
  const { user } = useContext(AuthContext);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRating(0);
      setComment('');
    }
  }, [isOpen]);

  const handlePostReview = () => {
    if (!rating || !comment.trim()) {
      Swal.fire('Incomplete', 'Please provide both a rating and a comment.', 'warning');
      return;
    }

    setIsSubmittingReview(true);

    const reviewData = {
      user: user.displayName || user.email,
      rating,
      comment,
      timestamp: new Date().toISOString(),
    };

    axios.post(`http://localhost:3000/rooms/${booking.roomId}/reviews`, reviewData)
      .then(res => {
        if (res.data.modifiedCount) {
          Swal.fire('Thank you!', 'Your review has been posted.', 'success');
          onReviewSuccess();
          onRequestClose();
        } else {
          Swal.fire('Oops', 'Review could not be posted. Please try again.', 'error');
        }
      })
      .catch(error => {
        console.error('Review post error:', error);
        Swal.fire('Error', 'Something went wrong. Please try again later.', 'error');
      })
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      className="bg-white rounded-lg shadow-xl max-w-lg mx-auto mt-20 p-6"
      overlayClassName="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
    >
      <h2 className="text-2xl font-bold mb-4 text-gray-900">
        Post a Review for {booking?.name}
      </h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Username</label>
          <input
            type="text"
            value={user?.displayName}
            readOnly
            className="w-full bg-gray-100 border-gray-300 rounded-md p-2 mt-1 cursor-not-allowed text-gray-800"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Rating</label>
          <ReactStars
            count={5}
            onChange={setRating}
            size={30}
            color2={'#ffd700'}
            value={rating}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Comment</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows="4"
            className="w-full border-gray-300 rounded-md p-2 mt-1 text-gray-900"
            placeholder="Share your experience..."
          ></textarea>
        </div>
      </div>
      <div className="flex justify-end gap-4 mt-6">
        <button
          onClick={onRequestClose}
          className="px-4 py-2 bg-gray-200 rounded-md text-gray-800"
        >
          Cancel
        </button>
        <button
          onClick={handlePostReview}
          disabled={isSubmittingReview}
          className="px-4 py-2 bg-purple-600 text-white rounded-md disabled:bg-purple-300"
        >
          {isSubmittingReview ? 'Submitting...' : 'Submit Review'}
        </button>
      </div>
    </Modal>
  );
};

export default PostReviewModal;
