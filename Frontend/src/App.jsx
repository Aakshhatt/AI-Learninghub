import React from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import ProfileSidebarPanel from "./components/ProfileSidebarPanel";
import { useAuth } from "./context/AuthContext";

import Navbar from "./components/landing/Navbar";
import Hero from "./components/landing/Hero";
import HowItWorks from "./components/landing/HowItWorks";
import GoalInput from "./components/landing/GoalInput";
import Features from "./components/landing/Features";
import Footer from "./components/landing/Footer";
import AIChat from "./components/ai/AIChat";
import ContactSection from "./components/landing/ContactSection";

import LoginForm from "./components/auth/LoginForm";
import RegisterForm from "./components/auth/RegisterForm";
import ForgotPasswordForm from "./components/auth/ForgotPasswordForm";
import ProfileGate from "./components/common/ProfileGate";
import LiveNetworkBackground from "./components/common/LiveNetworkBackground";

import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import History from "./pages/History";
import Settings from "./pages/Settings";
import FeatureDetail from "./pages/FeatureDetail";
import Skills from "./pages/Skills";
import Roadmap from "./pages/Roadmap";
import ResetPassword from "./pages/ResetPassword";
import LearningHub from "./components/learning/LearningHub";

// =====================================================
// LANDING PAGE
// =====================================================

const LandingPage = () => (
  <>
    <Hero />
    <HowItWorks />
    <GoalInput />
    <Features />
    <AIChat />
    <ContactSection />
  </>
);

// =====================================================
// APP
// =====================================================

const App = () => {
  const navigate = useNavigate();

  const {
    authMode,
    setAuthMode,
    isLoggedIn,
    user,
    logout,
    updateUser,
  } = useAuth();

  // ===================================================
  // LOGIN SUCCESS
  // (AuthContext.login already set user/isLoggedIn + saved the token)
  // ===================================================

  const handleLoginSuccess = () => {
    navigate("/profile");
  };

  // ===================================================
  // REGISTER SUCCESS
  // (AuthContext.register already logged the user in)
  // ===================================================

  const handleRegisterSuccess = () => {
    navigate("/profile");
  };

  // ===================================================
  // LOGOUT
  // ===================================================

  const handleLogout = () => {
    logout();

    navigate("/");

    setTimeout(() => {
      setAuthMode("login");
    }, 100);
  };

  // ===================================================
  // UPDATE USER
  // ===================================================

  const handleUpdateUser = (updatedUser) => {
    updateUser(updatedUser);
  };

  // ===================================================
  // UI
  // ===================================================

  return (
    <div className="min-h-screen bg-brand-dark overflow-x-hidden">

      <LiveNetworkBackground />

      <Routes>

        {/* =================================================
            LANDING PAGE
        ================================================= */}

        <Route
          path="/"
          element={
            <>
              <Navbar
                isLoggedIn={isLoggedIn}
                user={user}
                onLogin={() => setAuthMode("login")}
                onRegister={() => setAuthMode("register")}
                onLogout={handleLogout}
              />

              <main className="pt-[76px]">
                <LandingPage />
              </main>

              <Footer />
            </>
          }
        />
        <Route
          path="/learning"
          element={
            <ProfileGate feature="the Learning Hub">
              <LearningHub />
            </ProfileGate>
          }
        />

        {/* =================================================
            RESET PASSWORD
        ================================================= */}

        <Route path="/reset-password" element={<ResetPassword />} />

        {/* =================================================
            DASHBOARD
        ================================================= */}

        <Route
          path="/dashboard"
          element={
            <Dashboard
              user={user}
              onLogout={handleLogout}
            />
          }
        />

        {/* =================================================
            PROFILE
        ================================================= */}

        <Route
          path="/profile"
          element={
            <Profile
              user={user}
              onLogout={handleLogout}
              onUpdateUser={handleUpdateUser}
            />
          }
        />

        {/* =================================================
            HISTORY
        ================================================= */}

        <Route
          path="/history"
          element={
            <History
              user={user}
              onLogout={handleLogout}
            />
          }
        />

        {/* =================================================
            SETTINGS
        ================================================= */}

        <Route
          path="/settings"
          element={
            <Settings
              user={user}
              onLogout={handleLogout}
            />
          }
        />

        {/* =================================================
            SKILLS
        ================================================= */}

        <Route
          path="/skills"
          element={
            <Skills
              user={user}
              onLogout={handleLogout}
            />
          }
        />

        {/* =================================================
            ROADMAP
        ================================================= */}

        <Route
          path="/roadmap"
          element={
            <Roadmap
              user={user}
              onLogout={handleLogout}
            />
          }
        />

        {/* =================================================
            FEATURE DETAIL
        ================================================= */}

        <Route
          path="/features/:slug"
          element={<FeatureDetail />}
        />

      </Routes>

      {/* ===================================================
          PROFILE SIDEBAR
      =================================================== */}

      <ProfileSidebarPanel
        user={user}
        onLogout={handleLogout}
      />

      {/* ===================================================
          LOGIN / REGISTER MODAL
      =================================================== */}

      {authMode && !isLoggedIn && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">

          <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-brand-navy border border-white/10 rounded-3xl shadow-2xl">

            {/* Close Button */}

            <button
              type="button"
              onClick={() => setAuthMode(null)}
              className="
                absolute
                top-4
                right-5
                z-20
                w-9
                h-9
                rounded-full
                bg-white/10
                hover:bg-white/20
                text-white
                text-xl
                transition
              "
            >
              ×
            </button>

            {/* =================================================
                LOGIN
            ================================================= */}

            {authMode === "login" && (
              <LoginForm
                onLoginSuccess={handleLoginSuccess}
                onSwitchToRegister={() =>
                  setAuthMode("register")
                }
                onForgotPassword={() => setAuthMode("forgot")}
              />
            )}

            {/* =================================================
                REGISTER
            ================================================= */}

            {authMode === "register" && (
              <RegisterForm
                onRegisterSuccess={handleRegisterSuccess}
                onSwitchToLogin={() =>
                  setAuthMode("login")
                }
              />
            )}

            {/* =================================================
                FORGOT PASSWORD
            ================================================= */}

            {authMode === "forgot" && (
              <ForgotPasswordForm
                onSwitchToLogin={() => setAuthMode("login")}
              />
            )}

          </div>
        </div>
      )}

    </div>
  );
};

export default App;