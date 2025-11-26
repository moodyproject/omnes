import React, { createContext, useContext } from 'react';

const NavigationContext = createContext();

export const NavigationProvider = ({ children, setPageDirectly }) => {
    return (
        <NavigationContext.Provider value={{ setPageDirectly }}>
            {children}
        </NavigationContext.Provider>
    );
};

export const useNavigation = () => {
    const context = useContext(NavigationContext);
    if (!context) {
        throw new Error('useNavigation must be used within NavigationProvider');
    }
    return context;
};

