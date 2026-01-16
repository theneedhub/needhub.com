"use client";

import { useAuthStore } from "@/app/store/useAuthStore";
import useGlobalStore from "@/app/store/useGlobalStore";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useParams, useRouter } from "next/navigation";
import React, { useState } from "react";
import { SyncLoader } from "react-spinners";
import { toast } from "sonner";

const ResetPasswordPage = () => {
  const { resetPassword } = useAuthStore();
  const [confirmPassword, setConfirmPassword] = useState("");

  const { token } = useParams();
  const [password, setPassword] = useState("");
  const { loading } = useGlobalStore();
  const router = useRouter();

  const handleForgotPasswordClick = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await resetPassword(token, password);
    if (response?.success) {
      toast.success("Password Changed Successfully!");
      setTimeout(() => {
        router.push("/sign-in");
      }, 1000);
    } else {
      toast.error("Failed to change password");
    }
  };
  const passwordValid = password.length >= 6;
  const passwordsMatch = password === confirmPassword;
  // const passwordsMatch = password === confirmPassword;
  return (
    <div className="flex items-center justify-center bg-gray-100 dark:bg-gray-800 py-6 px-4">
      {loading ? (
        <div className="flex h-screen w-full justify-center items-center">
          <SyncLoader color="#36d7b7" />
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-md w-full max-w-md">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            Reset Your Password
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6 text-sm">
            Enter your new password below. Make sure isn&apos;t something secure
            and easy for you to remember.
          </p>
          <form className="space-y-4">
            {/* Password Field */}
            <div>
              <Label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                New password
              </Label>
              <Input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="*****"
                className={`w-full border rounded-lg px-4 py-2 focus:outline-none ${
                  password && !passwordValid
                    ? "border-red-500"
                    : "border-gray-300 dark:border-gray-700"
                }`}
                required
              />
              {password && !passwordValid && (
                <p className="text-red-500 text-sm mt-1">
                  Password must be at least 6 characters
                </p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div>
              <Label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Confirm Password
              </Label>
              <Input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="********"
                className={`w-full rounded-lg px-4 py-2 focus:outline-none ${
                  confirmPassword && !passwordsMatch
                    ? "border-red-500"
                    : "border border-gray-300 dark:border-gray-700"
                }`}
                required
              />
              {confirmPassword && !passwordsMatch && (
                <p className="text-red-500 text-sm mt-1">
                  Passwords do not match
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              onClick={handleForgotPasswordClick}
              className={`w-full bg-blue-500 dark:bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none transition-opacity ${
                !passwordValid || !passwordsMatch
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
              disabled={!passwordValid || !passwordsMatch}
            >
              Reset Password
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ResetPasswordPage;
