import React, { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import request from "../services/api";

const Settings = ({ user, onLogout }) => {
  const { theme, toggleTheme } = useTheme();
  const { logout } = useAuth();

  // ===============================
  // CHANGE PASSWORD
  // ===============================

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordMessage("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("Please fill all password fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    setSavingPassword(true);

    try {
      const data = await request("/auth/password", {
        method: "PUT",
        body: { currentPassword, newPassword },
      });
      setPasswordMessage(data.message || "Password updated.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      setPasswordError(error.message || "Failed to update password.");
    } finally {
      setSavingPassword(false);
    }
  };

  // ===============================
  // DELETE ACCOUNT
  // ===============================

  const [deletePassword, setDeletePassword] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    setDeleteError("");

    if (!deletePassword) {
      setDeleteError("Enter your password to confirm.");
      return;
    }

    setDeleting(true);

    try {
      await request("/auth/account", {
        method: "DELETE",
        body: { password: deletePassword },
      });
      logout();
      if (onLogout) onLogout();
    } catch (error) {
      setDeleteError(error.message || "Failed to delete account.");
      setDeleting(false);
    }
  };

  return (
    <DashboardLayout user={user} onLogout={onLogout} title="Settings">
      <div className="max-w-2xl mx-auto space-y-6">

        {/* ================= ACCOUNT INFO ================= */}

        <div className="bg-brand-navy border border-white/10 rounded-2xl p-6">
          <h3 className="font-semibold text-white mb-4">Account</h3>
          <div className="text-sm space-y-2">
            <p className="text-gray-400">
              Name: <span className="text-white">{user?.name}</span>
            </p>
            <p className="text-gray-400">
              Email: <span className="text-white">{user?.email}</span>
            </p>
          </div>
        </div>

        {/* ================= APPEARANCE ================= */}

        <div className="bg-brand-navy border border-white/10 rounded-2xl p-6">
          <h3 className="font-semibold text-white mb-4">Appearance</h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white">Theme</p>
              <p className="text-xs text-gray-400 mt-1">
                Currently using {theme === "dark" ? "Dark" : "Light"} mode.
              </p>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm text-white hover:bg-white/10 transition"
            >
              Switch to {theme === "dark" ? "Light" : "Dark"}
            </button>
          </div>
        </div>

        {/* ================= CHANGE PASSWORD ================= */}

        <div className="bg-brand-navy border border-white/10 rounded-2xl p-6">
          <h3 className="font-semibold text-white mb-4">Change Password</h3>

          <form onSubmit={handleChangePassword} className="space-y-3">
            <input
              type="password"
              placeholder="Current password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-blue"
            />
            <input
              type="password"
              placeholder="New password (min 6 characters)"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-blue"
            />
            <input
              type="password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-blue"
            />

            {passwordError && (
              <p className="text-sm text-red-400">{passwordError}</p>
            )}
            {passwordMessage && (
              <p className="text-sm text-green-400">{passwordMessage}</p>
            )}

            <button
              type="submit"
              disabled={savingPassword}
              className="rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              {savingPassword ? "Saving..." : "Update Password"}
            </button>
          </form>
        </div>

        {/* ================= DANGER ZONE ================= */}

        <div className="bg-brand-navy border border-red-500/30 rounded-2xl p-6">
          <h3 className="font-semibold text-red-400 mb-2">Danger Zone</h3>
          <p className="text-sm text-gray-400 mb-4">
            Permanently delete your account and all your data. This cannot be undone.
          </p>

          {!confirmingDelete ? (
            <button
              type="button"
              onClick={() => setConfirmingDelete(true)}
              className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2 text-sm text-red-400 hover:bg-red-500/20 transition"
            >
              Delete Account
            </button>
          ) : (
            <form onSubmit={handleDeleteAccount} className="space-y-3">
              <input
                type="password"
                placeholder="Enter your password to confirm"
                value={deletePassword}
                onChange={(e) => setDeletePassword(e.target.value)}
                className="w-full rounded-lg bg-white/5 border border-red-500/30 px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-400"
              />
              {deleteError && (
                <p className="text-sm text-red-400">{deleteError}</p>
              )}
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={deleting}
                  className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
                >
                  {deleting ? "Deleting..." : "Confirm Delete"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmingDelete(false);
                    setDeletePassword("");
                    setDeleteError("");
                  }}
                  className="rounded-lg border border-white/15 px-4 py-2 text-sm text-white hover:bg-white/10 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </DashboardLayout>
  );
};

export default Settings;
