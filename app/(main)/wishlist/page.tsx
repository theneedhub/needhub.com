"use client";
import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

import AddToCartBtn from "@/components/buttons/AddToCartBtn";
import useWishlistStore from "@/store/wishlistStore";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/formatPrice";
import { wishlistStore } from "@/app/store/wishlist.store";
import useGlobalStore from "@/app/store/useGlobalStore";
import { SyncLoader } from "react-spinners";

const WishlistPage = () => {
  const [isMounted, setIsMounted] = useState(false);

  const { wishlistItems, removeFromWishlist } = useWishlistStore();

  const { allWishlist, getWishlistByUserId, deleteWishlistById } =
    wishlistStore();
  const { loading } = useGlobalStore();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const userString = localStorage.getItem("user");
    if (userString) {
      const userData = JSON.parse(userString);
      setUser(userData);
      getWishlistByUserId(userData.state.user._id);
    }
  }, [getWishlistByUserId]);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <>
      {loading ? (
        <div className="flex justify-center items-center bg-gray-100 dark:bg-gray-800 min-h-screen">
          <SyncLoader color="#36d7b7" />
        </div>
      ) : (
        <div className="px-4 py-8 lg:px-16 lg:py-12 bg-gray-100 dark:bg-gray-800 w-full">
          <div className="max-w-screen-xl mx-auto">
            <div className="mb-4">
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 dark:text-white">
                Wishlist
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Your Saved Items Here
              </p>
            </div>
            {/* HERE */}
            {allWishlist?.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allWishlist
                  .filter((product: any) => product?.productId !== null)
                  .map((product: any) => (
                    <div
                      key={product._id}
                      className="bg-white dark:bg-gray-900 rounded-xl shadow-lg overflow-hidden flex flex-col"
                    >
                      {/* Image */}
                      <div className="relative w-full h-56 bg-gray-900 flex items-center justify-center">
                        <Image
                          src={product?.productId?.images?.[0]}
                          alt="Product"
                          fill
                          className="object-contain p-4"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-1 p-4 flex flex-col justify-between gap-3">
                        <Link
                          href={`/shop/${product.productId._id}`}
                          className="text-lg font-semibold text-gray-800 dark:text-white hover:underline"
                        >
                          {product?.productId?.productName?.slice(0, 50)}
                        </Link>

                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                          {product?.productId?.description?.slice(0, 80)}...
                        </p>

                        {/* Price + Remove */}
                        <div className="flex items-center justify-between mt-2">
                          <p className="text-green-600 font-semibold text-base">
                            ₹{product?.productId?.price}
                          </p>
                          <button
                            className="text-red-500 hover:text-red-600 transition-colors"
                            onClick={async () => {
                              const res = await deleteWishlistById(
                                product.productId._id
                              );
                              if (res.success) {
                                getWishlistByUserId(user.state.user._id);
                              } else {
                                console.error(
                                  "Failed to delete item from wishlist"
                                );
                              }
                            }}
                          >
                            <X size={20} />
                          </button>
                        </div>

                        {/* Add to cart button */}
                        <div className="mt-3">
                          <AddToCartBtn
                            product={{
                              ...product.productId,
                              quantity: 1,
                              selectedColor: "",
                              type: "wishlist",
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="text-center text-gray-500 dark:text-gray-300 mt-8">
                No items in your wishlist yet.
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default WishlistPage;

// {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {allWishlist
//                 ?.filter((product: any) => product?.productId !== null)
//                 .map((product: any) => (
//                   <div
//                     key={product._id}
//                     className="bg-white dark:bg-gray-900 rounded-xl shadow-lg overflow-hidden flex flex-col"
//                   >
//                     <div className="relative w-full h-56 bg-gray-900 flex items-center justify-center">
//                       <Image
//                         src={product?.productId?.images?.[0]}
//                         alt="Product"
//                         fill
//                         className="object-contain p-4"
//                       />
//                     </div>

//                     {/* Content */}
//                     <div className="flex-1 p-4 flex flex-col justify-between gap-3">
//                       <Link
//                         href={`/shop/${product.productId._id}`}
//                         className="text-lg font-semibold text-gray-800 dark:text-white hover:underline"
//                       >
//                         {product?.productId?.productName?.slice(0, 50)}
//                       </Link>

//                       <p className="text-gray-600 dark:text-gray-300 text-sm">
//                         {product?.productId?.description?.slice(0, 80)}...
//                       </p>

//                       {/* Price + Remove */}
//                       <div className="flex items-center justify-between mt-2">
//                         <p className="text-green-600 font-semibold text-base">
//                           ₹{product?.productId?.price}
//                         </p>
//                         <button
//                           className="text-red-500 hover:text-red-600 transition-colors"
//                           onClick={async () => {
//                             const res = await deleteWishlistById(
//                               product.productId._id
//                             );
//                             if (res.success) {
//                               getWishlistByUserId(user.state.user._id);
//                             } else {
//                               console.error(
//                                 "Failed to delete item from wishlist"
//                               );
//                             }
//                           }}
//                         >
//                           <X size={20} />
//                         </button>
//                       </div>

//                       {/* Add to cart button */}
//                       <div className="mt-3">
//                         <AddToCartBtn
//                           product={{
//                             ...product.productId,
//                             quantity: 1,
//                             selectedColor: "",
//                             type: "wishlist",
//                           }}
//                         />
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//             </div> */}
