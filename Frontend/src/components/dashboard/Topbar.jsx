import React from "react";
import ProfileMenu from "../ProfileMenu";

const Topbar = ({ user, onLogout, title = "Dashboard" }) => {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between px-6 py-4 bg-brand-dark/90 backdrop-blur-md border-b border-white/10">
      <h1 className="text-xl font-bold text-white">
        {title}
      </h1>

      <ProfileMenu
        user={user}
        onLogout={onLogout}
      />
    </header>
  );
};

export default Topbar;