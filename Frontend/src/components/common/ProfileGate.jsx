import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  calculateProfileCompletion,
  MIN_PROFILE_COMPLETION,
} from "../../data/profileConstants";

// Blocks a whole page until the person is logged in AND their profile is at
// least MIN_PROFILE_COMPLETION% complete. Used to gate the AI Assistant,
// Skills page, and Learning Hub — these need real profile data (skills,
// career goal) to be useful, and previously had no gate at all.
function ProfileGate({ feature = "this feature", children }) {
  const { isLoggedIn, user, setAuthMode } = useAuth();

  if (!isLoggedIn) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="glass-card max-w-lg p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue/10 text-2xl">
            🔒
          </div>
          <h2 className="mt-4 text-xl font-bold text-white">
            Log in to access {feature}
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Create a free account or log in to continue.
          </p>
          <button
            type="button"
            onClick={() => setAuthMode("login")}
            className="mt-5 rounded-xl bg-brand-blue px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Log In
          </button>
        </div>
      </div>
    );
  }

  const completion = calculateProfileCompletion(user || {});

  if (completion < MIN_PROFILE_COMPLETION) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="glass-card max-w-lg p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue/10 text-2xl">
            🔒
          </div>
          <h2 className="mt-4 text-xl font-bold text-white">
            Complete your profile to unlock {feature}
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Your profile (skills, goals, background) is what makes {feature} personal
            instead of generic. You're at {completion}% — reach{" "}
            {MIN_PROFILE_COMPLETION}% to unlock it.
          </p>

          <div className="mx-auto mt-5 h-2 w-full max-w-xs overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-brand-blue transition-all duration-500"
              style={{
                width: `${Math.min(100, (completion / MIN_PROFILE_COMPLETION) * 100)}%`,
              }}
            />
          </div>

          <p className="mt-2 text-xs text-gray-500">
            {completion}% / {MIN_PROFILE_COMPLETION}% needed
          </p>

          <Link
            to="/profile"
            className="mt-5 inline-block rounded-xl bg-brand-blue px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Complete Profile →
          </Link>
        </div>
      </div>
    );
  }

  return children;
}

export default ProfileGate;
