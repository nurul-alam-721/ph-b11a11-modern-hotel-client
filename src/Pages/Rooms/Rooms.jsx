import React from 'react';
import { useLoaderData } from 'react-router';
import RoomsCard from './RoomsCard';

const Rooms = () => {
    const rooms = useLoaderData();
    return (
        <div>
            <h3 className='text-3xl font-bold text-center'>Total Rooms: {rooms.length}</h3>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6 my-2'>
                {
                rooms.map(room=><RoomsCard key={room._id} room={room}></RoomsCard>)
            }
            </div>
        </div>
    );
};

export default Rooms;