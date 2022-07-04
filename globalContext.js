import { globalThemes } from '@/config/theme';
import React, { useState, createContext } from 'react';

export const GlobalContext = createContext();

export const GlobalProvider = props => {
  const [globalInfo, setGlobalInfo] = useState({
    userInfo: {},
    colors: globalThemes.light
  });

  return (
    <GlobalContext.Provider value={[globalInfo, setGlobalInfo]}>
      {props.children}
    </GlobalContext.Provider>
  );
};
