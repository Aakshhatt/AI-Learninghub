import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  loginUser,
  registerUser,
  logoutUser,
  fetchCurrentUser,
} from "../services/authService";
import { getToken } from "../services/api";
import { pingStreak } from "../services/streakService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [authMode, setAuthMode] = useState(null);

  // ===============================
  // LOGIN STATE
  // ===============================

  const [isLoggedIn, setIsLoggedIn] = useState(() => Boolean(getToken()));
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [streakDays, setStreakDays] = useState(0);

  // Records today's activity and updates the streak once per session,
  // whenever the person is (or becomes) logged in.
  const recordActivity = async () => {
    try {
      const days = await pingStreak();
      setStreakDays(days);
    } catch (error) {
      console.error("Failed to update streak:", error);
    }
  };

  // ===============================
  // ON MOUNT: if a token exists, fetch the current user from the backend
  // ===============================

  useEffect(() => {
    const restoreSession = async () => {
      const token = getToken();

      if (!token) {
        setAuthLoading(false);
        return;
      }

      try {
        const currentUser = await fetchCurrentUser();
        setUser(currentUser);
        setIsLoggedIn(true);
        recordActivity();
      } catch (error) {
        console.error("Failed to restore session:", error);
        logoutUser();
        setUser(null);
        setIsLoggedIn(false);
      } finally {
        setAuthLoading(false);
      }
    };

    restoreSession();
  }, []);

  // ===============================
  // REGISTER
  // ===============================

  const register = async ({ name, email, password }) => {
    const registeredUser = await registerUser({ name, email, password });
    setUser(registeredUser);
    setIsLoggedIn(true);
    setAuthMode(null);
    recordActivity();
    return registeredUser;
  };

  // ===============================
  // LOGIN
  // ===============================

  const login = async ({ email, password }) => {
    const loggedInUser = await loginUser({ email, password });
    setUser(loggedInUser);
    setIsLoggedIn(true);
    setAuthMode(null);
    recordActivity();
    return loggedInUser;
  };

  // ===============================
  // UPDATE USER (after a profile save)
  // ===============================

  const updateUser = (updatedUser) => {
    if (!updatedUser) return;
    setUser(updatedUser);
  };

  // ===============================
  // LOGOUT
  // ===============================

  const logout = () => {
    logoutUser();
    setIsLoggedIn(false);
    setUser(null);
    setAuthMode(null);
    setStreakDays(0);
  };

  // ===============================
  // REQUIRE LOGIN
  // ===============================

  const requireAuth = () => {
    if (isLoggedIn && user) {
      return true;
    }

    setAuthMode("login");

    return false;
  };

  // ===============================
  // CONTEXT VALUE
  // ===============================

  const value = {
    authMode,
    setAuthMode,

    isLoggedIn,
    setIsLoggedIn,

    user,
    setUser,

    streakDays,

    authLoading,

    login,
    register,
    logout,
    updateUser,

    requireAuth,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
};

// ===============================
// CUSTOM HOOK
// ===============================

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
