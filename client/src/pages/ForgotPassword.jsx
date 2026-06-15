import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import axiosInstance from "../utils/axiosInstance";

// B Blogs Logo Component
const BlogsLogo = () => (
  <div className="flex items-center justify-center gap-1 mb-1">
    <div className="bg-blue-600 text-white rounded px-1.5 py-0.5 font-bold text-lg leading-none">
      B
    </div>
    <span className="text-blue-600 font-bold text-xl">Blogs</span>
  </div>
);

export default function ForgotPassword() {
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    setServerError("");
    setSuccessMessage("");
    try {
      await axiosInstance.post("/auth/forgot-password", {
        email: data.email,
      });
      setSuccessMessage("Password reset link sent! Please check your email.");
      reset();
    } catch (err) {
      setServerError(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-xl shadow-md w-full max-w-sm px-8 py-8">

        {/* Logo */}
        <div className="text-center mb-4">
          <BlogsLogo />
        </div>

        {/* Heading */}
        <h2 className="text-center text-base font-bold text-gray-800 mb-1">
          Forgot Password
        </h2>
        <p className="text-center text-xs text-gray-500 mb-5">
          Please enter your email
        </p>

        {/* Success message */}
        {successMessage && (
          <div className="bg-green-50 border border-green-200 text-green-600 text-xs rounded-md px-3 py-2 mb-4">
            {successMessage}
          </div>
        )}

        {/* Server error */}
        {serverError && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-xs rounded-md px-3 py-2 mb-4">
            {serverError}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* Email */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Enter a valid email address",
                },
              })}
              className={`w-full border ${
                errors.email ? "border-red-400" : "border-gray-300"
              } rounded-md px-3 py-2 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Send Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 rounded-md transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Sending...
              </span>
            ) : (
              "Send"
            )}
          </button>

        </form>

        {/* Back to login */}
        <p className="text-center text-xs text-gray-500 mt-5">
          Remember your password?{" "}
          <Link to="/login" className="text-blue-600 hover:underline font-medium">
            Back to Login
          </Link>
        </p>

      </div>
    </div>
  );
}