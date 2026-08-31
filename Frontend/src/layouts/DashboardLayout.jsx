import React from "react";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";

const DashboardLayout = ({
  children,
  user,
  onLogout,
  title = "Dashboard",
}) => {
  return (
    <div className="h-[100dvh] w-full overflow-hidden bg-[var(--app-bg)]">

      {/* =================================================
          FIXED SIDEBAR
      ================================================= */}

      <aside
        className="
          fixed
          left-0
          top-0
          z-50
          hidden
          h-[100dvh]
          w-64
          md:block
        "
      >
        <Sidebar onLogout={onLogout} />
      </aside>


      {/* =================================================
          RIGHT SIDE AREA
      ================================================= */}

      <div className="h-[100dvh] md:ml-64">


        {/* =================================================
            FIXED TOPBAR
        ================================================= */}

        <header
          className="
            fixed
            left-0
            right-0
            top-0
            z-40
            md:left-64
          "
        >
          <Topbar
            user={user}
            onLogout={onLogout}
            title={title}
          />
        </header>


        {/* =================================================
            ONLY THIS AREA WILL SCROLL
        ================================================= */}

        <main
          className="
            h-[100dvh]
            min-w-0
            overflow-y-auto
            overflow-x-hidden
            px-6
            pb-10
            pt-[112px]
          "
        >
          {children}
        </main>

      </div>

    </div>
  );
};

export default DashboardLayout;