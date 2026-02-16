import { createContext, useContext, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
const ModalContext = createContext();
export const ModalContextProvider = ({ children }) => {

  const [isloadingconnect, setIsloadingconnect] = useState(false)

  const contextValue = useMemo(() => ({
    isloadingconnect, setIsloadingconnect,
  }), [isloadingconnect]);
  return (
    <ModalContext.Provider value={contextValue}>
      {children}
    </ModalContext.Provider>
  );
};
ModalContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
export const useModalContext = () => useContext(ModalContext); 