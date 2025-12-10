"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function OTP() {
  const { handleSubmit, setValue, watch } = useForm({
    defaultValues: {
      otp: "",
    },
  });

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const otpValue = watch("otp");
  const router = useRouter();

  useEffect(() => {
    // Get email from localStorage
    const storedEmail = localStorage.getItem("signupEmail");
    if (storedEmail) {
      setEmail(storedEmail);
    } else {
      toast.error("No email found. Please sign up again.");
      router.push("/auth/sign-up");
    }
  }, [router]);

  const onSubmit = async () => {
    if (!email) return;
    setLoading(true);
    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, otp: otpValue }),
        }
      );
      const result = await response.json();
      if (response.ok) {
        toast.success(result.message || "OTP verified successfully!");
        // Redirect to dashboard or login
        router.push("/auth/login");
        localStorage.removeItem("signupEmail");
      } else {
        toast.error(result.message || "Invalid OTP. Please try again.");
      }
    } catch {
      toast.error("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email) return;
    setResendLoading(true);
    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/resend-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );
      const result = await response.json();
      if (response.ok) {
        toast.success(result.message || "OTP resent to your email.");
      } else {
        toast.error(result.message || "Failed to resend OTP.");
      }
    } catch {
      toast.error("Network error. Please try again later.");
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#ECE9FF] to-[#F1F4FF]">
      <Card className="w-full max-w-md shadow-2xl rounded-3xl border-0">
        <CardContent className="p-6 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-3 bg-gradient-to-r from-[#6a5af9] to-[#8e4efc] text-transparent bg-clip-text">
            OTP Verification
          </h2>

          <p className="text-center text-sm sm:text-base text-muted-foreground mb-6">
            We&rsquo;ve sent a 6-digit code to your email. Enter it to continue.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* OTP Inputs */}
            <div className="flex items-center justify-center gap-4">
              <InputOTP
                maxLength={6}
                value={otpValue}
                onChange={(value) => setValue("otp", value)}
              >
                <div className="flex items-center gap-2">
                  {/* First 3 Digits */}
                  <InputOTPGroup className="flex gap-2">
                    {[0, 1, 2].map((i) => (
                      <InputOTPSlot
                        key={i}
                        index={i}
                        className="w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14 text-gray-700 rounded-md text-center text-xl font-bold border border-gray-300"
                      />
                    ))}
                  </InputOTPGroup>

                  {/* Separator */}
                  <span className="text-gray-300 text-xl font-bold">-</span>

                  {/* Last 3 Digits */}
                  <InputOTPGroup className="flex gap-2">
                    {[3, 4, 5].map((i) => (
                      <InputOTPSlot
                        key={i}
                        index={i}
                        className="w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14 text-gray-700 rounded-md text-center text-xl font-bold border border-gray-300"
                      />
                    ))}
                  </InputOTPGroup>
                </div>
              </InputOTP>
            </div>

            {/* Error Message */}
            {!otpValue || otpValue.length < 6 ? (
              <p className="text-sm text-red-500 text-center">
                Please enter all 6 digits
              </p>
            ) : null}

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full py-3 text-sm sm:text-base font-semibold rounded-md transition-all bg-gradient-to-r from-[#6a5af9] to-[#8e4efc] hover:from-[#5a48e8] hover:to-[#7d3fec] text-white cursor-pointer"
              disabled={otpValue.length < 6 || loading}
            >
              {loading ? "Verifying..." : "Verify Code"}
            </Button>
          </form>

          {/* Resend Text */}
          <p className="mt-5 text-sm text-center text-muted-foreground">
            Didn&rsquo;t receive the code?{" "}
            <span
              className="text-[#6a5af9] font-semibold hover:underline transition cursor-pointer"
              onClick={handleResend}
              style={{
                pointerEvents: resendLoading ? "none" : "auto",
                opacity: resendLoading ? 0.6 : 1,
              }}
            >
              {resendLoading ? "Resending..." : "Resend"}
            </span>
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
