import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";

const LoginForm = ({ onLoginSuccess, onSwitchToRegister, onForgotPassword }) => {
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));

  setError("");
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.email.trim() === "" || formData.password.trim() === "") {
      setError("Please enter email and password.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setIsSubmitting(true);

    try {
      const loggedInUser = await login({
        email: formData.email.trim(),
        password: formData.password,
      });

      if (onLoginSuccess) {
        onLoginSuccess(loggedInUser);
      }
    } catch (err) {
      setError(err.message || "Invalid email or password.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-7 sm:p-8">

      {/* Heading */}
      <div className="mb-7">
        <p className="text-sm font-semibold text-blue-600">
          ACCOUNT LOGIN
        </p>

        <h2 className="mt-2 text-2xl font-bold text-blue-600">
          Welcome Back
        </h2>

        <p className="mt-2 text-sm text-gray-600">
          Login to continue your learning journey.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Error */}
        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
            {error}
          </div>
        )}

        {/* Email */}
        <div>
          <label
            htmlFor="login-email"
            className="block mb-2 text-sm font-medium text-gray-700"
          >
            Email Address
          </label>

          <input
            id="login-email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            autoComplete="email"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="login-password"
            className="block mb-2 text-sm font-medium text-gray-700"
          >
            Password
          </label>

          <div className="relative">

            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              minLength={6}
              className="w-full px-4 py-3 pr-20 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 text-sm text-gray-500 hover:text-blue-600"
            >
              {showPassword ? "Hide" : "Show"}
            </button>

          </div>
        </div>

        {/* Remember */}
        <div className="flex items-center justify-between">

          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              className="w-4 h-4"
            />

            Remember me
          </label>

          <button
            type="button"
            onClick={onForgotPassword}
            className="text-sm text-blue-600 hover:text-blue-700"
          >
            Forgot Password?
          </button>

        </div>

        {/* Login */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold rounded-xl transition"
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </button>

        {/* Register */}
        <p className="text-center text-sm text-gray-600">
          Don't have an account?{" "}

          <button
            type="button"
            onClick={onSwitchToRegister}
            className="font-semibold text-blue-600 hover:text-blue-700"
          >
            Register
          </button>
        </p>

      </form>

    </div>
  );
};

export default LoginForm;