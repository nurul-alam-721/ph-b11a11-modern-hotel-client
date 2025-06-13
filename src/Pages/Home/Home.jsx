import React, { Suspense } from 'react';
import Banner from '../../Components/Banner/Banner';
import HotelRules from '../../Components/HotelRules/HotelRules';
import TopRooms from '../../Components/TopRooms/TopRooms';

const TopRoomsPromise = fetch('http://localhost:3000/rooms/top-rooms').then(res=>res.json());

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <Suspense fallback={<span className="loading loading-infinity loading-xl"></span>}>
                 <TopRooms TopRoomsPromise={TopRoomsPromise}></TopRooms>
            </Suspense>
            <HotelRules></HotelRules>
            
        </div>
    );
};

export default Home;