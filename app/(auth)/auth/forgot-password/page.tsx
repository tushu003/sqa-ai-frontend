"use client";

import React from "react";
import { useForm } from "react-hook-form";

type ForgotPasswordForm = {
  email: string;
};

export default function ForgotPassword() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordForm>();

  const onSubmit = (data: ForgotPasswordForm) => {
    console.log("Forgot Password Email:", data);
    // You can add toast or redirect logic here
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-purple-100 to-blue-50">
      <div className="max-w-md w-full bg-white shadow-xl rounded-xl p-8 sm:p-10">
        <h2 className="text-3xl font-bold text-center text-[#1D1F2C] mb-6">
          Forgot Password
        </h2>

        <p className="text-center text-gray-600 text-sm mb-6">
          Enter your email and we&rsquo;ll send you a link to reset your
          password.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email Field */}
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
                {errors.email.message as string}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 text-white font-semibold rounded-md transition-all bg-gradient-to-r from-[#6a5af9] to-[#8e4efc] hover:from-[#5a48e8] hover:to-[#7d3fec]"
          >
            Send Reset Link
          </button>
        </form>
      </div>
    </section>
  );
}
