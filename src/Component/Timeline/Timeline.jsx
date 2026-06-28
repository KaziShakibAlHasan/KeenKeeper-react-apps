import React, { useContext } from 'react';
import { FriendsContex } from '../Contex/FriendsProvider';

const Timeline = () => {
    const {storedCallFriends, storedTextFriends} = useContext(FriendsContex);
    // const{ id, name}= storedCallFriends;
    // console.log(id, name , 'id, name')
    return (
        <div className='w-10/12 mx-auto'>
           <div>
                {
                    storedCallFriends.map(friend => <div>
                        <p className='text-4xl'>call</p>
                        <p>Name: {friend.name}</p>
                        <p>Name: {friend.id}</p>
                    </div>)
                }
           </div>
           <div>
                {
                    storedTextFriends.map(friend => <div>
                        <p className='text-4xl'>Text</p>
                        <p>Name: {friend.name}</p>
                        <p>Name: {friend.id}</p>
                    </div>)
                }
           </div>
        </div>
    );
};

export default Timeline;