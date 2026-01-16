"use client";

import { cartStore } from "@/app/store/cartStore";
import { useAuthStore } from "@/app/store/useAuthStore";
import useGlobalStore from "@/app/store/useGlobalStore";
import { useProductStore } from "@/app/store/useProductStore";
import Featuredcover from "@/components/pages/featured-cover/Featuredcover";
import { showToast } from "@/lib/showToast";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect } from "react";

function Page() {
  const params = useSearchParams();
  const model = params.get("model");
  const { user } = useAuthStore();
  const { getCartsByUserId } = cartStore();
  const { getAllProducts } = useProductStore();

  // useEffect(() => {
  //   getAllProducts(model); --------------------------------------------------------> THIS WAS THE WORKING ONE
  //   getCartsByUserId(user._id);
  // }, [getAllProducts, model, getCartsByUserId, user._id]);

  useEffect(() => {
    getAllProducts(model);

    if (user?._id) {
      getCartsByUserId(user._id);
    }
  }, [getAllProducts, model, getCartsByUserId, user?._id]);

  return (
    <div>
      <Featuredcover></Featuredcover>
    </div>
  );
}

export default Page;
