"use client";
import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { ShoppingBag } from "lucide-react";

import useCartStore from "@/store/cartStore";
import { showToast } from "@/lib/showToast";
import { cartStore } from "@/app/store/cartStore";
import { useAuthStore } from "@/app/store/useAuthStore";
import { useRouter, useSearchParams } from "next/navigation";
import { wishlistStore } from "@/app/store/wishlist.store";
import { toast } from "sonner";
import useWishlistStore from "@/store/wishlistStore";
import { useProductStore } from "@/app/store/useProductStore";

// import { CartItem } from "@/types";

const AddToCartBtn = ({ product, disableButtons }: any) => {
  const { addToCart } = useCartStore();
  const { addToCartByUserId, getCartsByUserId } = cartStore();
  const { user } = useAuthStore();
  const router = useRouter();
  const { deleteWishlistById, getWishlistByUserId } = wishlistStore();
  const searchParams = useSearchParams();
  const { croppedImage, isCapturing, setIsCapturing, setCroppedImage } =
    useProductStore();

  // ✅ Get brandName and productId from URL
  const company = searchParams.get("brandName") || "";
  const model = searchParams.get("modelName") || "";
  const coverType = searchParams.get("coverType") || "";
  const selectedQuantity = product.selectedQuantity;
  const isCustomized =
    coverType.toLowerCase().includes("customized") ||
    coverType.toLowerCase().includes("customize");
  const handleAddToCart = async () => {
    setIsCapturing(true);
    if (!user || !user._id) {
      sessionStorage.setItem(
        "intendedAddToCart",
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
      setIsCapturing(false);
      return;
    }

    const response = await addToCartByUserId(
      product._id,
      selectedQuantity,
      user._id,
      company,
      model,
      coverType,
      croppedImage
    );

    setCroppedImage("");

    if (response.success) {
      showToast(
        "Item Added To The Cart",
        croppedImage ? croppedImage : product?.images?.[0],
        // (product?.croppedImage as string) || (product?.images?.[0] as string),
        product?.productName
      );

      // Redirect if coverType includes "customized" or "customize"
      if (isCustomized) {
        router.push("/cart");
        return;
      }

      if (product.type === "wishlist") {
        await deleteWishlistById(product._id);
        await getWishlistByUserId(user._id);
        await getCartsByUserId(user._id);
      } else {
        await getCartsByUserId(user._id);
      }
      setIsCapturing(false);
    } else {
      showToast(
        "Item Already in The Cart",
        product?.images[0] as string,
        product?.productName
      );
    }
    setIsCapturing(false);
  };

  return (
    <Button
      onClick={handleAddToCart}
      className="w-full p-8 rounded-full text-xl hover:ring-2 ring-slate-500 flex items-center gap-4"
      disabled={product?.quantity <= 0 || disableButtons}
    >
      <ShoppingBag />
      {/* {product.type === "wishlist" ? "Move To Cart" : ""} */}
      Add To Cart
    </Button>
  );
};

export default AddToCartBtn;
