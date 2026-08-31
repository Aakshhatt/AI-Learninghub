import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useProfileSidebar } from "../context/ProfileSidebarContext";

const ProfileSidebarPanel = ({ user, onLogout }) => {
  const { isOpen, close } = useProfileSidebar();
  const location = useLocation();

  // =====================================================
  // USER DATA
  // =====================================================

  const userName = user?.name?.trim() || "User";
  const userEmail = user?.email?.trim() || "";
  const userAvatar = user?.avatar || "";

  const firstLetter = userName.charAt(0).toUpperCase();

  // =====================================================
  // NAVIGATION ICONS
  // =====================================================

  const DashboardIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </svg>
  );

  const RoadmapIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="6" cy="5" r="2" />
      <circle cx="18" cy="19" r="2" />
      <circle cx="18" cy="5" r="2" />
      <circle cx="6" cy="19" r="2" />

      <path d="M8 5h8" />
      <path d="M6 7v10" />
      <path d="M18 7v10" />
      <path d="M8 19h8" />
    </svg>
  );

  const LearningIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
      <path d="M8 6h8" />
      <path d="M8 10h8" />
    </svg>
  );

  const SkillsIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2l2.2 6.3L21 10.5l-5.2 3.8L17.5 21 12 17.3 6.5 21l1.7-6.7L3 10.5l6.8-2.2L12 2Z" />
    </svg>
  );

  const HistoryIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <polyline points="3 4 3 9 8 9" />
      <polyline points="12 7 12 12 15 14" />
    </svg>
  );

  const SettingsIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />

      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );

  // =====================================================
  // MENU ITEMS
  // =====================================================

  const menuItems = [
    {
      to: "/dashboard",
      label: "Dashboard",
      icon: <DashboardIcon />,
    },
    {
      to: "/settings",
      label: "Settings",
      icon: <SettingsIcon />,
    },
  ];

  // =====================================================
  // ACTIVE ROUTE
  // =====================================================

  const isActive = (path) => {
    return location.pathname === path;
  };

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {
    close();

    if (typeof onLogout === "function") {
      onLogout();
    }
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <>
      {/* =================================================
          BACKDROP
      ================================================= */}

      <div
        onClick={close}
        className={`
          fixed inset-0 z-[100]
          bg-black/60 backdrop-blur-[2px]
          transition-opacity duration-300
          ${
            isOpen
              ? "visible opacity-100"
              : "invisible opacity-0"
          }
        `}
      />

      {/* =================================================
          PROFILE SIDEBAR
      ================================================= */}

      <aside
        className={`
          fixed right-0 top-0 z-[101]
          flex h-[100dvh]
          w-80 max-w-[85vw]
          flex-col
          overflow-hidden
          border-l border-white/10
          bg-brand-navy
          shadow-2xl
          transform-gpu
          transition-transform duration-300 ease-out
          ${
            isOpen
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
        aria-hidden={!isOpen}
      >

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-6 py-5">

          <div>
            <p className="text-sm text-gray-400">
              Account
            </p>

            <h2 className="text-lg font-semibold text-white">
              My Profile
            </h2>
          </div>

          <button
            type="button"
            onClick={close}
            aria-label="Close profile sidebar"
            className="
              flex h-9 w-9
              items-center justify-center
              rounded-full
              text-gray-400
              transition
              hover:bg-white/10
              hover:text-white
              active:scale-95
            "
          >
            ✕
          </button>

        </div>

        {/* =================================================
            USER INFORMATION
        ================================================= */}

        <div className="shrink-0 border-b border-white/10 px-6 py-5">

          <div className="flex items-center gap-4">

            {/* AVATAR */}

            <div
              className="
                flex h-14 w-14 shrink-0
                items-center justify-center
                overflow-hidden
                rounded-full
                bg-brand-blue
                text-xl font-bold
                text-white
                shadow-lg
              "
            >
              {userAvatar ? (
                <img
                  src={userAvatar}
                  alt={`${userName} avatar`}
                  className="h-full w-full object-cover"
                />
              ) : (
                firstLetter
              )}
            </div>

            {/* USER DETAILS */}

            <div className="min-w-0 flex-1">

              <p className="truncate font-semibold text-white">
                {userName}
              </p>

              {userEmail ? (
                <p className="mt-1 truncate text-sm text-gray-400">
                  {userEmail}
                </p>
              ) : (
                <p className="mt-1 text-sm text-gray-500">
                  No email available
                </p>
              )}

            </div>

          </div>

        </div>

        {/* =================================================
            NAVIGATION
        ================================================= */}

        <nav
          className="
            min-h-0
            flex-1
            overflow-y-auto
            overscroll-contain
            px-3
            py-4
          "
        >

          <p className="px-3 pb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Navigation
          </p>

          <div className="space-y-1">

            {menuItems.map((item) => {
              const active = isActive(item.to);

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={close}
                  className={`
                    group
                    flex items-center gap-3
                    rounded-xl
                    px-4 py-3
                    transition-all duration-200
                    active:scale-[0.98]

                    ${
                      active
                        ? "bg-brand-blue text-white shadow-lg shadow-blue-500/10"
                        : "text-gray-300 hover:bg-white/5 hover:text-white"
                    }
                  `}
                >

                  {/* ICON */}

                  <span
                    className={`
                      shrink-0 transition-colors
                      ${
                        active
                          ? "text-white"
                          : "text-gray-400 group-hover:text-brand-blue"
                      }
                    `}
                  >
                    {item.icon}
                  </span>

                  {/* LABEL */}

                  <span className="font-medium">
                    {item.label}
                  </span>

                  {/* ACTIVE INDICATOR */}

                  {active && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-white" />
                  )}

                </Link>
              );
            })}

          </div>

        </nav>

        {/* =================================================
            LOGOUT
        ================================================= */}

        <div
          className="
            shrink-0
            border-t border-white/10
            bg-brand-navy
            px-3 py-4
            pb-[max(1rem,env(safe-area-inset-bottom))]
          "
        >

          <button
            type="button"
            onClick={handleLogout}
            className="
              flex w-full items-center gap-3
              rounded-xl
              px-4 py-3
              text-left
              text-red-400
              transition-all duration-200
              hover:bg-red-500/10
              hover:text-red-300
              active:scale-[0.98]
            "
          >

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="shrink-0"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>

            <span className="font-medium">
              Logout
            </span>

          </button>

        </div>

      </aside>
    </>
  );
};

export default ProfileSidebarPanel;