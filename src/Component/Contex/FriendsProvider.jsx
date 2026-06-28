import React, { createContext, useState } from 'react';
import { toast } from 'react-toastify';
export const FriendsContex = createContext();
const FriendsProvider = ({ children }) => {
    const [storedCallFriends, setStoredCallFriends] = useState([]);
    const [storedTextFriends, setStoredTextFriends] = useState([]);
    const [storedVideoFriends, setStoredVideoFriends] = useState([]);
    const handleCallbtn = (friend) => {
        const isExistFriend = storedCallFriends.find((friends) => friends.id == friend.id)

        if (isExistFriend) {

            toast.error('The Friends is alreday Call')
        }
        else {
            setStoredCallFriends([...storedCallFriends, friend])
            toast.success("Call the Friends")
        }
    }
    const handleTextBtn = (friend) => {
        const ixExistFriends = storedTextFriends.find((friends) => friends.id == friend.id)
        if (ixExistFriends) {
            toast.error('The Friends is alreday Text')
        }
        else {
            setStoredTextFriends([...storedTextFriends, friend])
            toast.success("Text the Friends")
        }
        
    }
    const handleVideoBtn = (friend) => {
        const ixExistFriends = storedVideoFriends.find((friends) => friends.id == friend.id)
        if (ixExistFriends) {
            toast.error('The Friends is alreday Text')
        }
        else {
            setStoredVideoFriends([...storedVideoFriends, friend])
            toast.success("Text the Friends")
        }
    }

    const data = {
        handleCallbtn,
        handleTextBtn,
        handleVideoBtn,
        storedCallFriends,
        storedTextFriends,
        storedVideoFriends
        

    }
    return (
        <div>
            <FriendsContex.Provider value={data}>
                {children}
            </FriendsContex.Provider>
        </div>
    );
};

export default FriendsProvider;