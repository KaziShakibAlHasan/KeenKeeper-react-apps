import React from 'react';
import { Link } from 'react-router';

const FriendCard = ({ friend }) => {
    const { id, name, picture, days_since_contact, status, tags } = friend;

    return (
        <Link to={`friends/${id}`} className='w-65 shadow h-63 rounded-2xl'>
            <div >
                <img className='w-20 h-20 rounded-full mx-auto mt-6' src={picture} alt="" />
            </div>
            <div className='text-center'>
                <h2 className='font-bold text-2xl mt-3'>{name}</h2>
                <p className='mt-2'>{days_since_contact}d ago</p>
                <div className='flex flex-row justify-center  w-full gap-1 mt-3'>
                    {
                        tags.map(tag => <div className='bg-green-100 text-green-500 text-sm rounded-full font-semibold   w-max '>{tag}</div>)
                    }
                </div> 
                <p     className={` text-white w-max rounded-full text-sm p-1 leading-none mx-auto mt-2   ${ status === 'on-track' ? 'bg-green-700' : status === 'almost due' ? 'bg-yellow-600' : status === 'overdue' ? 'bg-red-600 ' : "" }`}>{status}</p>
            </div>
        </Link>
    );
};

export default FriendCard;

 
// inline-flex justify-center items-center whitespace-nowrap leading-none text-sm mx-auto h-5 w-max   py-1 