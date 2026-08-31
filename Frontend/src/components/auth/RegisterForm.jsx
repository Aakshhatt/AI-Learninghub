import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";

const RegisterForm = ({
  onRegisterSuccess,
  onSwitchToLogin,
}) => {
  const { register } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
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

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill all fields.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      if (onRegisterSuccess) {
        onRegisterSuccess();
      }
    } catch (err) {
      setError(err.message || "Could not create account.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-7 sm:p-8">

      {/* Heading */}
      <div className="mb-7">
        <p className="text-sm font-semibold text-blue-600">
          CREATE ACCOUNT
        </p>

        <h2 className="mt-2 text-2xl font-bold text-gray-900">
          Join AI Learning Hub
        </h2>

        <p className="mt-2 text-sm text-gray-600">
          Create your account and start your personalized
          learning journey.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        {/* Error */}
        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
            {error}
          </div>
        )}

        {/* Name */}
        <div>
          <label
            htmlFor="register-name"
            className="block mb-2 text-sm font-medium text-gray-700"
          >
            Full Name
          </label>

          <input
            id="register-name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            autoComplete="name"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="register-email"
            className="block mb-2 text-sm font-medium text-gray-700"
          >
            Email Address
          </label>

          <input
            id="register-email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            autoComplete="email"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="register-password"
            className="block mb-2 text-sm font-medium text-gray-700"
          >
            Password
          </label>

          <div className="relative">

            <input
              id="register-password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              autoComplete="new-password"
              minLength={6}
              required
              className="w-full px-4 py-3 pr-20 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-500"
            >
              {showPassword ? "Hide" : "Show"}
            </button>

          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <label
            htmlFor="register-confirm-password"
            className="block mb-2 text-sm font-medium text-gray-700"
          >
            Confirm Password
          </label>

          <div className="relative">

            <input
              id="register-confirm-password"
              name="confirmPassword"
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              autoComplete="new-password"
              minLength={6}
              required
              className="w-full px-4 py-3 pr-20 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-500"
            >
              {showConfirmPassword
                ? "Hide"
                : "Show"}
            </button>

          </div>
        </div>

        {/* Terms */}
        <div className="flex items-start gap-2">

          <input
            id="terms"
            type="checkbox"
            required
            className="w-4 h-4 mt-1"
          />

          <label
            htmlFor="terms"
            className="text-sm text-gray-600"
          >
            I agree to the Terms of Service and
            Privacy Policy.
          </label>

        </div>

        {/* Register */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold rounded-xl transition"
        >
          {isSubmitting ? "Creating account..." : "Create Account"}
        </button>

        {/* Login */}
        <p className="text-center text-sm text-gray-600">

          Already have an account?{" "}

          <button
            type="button"
            onClick={onSwitchToLogin}
            className="font-semibold text-blue-600 hover:text-blue-700"
          >
            Login
          </button>

        </p>

      </form>

    </div>
  );
};

export default RegisterForm;