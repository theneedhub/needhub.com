"use client";
import React from "react";
import { Button } from "../ui/button";
// import { Product,} from "@/types";
import useWishlistStore from "@/store/wishlistStore";
import { showToast } from "@/lib/showToast";
import { wishlistStore } from "@/app/store/wishlist.store";
import { useAuthStore } from "@/app/store/useAuthStore";
import { useRouter } from "next/navigation";
import useGlobalStore from "@/app/store/useGlobalStore";
import {
  CircleLoader,
  PulseLoader,
  RingLoader,
  RiseLoader,
} from "react-spinners";

const AddToWishlistBtn = ({ product }: any) => {
  // const { addToWishlist, isInWishlist } = useWishlistStore();
  const { addToWishlistById } = wishlistStore();
  const { user } = useAuthStore();
  const router = useRouter();
  const { loading } = useGlobalStore();

  // const productId = product.id || product._id;

  // const handleAddToWishList = () => {
  //   if (isInWishlist(productId)) {
  //     showToast(
  //       "Item Already Exist In Wishlist",
  //       product.images[0] as string,
  //       product.name
  //     );
  //   } else {
  //     addToWishlist(product);
  //     showToast(
  //       "Item Added To The Wishlist",
  //       product.images[0] as string,
  //       product.name
  //     );
  //   }
  // };

  const handleAddToWishList = async () => {
    if (!user || !user?._id) {
      console.warn("User not found, cannot add to wishlist.");
      sessionStorage.setItem(
        "intendedAddToWishlist",
        JSON.stringify({
          productId: product?._id,
        })
      );
      router.push("/sign-in");
      return;
    }

    const response = await addToWishlistById(product._id, user._id);
    if (response.success) {
      showToast(
        "Item Added To Wishlist",
        product?.images[0],
        product?.productName
      );
    } else {
      showToast(
        `${response.message}`,
        product?.images[0],
        product?.productName
      );
    }
  };

  return (
    <Button
      onClick={handleAddToWishList}
      variant={"outline"}
      className="w-full p-8 text-xl rounded-full"
    >
      {loading ? (
        <div>
          <PulseLoader color="#36d7b7" />
        </div>
      ) : (
        "Add To Wishlisht"
      )}
    </Button>
  );
};

export default AddToWishlistBtn;
