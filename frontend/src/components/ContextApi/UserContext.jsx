import React, { createContext, useState } from 'react';

const UserContext = createContext();

const UserContextProvider = ({ children }) => {
    
       const [user,setUser] = useState('ali');
    return (
        <UserContext.Provider value={{ user}}>
            {children}
        </UserContext.Provider>
    );
};

export { UserContext, UserContextProvider };