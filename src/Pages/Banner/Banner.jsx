import React, { useState, useEffect } from "react";
import { BiLeftArrow, BiRightArrow } from "react-icons/bi";
import { Link } from "react-router";

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "https://i.ibb.co/BKVRCCgQ/spa-pool-sky-leisure-background.jpg",
      title: "Relax in Luxury",
      subtitle: "Experience top-tier comfort and scenic beauty in our exclusive suites",
    },
    {
      image: "https://i.ibb.co/B5grGbdT/umbrella-chair-around-swimming-pool.jpg",
      title: "Unwind by the Pool",
      subtitle: "Our pools are designed for ultimate relaxation and style",
    },
    {
      image: "https://i.ibb.co/Xxr9DkCz/hammocks-umbrellas-placed-row.jpg",
      title: "Tropical Vibes",
      subtitle: "Soak up the sun and enjoy the peaceful ambiance of our beachside spots",
    },
    {
      image: "https://i.ibb.co/4wFw01cn/type-entertainment-complex-popular-resort-with-pools-water-parks-turkey-with-more-than-5-million-vis.jpg",
      title: "Family-Friendly Fun",
      subtitle: "Perfect destination for families with world-class amenities and entertainment",
    },
  ];

  const slideCount = slides.length;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideCount);
    }, 2000);
    return () => clearInterval(interval);
  }, [slideCount]);

  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slideCount) % slideCount);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slideCount);

  return (
   <section className="relative w-full rounded-xl h-[500px] md:h-[600px] overflow-hidden bg-black">

      <div
        className="flex h-full transition-transform duration-1000 ease-in-out"
        style={{ width: `${slideCount * 100}%`, transform: `translateX(-${currentSlide * 100}vw)` }}
      >
        {slides.map(({ image, title, subtitle }, index) => (
          <div key={index} className="relative w-[100vw] flex-shrink-0 h-full">
            <img
              src={image}
              alt={title}
              className="absolute inset-0 w-full h-full object-cover object-center filter brightness-75"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-amber-700/40 via-rose-600/25 to-emerald-600/40 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-indigo-900/60 pointer-events-none" />
            <div className="relative z-10 flex flex-col justify-center h-full max-w-6xl mx-auto px-6 md:px-12">
              <h1 className="text-4xl md:text-6xl xl:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-400 to-emerald-300 drop-shadow-lg mb-4 leading-tight">
                {title}
              </h1>
              <p className="text-lg md:text-xl text-white max-w-3xl font-light mb-8 drop-shadow-md">
                {subtitle}
              </p>
              <button
                type="button"
                className="inline-block bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 text-white font-semibold w-fit py-3 px-5 rounded-full hover:text-black hover:bg-purple-400"
              >
                <Link to="/rooms"> Explore Rooms</Link>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`w-5 h-5 rounded-full transition-transform duration-300 ease-in-out ${
              index === currentSlide
                ? "bg-gradient-to-r from-amber-400 to-rose-400 scale-125 shadow-lg"
                : "bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

      <button
        onClick={prevSlide}
        aria-label="Previous Slide"
        className="absolute text-black left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-40 p-3 rounded-full transition duration-200 backdrop-blur-sm z-20"
      >
        <BiLeftArrow />
      </button>

      <button
        onClick={nextSlide}
        aria-label="Next Slide"
        className="absolute text-black right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-40  p-3 rounded-full transition duration-200 backdrop-blur-sm z-20"
      >
        <BiRightArrow />
      </button>
    </section>
  );
};

export default Banner;
