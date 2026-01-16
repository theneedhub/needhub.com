"use client";

import HomePageOne from "@/components/pages/home-pages/HomePageOne";
import { useEffect } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { cartStore } from "../store/cartStore";
import { showToast } from "@/lib/showToast";
import { useRouter } from "next/navigation";
import { wishlistStore } from "../store/wishlist.store";
import { toast } from "sonner";

// import HomePageTwo from "@/components/pages/home-pages/HomePageTwo";

export default function Home() {
  const { user } = useAuthStore();
  const { addToCartByUserId, getCartsByUserId } = cartStore();
  const router = useRouter();
  const { addToWishlistById } = wishlistStore();

  // useEffect(() => {
  //   const storedCart = sessionStorage.getItem("intendedAddToCart");

  //   if (storedCart && user?._id) {
  //     const { productId, quantity } = JSON.parse(storedCart);

  //     // Call your add-to-cart logic
  //     const response = addToCartByUserId(productId, quantity, user._id);
  //     if (response.success) {
  //       showToast("Item Added To The Cart", "", "Product added after login");
  //       router.push("/cart");
  //     }

  //     sessionStorage.removeItem("intendedAddToCart");
  //   }
  // }, [user]);

  useEffect(() => {
    const handleCartAfterLogin = async () => {
      const storedCart = sessionStorage.getItem("intendedAddToCart");

      if (storedCart && user?._id) {
        const { productId, quantity } = JSON.parse(storedCart);

        const response = await addToCartByUserId(productId, quantity, user._id);

        if (response?.success) {
          // showToast("Item Added To The Cart", "", "Product added after login");
          toast.success("Item Added to the cart!");
          router.push("/cart");
        } else {
          toast.error("Item Already in the cart!");
          router.push("/cart");
        }

        sessionStorage.removeItem("intendedAddToCart");
      }
    };

    handleCartAfterLogin();
  }, [user, addToCartByUserId, router]);

  useEffect(() => {
    const handleWishlistAfterLogin = async () => {
      const storedWishlist = sessionStorage.getItem("intendedAddToWishlist");

      if (storedWishlist && user._id) {
        const { productId } = JSON.parse(storedWishlist);

        const response = await addToWishlistById(productId, user._id);

        if (response.success) {
          // showToast(
          //   "Item Added To The wishlist",
          //   "",
          //   "Product added after login"
          // );
          toast.success("Item added to the wishlist");
          router.push("/wishlist");
        } else {
          toast.error("Item already in the wishlist");
          router.push("/wishlist");
        }

        sessionStorage.removeItem("intendedAddToWishlist");
      }
    };

    handleWishlistAfterLogin();
  }, [user, addToWishlistById, router]);

  useEffect(() => {
    if (user._id) {
      getCartsByUserId(user._id);
    }
  }, [user._id, getCartsByUserId]);

  return (
    <main>
      <HomePageOne />
      {/* <HomePageTwo /> */}
    </main>
  );
}
