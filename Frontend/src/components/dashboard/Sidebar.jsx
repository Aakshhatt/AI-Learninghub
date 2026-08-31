import React from "react";
import { NavLink, Link } from "react-router-dom";

const navItems = [
  {
    to: "/",
    icon: "🏠",
    label: "Home",
  },
  {
    to: "/dashboard",
    icon: "📊",
    label: "Dashboard",
  },
  {
    to: "/learning",
    icon: "📚",
    label: "Learning",
  },
  {
    to: "/roadmap",
    icon: "🗺️",
    label: "Roadmap",
  },
  {
    to: "/skills",
    icon: "🎯",
    label: "Skills",
  },
  {
    to: "/profile",
    icon: "👤",
    label: "Profile",
  },
  {
    to: "/history",
    icon: "🕘",
    label: "History",
  },
  {
    to: "/settings",
    icon: "⚙️",
    label: "Settings",
  },
];

const Sidebar = ({ onLogout }) => {
  return (
    <div className="h-full w-full flex flex-col bg-brand-navy border-r border-white/10 px-4 py-6 overflow-hidden">

      {/* ================= LOGO ================= */}
      <Link
        to="/"
        className="flex items-center gap-2 px-2 mb-8 shrink-0"
      >
        <div className="w-9 h-9 bg-brand-blue rounded-xl flex items-center justify-center">
          <span className="text-white font-bold">
            AI
          </span>
        </div>

        <span className="text-lg font-bold text-white">
          Learning Hub
        </span>
      </Link>

      {/* ================= NAVIGATION ================= */}
      <nav className="flex flex-col gap-1 shrink-0">

        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-brand-blue/15 text-brand-blue"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <span className="text-base">
              {item.icon}
            </span>

            <span>
              {item.label}
            </span>
          </NavLink>
        ))}

      </nav>

      {/* ================= AVAILABLE SPACE ================= */}
      <div className="flex-1" />

      {/* ================= OVERALL PROGRESS ================= */}
      <div className="shrink-0 mb-6">

        <div className="px-4 py-4 bg-white/5 border border-white/10 rounded-xl">

          <p className="text-xs text-gray-400 mb-1">
            Overall Progress
          </p>

          <p className="text-2xl font-bold text-white">
            68%
          </p>

          <div className="mt-2 h-2 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full w-[68%] bg-brand-blue rounded-full" />
          </div>

        </div>

      </div>

      {/* ================= LOGOUT ================= */}
      <div className="shrink-0">

        <button
          type="button"
          onClick={onLogout}
          className="
            w-full
            flex
            items-center
            gap-3
            px-4
            py-3
            rounded-xl
            text-sm
            font-medium
            text-red-400
            hover:bg-red-500/10
            hover:text-red-300
            transition
          "
        >
          <span className="text-base">
            🚪
          </span>

          <span>
            Logout
          </span>
        </button>

      </div>

    </div>
  );
};

export default Sidebar;