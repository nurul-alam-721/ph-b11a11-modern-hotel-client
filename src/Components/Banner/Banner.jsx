import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const slides = [
  {
    image: "https://i.ibb.co/BKVRCCgQ/spa-pool-sky-leisure-background.jpg",
    title: "Experience Unrivaled Luxury",
    subtitle: "Immerse yourself in serenity and sophistication, crafted for your ultimate comfort.",
  },
  {
    image: "https://i.ibb.co/B5grGbdT/umbrella-chair-around-swimming-pool.jpg",
    title: "Tranquil Escapes Await",
    subtitle: "Discover pristine waters and sun-kissed lounges, your perfect retreat from the everyday.",
  },
  {
    image: "https://i.ibb.co/Xxr9DkCz/hammocks-umbrellas-placed-row.jpg",
    title: "Your Tropical Sanctuary",
    subtitle: "Embrace the peaceful rhythm of the coast, where every moment is a gentle breeze.",
  },
];

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="relative w-full h-screen overflow-hidden bg-gray-900">
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/60 md:bg-black/50" />
          </div>
        ))}
      </div>

      <div className="absolute inset-0 flex items-center justify-center z-20 p-4">
        <div className="text-center px-4 md:px-8 max-w-5xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-4 md:mb-6 leading-tight drop-shadow-lg tracking-wide">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-300">
              {slides[currentSlide].title}
            </span>
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-gray-200 mb-8 md:mb-12 font-light leading-relaxed drop-shadow-md max-w-3xl mx-auto">
            {slides[currentSlide].subtitle}
          </p>
          <button className="inline-flex items-center gap-3 bg-gradient-to-r from-indigo-800 via-blue-600 to-blue-800 text-white px-8 py-3 md:px-10 md:py-4 text-base md:text-lg font-semibold rounded-md shadow-lg hover:shadow-xl hover:from-gray-700  hover:via-blue-600 hover:to-gray-700 transition-all duration-300 transform hover:-translate-y-0.5">
            Explore Our Rooms
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-10 h-10 md:w-14 md:h-14 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all duration-300 z-30 focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-10 h-10 md:w-14 md:h-14 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all duration-300 z-30 focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
      </button>

      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-10 h-1.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50 ${
              index === currentSlide
                ? 'bg-white w-12'
                : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Banner;