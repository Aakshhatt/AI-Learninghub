import React from "react";
import { useProfileSidebar } from "../context/ProfileSidebarContext";

const ProfileMenu = ({ user }) => {
  const { open } = useProfileSidebar();

  const userName = user?.name || "User";
  const userAvatar = user?.avatar || "";
  const firstLetter = userName.charAt(0).toUpperCase();

  return (
    <button
      type="button"
      onClick={open}
      className="
        flex items-center gap-3
        px-3 py-2
        rounded-xl
        hover:bg-white/10
        transition
      "
    >
      {/* Avatar */}
      <div
        className="
          w-10 h-10
          rounded-full
          bg-brand-blue
          text-white
          flex items-center justify-center
          font-bold
          overflow-hidden
        "
      >
        {userAvatar ? (
          <img
            src={userAvatar}
            alt="avatar"
            className="w-full h-full object-cover"
          />
        ) : (
          firstLetter
        )}
      </div>

      {/* User Information */}
      <div className="text-left">
        <p className="text-sm font-semibold text-white">
          {userName}
        </p>

        <p className="text-xs text-gray-400">
          Profile
        </p>
      </div>
    </button>
  );
};

export default ProfileMenu;