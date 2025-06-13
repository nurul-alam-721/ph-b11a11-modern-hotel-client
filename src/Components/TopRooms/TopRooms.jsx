import React, { use } from 'react';
import TopRoomsCard from './TopRoomsCard';

const TopRooms = ({TopRoomsPromise}) => {
    const topRooms = use(TopRoomsPromise);
    return (
        <div className='my-8'>
            <h3 className='text-3xl text-center font-bold text-black'>Our Top Rated Rooms</h3>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6 my-4'>

            {
                topRooms.map(room=><TopRoomsCard key={room._id} room={room}></TopRoomsCard>)
            }
        </div>
        </div>
    );
};

export default TopRooms;