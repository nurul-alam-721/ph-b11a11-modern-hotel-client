import React from 'react';
import Banner from '../../Components/Banner/Banner';
import HotelRules from '../../Components/HotelRules/HotelRules';
import TopRooms from '../../Components/TopRooms/TopRooms';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <HotelRules></HotelRules>
            <TopRooms></TopRooms>
        </div>
    );
};

export default Home;