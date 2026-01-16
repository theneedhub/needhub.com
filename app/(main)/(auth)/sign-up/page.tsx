"use client";

import useGlobalStore from "@/app/store/useGlobalStore";
import SignUpForm from "@/components/forms/SignUpForm";
import { SyncLoader } from "react-spinners";

const SignupPage = () => {
  const { loading } = useGlobalStore();
  return (
    <>
      {loading ? (
        <div className="flex h-screen w-full justify-center items-center">
          <SyncLoader color="#36d7b7" />
        </div>
      ) : (
        <SignUpForm />
      )}
    </>
  );
};

export default SignupPage;
