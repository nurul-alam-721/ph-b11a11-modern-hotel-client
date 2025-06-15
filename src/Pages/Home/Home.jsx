import React, { Suspense, useEffect, useState } from 'react';
import Banner from '../../Components/Banner/Banner';
import HotelRules from '../../Components/HotelRules/HotelRules';
import TopRooms from '../../Components/TopRooms/TopRooms';
import SpecialOfferModal from '../../Components/OfferModal/SpecialOfferModal';

const TopRoomsPromise = fetch('http://localhost:3000/rooms/top-rooms').then(res => res.json());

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
      <div className="relative">
        <Banner />
        <SpecialOfferModal isOpen={showOffer} onClose={() => setShowOffer(false)} />
      </div>

      <Suspense fallback={<span className="loading loading-infinity loading-xl"></span>}>
        <TopRooms TopRoomsPromise={TopRoomsPromise} />
      </Suspense>

      <HotelRules />
    </div>
  );
};

export default Home;
