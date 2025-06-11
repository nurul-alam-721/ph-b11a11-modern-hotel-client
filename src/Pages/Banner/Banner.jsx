import React from "react";
import Slider from "react-slick";
import { BiLeftArrow, BiRightArrow } from "react-icons/bi";
import { Link } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Banner = () => {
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

  const PrevArrow = ({ onClick }) => (
    <button
      onClick={onClick}
      aria-label="Previous Slide"
      className="absolute text-black left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-40 p-3 rounded-full transition duration-200 backdrop-blur-sm z-20"
    >
      <BiLeftArrow size={24} />
    </button>
  );

  const NextArrow = ({ onClick }) => (
    <button
      onClick={onClick}
      aria-label="Next Slide"
      className="absolute text-black right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-40 p-3 rounded-full transition duration-200 backdrop-blur-sm z-20"
    >
      <BiRightArrow size={24} />
    </button>
  );

 
  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    appendDots: dots => (
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 z-20">
        {dots}
      </div>
    ),
    customPaging: i => (
      <button
        aria-label={`Go to slide ${i + 1}`}
        className="w-3 h-3 rounded-full transition-all duration-300 ease-in-out bg-white hover:bg-white"
      />
    ),
  };

  return (
    <section className="relative w-full my-8 rounded-xl h-[500px] md:h-[600px] overflow-hidden">
      <Slider {...settings}>
        {slides.map(({ image, title, subtitle }, index) => (
          <div key={index} className="relative w-full h-[500px] md:h-[600px]">
            {index < slides.length - 1 && (
              <link rel="preload" href={slides[index + 1].image} as="image" />
            )}
            
            <img
              src={image}
              alt={title}
              className="absolute inset-0 w-full h-full object-cover object-center filter brightness-75"
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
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
              <Link
                to="/rooms"
                className="inline-block bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 text-white font-semibold w-fit py-3 px-5 rounded-full hover:text-black hover:bg-purple-400 transition-colors duration-300"
              >
                Explore Rooms
              </Link>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default Banner;