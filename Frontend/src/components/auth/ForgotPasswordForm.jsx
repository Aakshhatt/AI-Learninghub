import React, { useState } from "react";
import { requestPasswordReset } from "../../services/authService";

const ForgotPasswordForm = ({ onSwitchToLogin }) => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null); // { message, resetLink? }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const data = await requestPasswordReset(email.trim());
      setResult(data);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-7 sm:p-8">

      {/* Heading */}
      <div className="mb-7">
        <p className="text-sm font-semibold text-blue-600">
          RESET PASSWORD
        </p>

        <h2 className="mt-2 text-2xl font-bold text-blue-600">
          Forgot your password?
        </h2>

        <p className="mt-2 text-sm text-gray-600">
          Enter your email and we'll create a reset link for you.
        </p>
      </div>

      {result ? (
        <div className="space-y-4">
          <div className="p-3 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm">
            {result.message}
          </div>

          {/* This project has no email service configured yet, so the
              backend returns the reset link directly — display it here so
              the flow actually works end to end. */}
          {result.resetLink && (
            <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-sm">
              <p className="text-blue-700">{result.devNote}</p>
              <a
                href={result.resetLink}
                className="mt-2 block break-all font-medium text-blue-600 underline"
              >
                {result.resetLink}
              </a>
            </div>
          )}

          <button
            type="button"
            onClick={onSwitchToLogin}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition"
          >
            Back to Login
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
              htmlFor="forgot-email"
              className="block mb-2 text-sm font-medium text-gray-700"
            >
              Email Address
            </label>

            <input
              id="forgot-email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder="Enter your email"
              autoComplete="email"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold rounded-xl transition"
          >
            {isSubmitting ? "Sending..." : "Send Reset Link"}
          </button>

          <p className="text-center text-sm text-gray-600">
            Remembered your password?{" "}
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="font-semibold text-blue-600 hover:text-blue-700"
            >
              Login
            </button>
          </p>

        </form>
      )}

    </div>
  );
};

export default ForgotPasswordForm;
