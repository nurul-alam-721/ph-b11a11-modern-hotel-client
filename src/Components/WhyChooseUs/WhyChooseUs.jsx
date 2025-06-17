import React from "react";
import { Wifi, BedDouble, ShieldCheck, AlarmClock, Sparkles, MapPin } from "lucide-react";

const features = [
  {
    icon: <Wifi className="w-8 h-8 text-indigo-600 group-hover:text-white transition-colors duration-300" />,
    title: "High-Speed Wi-Fi",
    desc: "Stay connected with lightning-fast internet throughout your entire stay.",
  },
  {
    icon: <BedDouble className="w-8 h-8 text-cyan-600 group-hover:text-white transition-colors duration-300" />,
    title: "Luxurious Rooms",
    desc: "Indulge in modern, cozy, and meticulously equipped rooms for ultimate comfort.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors duration-300" />,
    title: "Secure Booking",
    desc: "Book with confidence knowing your personal information is always safe and encrypted.",
  },
  {
    icon: <AlarmClock className="w-8 h-8 text-pink-600 group-hover:text-white transition-colors duration-300" />,
    title: "24/7 Concierge Service",
    desc: "Our dedicated team is always on standby, ready to assist you around the clock.",
  },
  {
    icon: <Sparkles className="w-8 h-8 text-amber-600 group-hover:text-white transition-colors duration-300" />,
    title: "Pristine & Hygienic",
    desc: "Experience peace of mind with daily cleaning and rigorous sanitation protocols.",
  },
  {
    icon: <MapPin className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-300" />,
    title: "Prime Location",
    desc: "Centrally located for easy access to city attractions, business hubs, and dining.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative max-w-7xl mx-auto px-4 py-16 overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center -z-10">
        <div className="w-96 h-96 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 opacity-20 blur-3xl" />
      </div>

      <h2 className="text-4xl font-extrabold text-center mb-16 text-gray-900 leading-tight">
        Why Guests <span className="text-blue-600">Choose</span> ModernHOTEL?
      </h2>

      
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 justify-items-center max-w-6xl mx-auto">
        {features.map((item, index) => (
          <div
            key={index}
            className="relative bg-white/70 backdrop-blur-md rounded-4xl p-1 shadow-xl hover:shadow-2xl transition-all duration-300 group cursor-pointer max-w-sm w-full"
          >
            {/* Animated Gradient Border */}
            <div
              className="absolute inset-0.5 rounded-3xl bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 opacity-75 group-hover:opacity-100 blur transition-all duration-500 animate-gradientMove"
              style={{ zIndex: 0 }}
            ></div>

            {/* Main Content Card */}
            <div className="relative rounded-[calc(2rem-2px)] bg-white p-8 flex flex-col items-start h-full transform group-hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gray-100 group-hover:bg-indigo-600 transition-colors duration-300 mb-5">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-indigo-700 transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-gray-700 text-base leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes gradientMove {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        .animate-gradientMove {
          background-size: 200% 200%;
          animation: gradientMove 8s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default WhyChooseUs;