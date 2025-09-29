import React, { createContext, useContext, useState } from 'react';

const DropdownContext = createContext();

export function DropdownProvider({ children }) {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const hasActiveDropdown = activeDropdown !== null;

  return (
    <DropdownContext.Provider value={{
      activeDropdown,
      setActiveDropdown,
      hasActiveDropdown
    }}>
      {children}
    </DropdownContext.Provider>
  );
}

export function useDropdown() {
  const context = useContext(DropdownContext);
  if (!context) {
    throw new Error('useDropdown must be used within a DropdownProvider');
  }
  return context;
}
