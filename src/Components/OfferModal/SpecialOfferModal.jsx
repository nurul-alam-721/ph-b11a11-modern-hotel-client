import React from "react";
import { X, Star } from "lucide-react";

const SpecialOfferModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="relative bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 w-8 h-8 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center transition-all"
        >
          <X className="w-4 h-4 text-gray-700" />
        </button>

        {/* Hero Image */}
        <div className="relative h-64 overflow-hidden">
          <img
            src="https://i.ibb.co/TPdx2Ng/umbrella-chair-around-swimming-pool.jpg"
            alt="Pool Resort"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          
          {/* Floating discount badge */}
          <div className="absolute top-6 left-6 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
            20% OFF
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              First Stay Special
            </h2>
            <p className="text-gray-600">
              Book your first reservation and save 20%
            </p>
          </div>

          {/* Rating */}
          <div className="flex items-center justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            ))}
            <span className="text-sm text-gray-600 ml-2">4.9 (2,847 reviews)</span>
          </div>

          {/* CTA */}
          <div className="space-y-3">
            <button
              onClick={onClose}
              className="w-full bg-black text-white py-4 rounded-2xl font-medium hover:bg-gray-800 transition-colors"
            >
              Book Now
            </button>
            <button
              onClick={onClose}
              className="w-full text-gray-500 text-sm hover:text-gray-700 transition-colors"
            >
              Not interested
            </button>
          </div>
        </div>

        {/* Bottom accent line */}
        <div className="h-1 bg-gradient-to-r from-blue-500 to-purple-500" />
      </div>
    </div>
  );
};

export default SpecialOfferModal;