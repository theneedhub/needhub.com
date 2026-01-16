"use client";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import React, { useEffect, useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import useCartStore from "@/store/cartStore";
import useWishlistStore from "@/store/wishlistStore";
import { showToast } from "@/lib/showToast";
// import { Product } from "@/types";
import { useProductQuickViewStore } from "@/store/productQuickViewStore";
import Loader from "../others/Loader";
import { wishlistStore } from "@/app/store/wishlist.store";
import { cartStore } from "@/app/store/cartStore";
import { useAuthStore } from "@/app/store/useAuthStore";
import { useRouter } from "next/navigation";

const ProductOptions = ({
  product,
  type, // New prop for controlling behavior/appearance
}: {
  product: any;
  type: string; // Define `type` as a string, passed from the parent component
}) => {
  const [isMounted, setIsMounted] = useState(false);
  const { openModal } = useProductQuickViewStore();
  const router = useRouter();
  const { images, productName } = product;
  const { addToWishlistById } = wishlistStore();
  const { addToCartByUserId, getCartsByUserId } = cartStore();
  const { user } = useAuthStore();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <Loader />;
  }

  const handleAddToCart = async () => {
    if (!user || !user._id) {
      sessionStorage.setItem(
        "intendedAddToCart",
        JSON.stringify({
          productId: product._id,
          quantity: product.quantity,
        })
      );
      router.push("/sign-in");
      return;
    }

    // Apply condition based on `type` prop
    const quantityToAdd = type === "quickView" ? 1 : product.quantity;

    const response = await addToCartByUserId(
      product._id,
      quantityToAdd,
      user._id
    );
    if (response.success) {
      showToast(
        "Item Added To The Cart",
        product?.images[0] as string,
        product?.productName
      );
      getCartsByUserId(user._id);
    } else {
      showToast(
        "Item Already in The Cart",
        product?.images[0] as string,
        product?.productName
      );
    }
    // addToCart(product);
  };

  const handleAddToWishList = async () => {
    if (!user || !user._id) {
      console.warn("User not found, cannot add to wishlist.");
      sessionStorage.setItem(
        "intendedAddToWishlist",
        JSON.stringify({
          productId: product._id,
        })
      );
      router.push("/sign-in");
      return;
    }

    const response = await addToWishlistById(product._id, user._id);
    if (response.success) {
      showToast("Item Added To Wishlist", images[0], productName);
    } else {
      showToast(`${response.message}`, images[0], productName);
    }
  };

  const handleProductQuickView = () => {
    openModal(product);
  };

  return (
    <div
      className="flex items-center flex-col gap-2"
      onClick={(e) => e.preventDefault()}
    >
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger>
            <div
              onClick={handleAddToWishList}
              className="p-2 rounded-lg mr-1 bg-slate-900 text-white"
            >
              <Heart />
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>Add To Wishlist</p>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger>
            <div
              onClick={handleProductQuickView}
              className="p-2 rounded-lg mr-1 bg-slate-900 text-white"
            >
              <Eye />
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>Quick View</p>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger>
            <div
              onClick={handleAddToCart}
              className="p-2 rounded-lg mr-1 bg-slate-900 text-white"
            >
              <ShoppingBag />
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>Add To Cart</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
};

export default ProductOptions;
