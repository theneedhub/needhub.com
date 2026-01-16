"use client";

import useGlobalStore from "@/app/store/useGlobalStore";
import SignInForm from "@/components/forms/SignInForm";
import { SyncLoader } from "react-spinners";

const SigninPage = () => {
  const { loading } = useGlobalStore();
  return (
    <>
      {loading ? (
        <div className="flex h-screen w-full justify-center items-center">
          <SyncLoader color="#36d7b7" />
        </div>
      ) : (
        <SignInForm />
      )}
    </>
  );
};

export default SigninPage;
