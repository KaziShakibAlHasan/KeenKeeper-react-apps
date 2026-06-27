import React, { use } from 'react';
import FriendCard from './FriendCard';

const FriendsPromise = fetch('../public/friends.json').then(res => res.json())
const Friends = () => {
    const friends = use(FriendsPromise)
  
    return (
        <div className='w-11/12 mx-auto mt-20'>
            <h2 className='font-bold '>Your Friends</h2>
            <div className='grid grid-cols-4 gap-6'>
                {
                    friends.map((friend) => <FriendCard friend={friend} key={friend.id}></FriendCard> )
                }               
            </div>
        </div>
    );
};

export default Friends;