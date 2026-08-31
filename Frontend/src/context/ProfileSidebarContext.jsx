import React, { createContext, useContext, useState } from "react";

const ProfileSidebarContext = createContext(null);

export const ProfileSidebarProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);
  const toggle = () => setIsOpen((prev) => !prev);

  return (
    <ProfileSidebarContext.Provider
      value={{
        isOpen,
        open,
        close,
        toggle,
      }}
    >
      {children}
    </ProfileSidebarContext.Provider>
  );
};

export const useProfileSidebar = () => {
  const context = useContext(ProfileSidebarContext);

  if (!context) {
    throw new Error(
      "useProfileSidebar must be used inside ProfileSidebarProvider"
    );
  }

  return context;
};