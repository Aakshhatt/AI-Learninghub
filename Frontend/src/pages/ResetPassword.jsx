import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { resetPassword } from "../services/authService";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      setError("This reset link is missing its token. Please request a new one.");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      await resetPassword({ token, newPassword });
      setDone(true);
    } catch (err) {
      setError(err.message || "Could not reset password. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-dark px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-7 sm:p-8">

        <div className="mb-7">
          <p className="text-sm font-semibold text-blue-600">RESET PASSWORD</p>
          <h2 className="mt-2 text-2xl font-bold text-blue-600">
            Choose a new password
          </h2>
        </div>

        {!token && (
          <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
            This link is missing its reset token. Please request a new one from the
            login screen.
          </div>
        )}

        {done ? (
          <div className="space-y-4">
            <div className="p-3 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm">
              Your password has been updated.
            </div>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition"
            >
              Go to Login
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="reset-new-password"
                className="block mb-2 text-sm font-medium text-gray-700"
              >
                New Password
              </label>
              <input
                id="reset-new-password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter a new password"
                autoComplete="new-password"
                minLength={6}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="reset-confirm-password"
                className="block mb-2 text-sm font-medium text-gray-700"
              >
                Confirm New Password
              </label>
              <input
                id="reset-confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your new password"
                autoComplete="new-password"
                minLength={6}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !token}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold rounded-xl transition"
            >
              {isSubmitting ? "Updating..." : "Update Password"}
            </button>

          </form>
        )}

      </div>
    </div>
  );
};

export default ResetPassword;
