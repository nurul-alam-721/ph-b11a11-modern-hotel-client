import React, { use } from 'react';
import TopRoomsCard from './TopRoomsCard';

const TopRooms = ({TopRoomsPromise}) => {
    const topRooms = use(TopRoomsPromise);
    return (
        <div>
           <h2 className="text-4xl font-extrabold text-center my-16 text-gray-800">
          Our <span className="text-blue-600">Top Rated</span> Rooms
        </h2>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6 my-4'>

            {
                topRooms.map(room=><TopRoomsCard key={room._id} room={room}></TopRoomsCard>)
            }
        </div>
        </div>
    );
};

export default TopRooms;