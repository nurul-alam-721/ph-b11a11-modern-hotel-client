import React, { useContext, useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import Swal from 'sweetalert2';
import Modal from 'react-modal';
import { AuthContext } from '../../Provider/AuthProvider';
import { Calendar, Star, MapPin, Wifi, Car, Coffee, Users, Check } from 'lucide-react';

const RoomDetails = () => {
  const room = useLoaderData();
  const { user } = useContext(AuthContext);
  const [selectedDate, setSelectedDate] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [isBooking, setIsBooking] = useState(false);

  const handleBookNow = () => {
    if (!selectedDate) {
      return Swal.fire({
        icon: 'warning',
        title: 'Please select a booking date',
      });
    }
    setModalOpen(true);
  };

  const confirmBooking = async () => {
    setIsBooking(true);
    const booking = {
      roomId: room._id,
      email: user.email,
      date: selectedDate,
      name: room.name,
      image: room.image,
      price: room.price,
    };
    try {
      const res = await fetch('http://localhost:3000/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(booking),
      });
      const data = await res.json();

      if (data.insertedId || data.acknowledged) {
        Swal.fire({
          icon: 'success',
          title: 'Booked!',
          text: 'Your room has been booked successfully.',
        });
        setModalOpen(false);
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Booking failed',
          text: data.error || 'Something went wrong.',
        });
      }
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Network Error',
        text: err.message,
      });
    }
    setIsBooking(false);
  };

  const amenityIcons = {
    'Free WiFi': Wifi,
    'Parking': Car,
    'Room Service': Coffee,
    'Ocean View': Users
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="relative">
        <div className="h-96 md:h-[500px] overflow-hidden">
          <img
            src={room.image}
            alt={room.name}
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">{room.name}</h1>
            <div className="flex items-center gap-2 text-lg">
              <MapPin className="w-5 h-5" />
              <span>Premium Location</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">About This Room</h2>
              <p className="text-gray-600 leading-relaxed text-lg">{room.description}</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Guest Reviews</h2>
              <div className="space-y-4">
                {room.reviews?.length ? (
                  room.reviews.map((review, i) => (
                    <div key={i} className="border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-900">{review.user}</h4>
                          <p className="text-sm text-gray-500">{review.date}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, index) => (
                            <Star
                              key={index}
                              className={`w-4 h-4 ${
                                index < review.rating 
                                  ? 'fill-yellow-400 text-yellow-400' 
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-600 leading-relaxed">{review.comment}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-8">No reviews yet for this room.</p>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 sticky top-6">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-gray-900">
                  ${room.price}
                  <span className="text-lg font-normal text-gray-500"> / night</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Date
                  </label>
                  <div className="relative">
                    <Calendar 
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" 
                    />
                    <input
                      type="date"
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>

                <button
                  onClick={handleBookNow}
                  disabled={!room.available}
                  className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all transform hover:scale-105 ${
                    room.available 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl' 
                      : 'bg-gray-400 cursor-not-allowed'
                  }`}
                >
                  {room.available ? 'Book Now' : 'Unavailable'}
                </button>

                {room.available && (
                  <p className="text-center text-sm text-gray-500">
                    Free cancellation up to 24 hours before check-in
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onRequestClose={() => setModalOpen(false)}
        className="bg-white rounded-2xl shadow-2xl max-w-lg mx-auto mt-20 transform transition-all"
        overlayClassName="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      >
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900">Confirm Your Booking</h2>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Room:</span>
                <p className="font-semibold text-gray-900">{room.name}</p>
              </div>
              <div>
                <span className="text-gray-500">Date:</span>
                <p className="font-semibold text-gray-900">{selectedDate}</p>
              </div>
              <div>
                <span className="text-gray-500">Price:</span>
                <p className="font-semibold text-gray-900">${room.price}</p>
              </div>
              <div>
                <span className="text-gray-500">Guest:</span>
                <p className="font-semibold text-gray-900">{user.email}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 flex gap-3">
          <button
            onClick={() => setModalOpen(false)}
            disabled={isBooking}
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={confirmBooking}
            disabled={isBooking}
            className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isBooking ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Booking...
              </>
            ) : (
              'Confirm Booking'
            )}
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default RoomDetails;
