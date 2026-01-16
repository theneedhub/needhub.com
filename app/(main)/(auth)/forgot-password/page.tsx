"use client";

import { useAuthStore } from "@/app/store/useAuthStore";
import useGlobalStore from "@/app/store/useGlobalStore";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React, { useState } from "react";
import { SyncLoader } from "react-spinners";
import { toast } from "sonner";

const ForgotPasswordPage = () => {
  const { forgotPassword, user } = useAuthStore();
  const [email, setEmail] = useState("");
  const { loading } = useGlobalStore();

  const handleForgotPasswordClick = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await forgotPassword(email);
    if (response.success && !response.error) {
      toast.success(`Password Reset Email sent to ${email}`);
    } else {
      toast.error(response.error);
    }
  };
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  return (
    <div className="flex items-center justify-center bg-gray-100 dark:bg-gray-800 py-6 px-4">
      {loading ? (
        <div className="flex h-screen w-full justify-center items-center">
          <SyncLoader color="#36d7b7" />
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-md w-full max-w-md">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            Forgot Password
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6 text-sm">
            Please enter the email address associated with your account.
            We&apos;ll send you a link to reset your password.
          </p>
          <form className="space-y-4">
            <div>
              <Label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Email Address
              </Label>
              <Input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`w-full border rounded-lg px-4 py-2 focus:outline-none ${
                  email && !isEmailValid
                    ? "border-red-500"
                    : "border-gray-300 dark:border-gray-700"
                }`}
                required
              />
              {email && !isEmailValid && (
                <p className="text-red-500 text-sm mt-1">
                  Please enter a valid email address
                </p>
              )}
            </div>

            <button
              onClick={handleForgotPasswordClick}
              className={`w-full bg-blue-500 dark:bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none transition-opacity ${
                !isEmailValid ? "opacity-50 cursor-not-allowed" : ""
              }`}
              disabled={!isEmailValid}
            >
              Reset Password
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ForgotPasswordPage;
