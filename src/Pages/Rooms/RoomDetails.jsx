import React from 'react';
import {
  ArrowLeft, Users, Star, Calendar, Check,
  Wifi, Car, Coffee, Tv, Mountain, Utensils, Waves,
  TreePine, MapPin, Zap, Home, Bath
} from 'lucide-react';
import { Link, useLoaderData } from 'react-router-dom';

const RoomDetails = () => {
  const {
    _id, name, image, price, description,
    capacity, amenities, available, reviews
  } = useLoaderData();

  const getAmenityIcon = (amenity) => {
    const icons = {
      'Wi-Fi': Wifi, 'Fireplace': Zap, 'Balcony': Home, 'Mountain View': Mountain,
      'Breakfast': Utensils, 'Kitchen': Coffee, 'Smart TV': Tv, 'Washer': Bath,
      'Beach Access': Waves, 'Hammock': TreePine, 'Outdoor Shower': Bath,
      'Garden': TreePine, 'City View': MapPin, 'Gym Access': Users,
      'Air Conditioning': Zap, 'Eco-Friendly': TreePine, 'Nature View': Mountain,
      'Compost Toilet': Bath, 'Workspace': Coffee, 'Compact Kitchen': Utensils,
      'Jacuzzi': Waves, 'Terrace': Home, 'Private Elevator': ArrowLeft
    };
    const Icon = icons[amenity] || Check;
    return <Icon className="w-4 h-4 text-gray-600" />;
  };

  const averageRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : 0;

  return (
    <div className="min-h-screen py-8 shadow-2xl">
      <div className="w-full rounded-2xl shadow p-6">
        {/* Back Link */}
        <Link to="/rooms" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6">
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Rooms</span>
        </Link>

        {/* Image & Status */}
        <div className="relative mb-8 rounded-lg overflow-hidden">
          <img src={image} alt={name} className="w-full h-96 object-cover" />
          <span className={`absolute top-4 right-4 px-3 py-1 text-sm font-medium rounded-full ${
            available ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'
          }`}>
            {available ? 'Available' : 'Unavailable'}
          </span>
        </div>

        {/* Details */}
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{name}</h1>
              <p className="text-gray-600">{description}</p>
            </div>

            <div className="text-2xl font-semibold text-gray-900">
              ${price} <span className="text-sm text-gray-500 font-normal">/ night</span>
            </div>

            {reviews.length > 0 && (
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <span className="font-medium">{averageRating}</span>
                <span className="text-gray-500">({reviews.length} reviews)</span>
              </div>
            )}

            <div className="flex items-center gap-2 text-gray-600">
              <Users className="w-5 h-5" />
              <span>Up to {capacity} guests</span>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {amenities.map((a, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                    {getAmenityIcon(a)}
                    <span className="text-gray-700 text-sm">{a}</span>
                  </div>
                ))}
              </div>
            </div>

            {reviews.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Guest Reviews</h2>
                <div className="space-y-4">
                  {reviews.map((r, i) => (
                    <div key={i} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-sm font-bold text-gray-600">
                            {r.user.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800">{r.user}</p>
                            <p className="text-xs text-gray-500">{r.date}</p>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, j) => (
                            <Star key={j} className={`w-4 h-4 ${j < r.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-700">{r.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Booking Card */}
          <div className="space-y-6 bg-gray-50 rounded-xl p-6 h-fit sticky top-8">
            <h3 className="text-lg font-semibold text-gray-900">Book This Room</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Check-in Date</label>
                <div className="relative">
                  <input type="date" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900" />
                  <Calendar className="absolute top-1/2 right-3 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Check-out Date</label>
                <div className="relative">
                  <input type="date" className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900" />
                  <Calendar className="absolute top-1/2 right-3 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Guests</label>
                <select className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900">
                  {[...Array(capacity)].map((_, i) => (
                    <option key={i} value={i + 1}>
                      {i + 1} Guest{i > 0 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              disabled={!available}
              className={`w-full py-3 rounded-md text-white font-semibold transition-colors ${
                available ? 'bg-gray-900 hover:bg-gray-800' : 'bg-gray-400 cursor-not-allowed'
              }`}
            >
              {available ? 'Book Now' : 'Unavailable'}
            </button>

            <p className="text-xs text-center text-gray-500">Free cancellation up to 24h before check-in</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetails;
