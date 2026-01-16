"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useAuthStore } from "@/app/store/useAuthStore";
import useGlobalStore from "@/app/store/useGlobalStore";
import { SyncLoader } from "react-spinners";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

// Zod validation schema
const signInSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignInFormData = z.infer<typeof signInSchema>;

const SignInForm = () => {
  const { loading } = useGlobalStore();
  const router = useRouter();
  const { userLogin } = useAuthStore();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    mode: "onChange", // enables real-time validation
  });

  const onSubmit = async (data: SignInFormData) => {
    try {
      const result = await userLogin(data.email, data.password);
      if (result.success) {
        toast.success("LoggedIn Successfully");
        // window.location.href = callbackUrl || "/";
        router.replace(callbackUrl || "/"); // ✅ Replaces history entry, so Back won't go to login page
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="flex items-center justify-center px-4 py-8 bg-gray-100 dark:bg-gray-950">
      {loading ? (
        <div className="flex w-full h-[80vh] justify-center items-center">
          <SyncLoader color="#36d7b7" />
        </div>
      ) : (
        <div className="w-full max-w-md bg-white dark:bg-gray-900 p-6 sm:p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">
            Sign In
          </h2>

          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            {/* Email Field */}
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
                placeholder="you@example.com"
                className={`w-full border ${
                  errors.email ? "border-red-500" : "border-gray-300"
                } dark:border-gray-700 rounded-lg px-4 py-2 focus:outline-none`}
                {...register("email")}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <Label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Password
              </Label>
              <Input
                type="password"
                id="password"
                placeholder="********"
                className={`w-full border ${
                  errors.password ? "border-red-500" : "border-gray-300"
                } dark:border-gray-700 rounded-lg px-4 py-2 focus:outline-none`}
                {...register("password")}
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
              <div className="text-left mt-1">
                <Link
                  className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                  href="/forgot-password"
                >
                  Forgot Password
                </Link>
              </div>
            </div>

            <Button
              type="submit"
              disabled={!isValid}
              className={`w-full py-3 px-6 rounded-lg focus:outline-none ${
                isValid
                  ? "bg-blue-500 dark:bg-blue-600 text-white hover:bg-blue-600 dark:hover:bg-blue-700"
                  : "bg-gray-300 text-gray-600 cursor-not-allowed"
              }`}
            >
              Sign In
            </Button>
          </form>

          <p className="text-center text-sm mt-4 text-gray-700 dark:text-gray-300">
            Don&apos;t have an account?{" "}
            <Link
              className="underline text-blue-600 dark:text-blue-400"
              href="/sign-up"
            >
              Sign Up
            </Link>
          </p>
        </div>
      )}
    </div>
  );
};

export default SignInForm;
