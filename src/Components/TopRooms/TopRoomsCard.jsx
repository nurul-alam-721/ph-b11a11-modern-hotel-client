import React from 'react';
import RoomsCard from '../../Shared/RoomsCard';

const TopRoomsCard = ({room}) => {
    return (
        <div>
            <RoomsCard room={room}></RoomsCard>
        </div>
    );
};

export default TopRoomsCard;