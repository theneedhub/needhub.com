"use client";
import React from "react";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
// import { CartItem } from '@/types'
import useCartStore from "@/store/cartStore";
import { useRouter, useSearchParams } from "next/navigation";
import useCheckoutStore from "@/app/store/useCheckoutStore";
import { cartStore } from "@/app/store/cartStore";  
import { useAuthStore } from "@/app/store/useAuthStore";
import { useProductStore } from "@/app/store/useProductStore";

const BuyNowBtn = ({ product, disableButtons }: any) => {
  const { addToCartByUserId } = cartStore();
  const router = useRouter();
  const { user } = useAuthStore();
  const { croppedImage, isCapturing, setIsCapturing } = useProductStore();
  const selectedQuantity = product.selectedQuantity;

  const searchParams = useSearchParams();

  // ✅ Get brandName and productId from URL
  const company = searchParams.get("brandName") || "";
  const model = searchParams.get("modelName") || "";
  const coverType = searchParams.get("coverType") || "";

  const handleBuyNow = async () => {
     if (!user || !user._id) {
      sessionStorage.setItem(
        "intendedAddToBuy",
        JSON.stringify({
          productId: product._id,
          quantity: selectedQuantity,
          company: company,
          model: model,
          coverType: coverType,
        })
      );

      const currentPath = window.location.pathname + window.location.search;
      const callbackUrl = encodeURIComponent(currentPath);
      router.push(`/sign-in?callbackUrl=${callbackUrl}`);
      return;
    }
    await addToCartByUserId(
      product._id,
      selectedQuantity,
      user._id,
      company,
      model,
      coverType,
      croppedImage
    );
    useCheckoutStore.getState().setItems([
      {
        productId: product._id,
        price: product.price,
        quantity: selectedQuantity,
        weight: product.weight,
        productQuantity: product.quantity,
        company: company,
        model: model,
        gst: product.gst,
        coverType: coverType,
        croppedImage: croppedImage,
      },
    ]);
    router.push(
      `/checkout?brandName=${encodeURIComponent(
        company
      )}&modelName=${encodeURIComponent(model)}&coverType=${encodeURIComponent(
        coverType
      )}`
    );
  };

  return (
    <Button
      onClick={handleBuyNow}
      className="bg-gradient-to-r from-blue-500 to-blue-800 hover:bg-blue-500 hover:ring-2  duration-300 text-white text-xl p-8 rounded-full w-full flex items-center gap-4"
      disabled={product?.quantity <= 0 || disableButtons}
    >
      <ArrowRight size={30} className="animate-pulse" /> Buy Now
    </Button>
  );
};

export default BuyNowBtn;
