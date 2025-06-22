import React, { Suspense, useEffect, useState } from 'react';
import Banner from '../../Components/Banner/Banner';
import HotelRules from '../../Components/HotelRules/HotelRules';
import TopRooms from '../../Components/TopRooms/TopRooms';
import SpecialOfferModal from '../../Components/OfferModal/SpecialOfferModal';
import HotelMap from '../../Components/HotelMap/HotelMap';
import { Helmet } from 'react-helmet';
import WhyChooseUs from '../../Components/WhyChooseUs/WhyChooseUs';

const TopRoomsPromise = fetch('https://modern-hotel-server-seven.vercel.app/rooms/top-rooms').then(res => res.json());

const roomPromise = fetch('https://modern-hotel-server-seven.vercel.app/rooms').then(res=>res.json());

const Home = () => {
  const [showOffer, setShowOffer] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOffer(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
        <Helmet>
            <title>Home | ModernHOTEL</title>
        </Helmet>
      <div className="relative">
        <Banner />
        <SpecialOfferModal isOpen={showOffer} onClose={() => setShowOffer(false)} />
      </div>

      
        <HotelMap roomPromise={roomPromise} />

      <Suspense fallback={<span className="loading loading-infinity loading-xl"></span>}>
        <TopRooms TopRoomsPromise={TopRoomsPromise} />
      </Suspense>

      <HotelRules></HotelRules>
      <WhyChooseUs></WhyChooseUs>
    </div>
  );
};

export default Home;
