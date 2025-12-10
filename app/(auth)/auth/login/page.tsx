"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import { HiEye, HiEyeOff } from "react-icons/hi"; // Importing eye icons for visibility toggle

type LoginForm = {
  email: string;
  password: string;
};

function LoginForm() {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // State for toggling password visibility
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/";

  const onSubmit = async (data: LoginForm) => {
    setLoading(true); // Set loading to true when the button is clicked
    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      console.log("res", result);

      if (response.ok) {
        toast.success(result.message);

        // Simulate a delay for user feedback
        setTimeout(() => {
          localStorage.setItem("token", result.token); // Save token to localStorage
          router.push(redirectTo); // Redirect to intended destination or home
        }, 2000); // Wait for 2 seconds to allow the toast to appear
      } else {
        toast.error(result.message || "An error occurred during login.");
      }
    } catch {
      toast.error("Network error. Please try again later.");
    } finally {
      // Do not set loading to false until the page has redirected
      // setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-purple-100 to-blue-50">
      <div className="max-w-md w-full bg-white shadow-xl rounded-xl p-8 sm:p-10">
        <h2 className="text-3xl font-bold text-center text-[#1D1F2C] mb-6">
          Login to Your Account
        </h2>

        <div className="mb-4">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="text-sm text-purple-600 hover:text-purple-800 hover:underline transition-colors cursor-pointer"
          >
            ← Back to Home
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email address",
                },
              })}
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            {errors.email && (
              <p className="text-sm text-red-500 mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              {...register("password", {
                required: "Password is required",
              })}
              type={showPassword ? "text" : "password"} // Toggle between text and password
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            {/* Eye icon for toggling password visibility */}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)} // Toggle visibility
              className="absolute right-3 top-2/3 transform -translate-y-1/2 text-gray-500"
            >
              {showPassword ? <HiEyeOff size={24} /> : <HiEye size={24} />}
            </button>
            {errors.password && (
              <p className="text-sm text-red-500 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 text-white font-semibold rounded-md transition-all bg-gradient-to-r from-[#6a5af9] to-[#8e4efc] hover:from-[#5a48e8] hover:to-[#7d3fec] cursor-pointer"
          >
            {loading ? "Logging In..." : "Login"}
          </button>
        </form>

        {/* 🔗 Redirect to Sign Up */}
        <p className="mt-6 text-center text-sm text-gray-600">
          Don&rsquo;t have an account?{" "}
          <Link
            href="/auth/sign-up"
            className="text-[#6a5af9] font-semibold hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </section>
  );
}

function LoginFallback() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-purple-100 to-blue-50">
      <div className="max-w-md w-full bg-white shadow-xl rounded-xl p-8 sm:p-10">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6a5af9] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading login form...</p>
        </div>
      </div>
    </section>
  );
}

export default function Login() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginForm />
    </Suspense>
  );
}
