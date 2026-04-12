"use client";

import { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [resultData, setResultData] = useState(null);

  return (
    <AppContext.Provider value={{ resultData, setResultData }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  return useContext(AppContext);
};
