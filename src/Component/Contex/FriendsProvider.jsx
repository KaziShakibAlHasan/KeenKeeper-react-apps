import React, { createContext } from 'react';
const FriendsContex = createContext();
const FriendsProvider = ({children}) => {
    return (
        <div>
            <FriendsContex.Provider>
                {children}
            </FriendsContex.Provider>
        </div>
    );
};

export default FriendsProvider;