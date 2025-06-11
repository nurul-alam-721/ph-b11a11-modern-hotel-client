import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../Provider/AuthProvider';
import Swal from 'sweetalert2';

const MyBookings = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user?.email) return;

    setLoading(true);
    fetch(`http://localhost:3000/bookings?email=${user.email}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch bookings');
        return res.json();
      })
      .then(data => {
        setBookings(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [user]);

  const handleCancel = (id) => {
    Swal.fire({
      title: 'Cancel this booking?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, cancel it!',
      cancelButtonText: 'No, keep it',
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/bookings/${id}`, { method: 'DELETE' })
          .then(res => res.json())
          .then(data => {
            if (data.deletedCount) {
              Swal.fire('Cancelled!', 'Your booking has been cancelled.', 'success');
              setBookings(bookings.filter(b => b._id !== id));
            } else {
              Swal.fire('Error', 'Failed to cancel booking', 'error');
            }
          })
          .catch(() => {
            Swal.fire('Error', 'Network error', 'error');
          });
      }
    });
  };

  if (loading) return <p className="text-center mt-10 text-gray-600">Loading your bookings...</p>;
  if (error) return <p className="text-center mt-10 text-red-600">Error: {error}</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 my-8 py-8 bg-white rounded-lg shadow-xl">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">My Bookings</h1>
      {bookings.length === 0 ? (
        <p className="text-center text-gray-500">You have no bookings yet.</p>
      ) : (
        <ul className="space-y-4">
          {bookings.map(({ _id, name, date, price, image }) => (
            <li
              key={_id}
              className="flex items-center gap-4 border border-gray-200 rounded-lg p-4 hover:shadow transition"
            >
              <img src={image} alt={name} className="w-24 h-16 object-cover rounded-md" />
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-gray-800">{name}</h2>
                <p className="text-sm text-gray-600">Date: <span className="font-medium text-gray-800">{date}</span></p>
                <p className="text-sm text-gray-600">Price: <span className="font-medium text-gray-800">${price}</span></p>
              </div>
              <button
                onClick={() => handleCancel(_id)}
                className="bg-red-600 hover:bg-red-700 text-white text-sm px-4 py-2 rounded-md transition"
              >
                Cancel
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyBookings;
