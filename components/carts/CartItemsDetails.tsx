"use client";
import { Minus, Plus, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import Image from "next/image";
// import useCartStore from "@/store/cartStore";
import Link from "next/link";
import { formatPrice } from "@/lib/formatPrice";
import { cartStore } from "@/app/store/cartStore";
import useGlobalStore from "@/app/store/useGlobalStore";
import { SyncLoader } from "react-spinners";
import { useAuthStore } from "@/app/store/useAuthStore";

const CartItemsDetails = ({ cartList }: any) => {
  const [isMounted, setIsMounted] = useState(false);
  const { user } = useAuthStore();
  const [localCart, setLocalCart] = useState(cartList || []);
  // const [user, setUser] = useState<any>(null);

  // useEffect(() => {
  //   try {
  //     const userString = localStorage.getItem("user");
  //     if (userString) {
  //       setUser(JSON.parse(userString));
  //     }
  //   } catch (error) {
  //     console.error("Failed to parse user JSON", error);
  //   }
  // }, []);

  const { updateCartQuantityById, getCartsByUserId, deleteCartById } =
    cartStore();
  const { loading } = useGlobalStore();

  // const { cartItems, removeFromCart, updateQuantity, clearCart } =
  //   useCartStore();

  useEffect(() => {
    setIsMounted(true);
  }, [cartList]);

  // useEffect(() => {
  //   getCartsByUserId(user._id);s
  // }, [updateCartQuantityById]);

  if (!isMounted) {
    return null;
  }

  if (cartList?.length === 0) {
    return (
      <div className="text-xl text-center p-2">
        Sorry, No Item Found In The Cart
      </div>
    );
  }

  return (
    <>
      {loading ? (
        <div className="space-x-2 lg:col-span-2 flex justify-center items-center">
          <SyncLoader color="#36d7b7" />
        </div>
      ) : (
        <div className="space-x-2 lg:col-span-2">
          {cartList?.length > 0 ? (
            cartList.map((item: any) => (
              <div
                key={item?._id}
                className="flex flex-wrap items-center justify-between gap-1 md:gap-2 border-b border-gray-300 dark:border-gray-500 py-4 !m-0"
              >
                <div className="flex items-center space-x-4">
                  <Image
                    src={
                      item?.croppedImage
                        ? item?.croppedImage
                        : item?.productId?.images[0]
                    }
                    alt="Product"
                    height={64}
                    width={64}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <Link
                    href={`/shop/${item._id}`}
                    className="text-xl font-semibold text-gray-900 dark:text-white hover:opacity-60 overflow-hidden"
                  >
                    <div className="w-32 md:w-40 lg:w-48 truncate">
                      {item?.productId?.productName}
                    </div>
                  </Link>
                </div>
                <p className="border rounded-md border-green-400 py-1 px-2 text-xl text-green-500">
                  {`₹ ${item?.productId?.price}`}
                </p>

                <div className="flex items-center gap-2">
                  <Button
                    disabled={item?.quantity === 1}
                    onClick={async () => {
                      if (!user) return console.warn("No user found");

                      const res = await updateCartQuantityById(
                        item._id,
                        item.quantity - 1
                      );
                      if (res.success) {
                        getCartsByUserId(user._id);
                      }
                    }}
                    size={"sm"}
                    variant={"outline"}
                  >
                    <Minus />
                  </Button>
                  <p>{item.quantity}</p>
                  <Button
                    onClick={async () => {
                      if (!user) return console.warn("No user found");

                      const res = await updateCartQuantityById(
                        item._id,
                        item.quantity + 1
                      );
                      if (res.success) {
                        getCartsByUserId(user._id);
                      }
                    }}
                    size={"sm"}
                    variant={"outline"}
                  >
                    <Plus />
                  </Button>
                </div>

                <div>
                  <Button
                    onClick={async () => {
                      if (!user) return console.warn("No user found");

                      const res = await deleteCartById(item._id);
                      if (res.success) {
                        const updatedCart = await getCartsByUserId(user._id);
                        setLocalCart(updatedCart); // set the updated cart list
                      } else {
                        console.error("Delete failed");
                      }
                    }}
                    variant={"destructive"}
                  >
                    <X />
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-6 text-lg text-muted-foreground">
              No items in your cart yet.
            </div>
          )}

          {/* {cartList?.length >= 1 && (
      <Button variant={"outline"} className="my-2" onClick={clearCart}>
        Clear Cart
      </Button>
    )} */}
        </div>
      )}
    </>
  );
};

export default CartItemsDetails;

// {
//   cartList?.map((item: any) => (
//     <div
//       key={item?._id}
//       className="flex flex-wrap items-center justify-between gap-1 md:gap-2 border-b border-gray-300 dark:border-gray-500 py-4 !m-0"
//     >
//       <div className="flex items-center space-x-4">
//         <Image
//           src={item?.productId?.images && item?.productId?.images[0]}
//           alt="Product"
//           height={64}
//           width={64}
//           className="w-16 h-16 rounded-lg object-cover"
//         />
//         <Link
//           href={`/shop/${item._id}`}
//           className="text-xl font-semibold text-gray-900 dark:text-white hover:opacity-60 overflow-hidden"
//         >
//           {item?.productId?.productName?.slice(0, 13)}...
//         </Link>
//       </div>
//       <p className="border rounded-md border-green-400 py-1 px-2  text-xl text-green-500">
//         {/* ₹{formatPrice(item?.price)} */}
//         {`₹ ${item?.productId?.price}`}
//       </p>

//       <div className="flex items-center gap-2">
//         <Button
//           disabled={item?.quantity === 1}
//           // onClick={async () => {
//           //   const res = await updateCartQuantityById(
//           //     item._id,
//           //     item.quantity - 1
//           //   );
//           //   if (res.success) {
//           //     getCartsByUserId(user._id); // optionally refetch cart
//           //   } else {
//           //     console.error("Failed to decrease quantity");
//           //   }
//           // }}
//           onClick={async () => {
//             if (!user) return console.warn("No user found");

//             const res = await updateCartQuantityById(
//               item._id,
//               item.quantity - 1
//             );
//             if (res.success) {
//               getCartsByUserId(user._id);
//             }
//           }}
//           size={"sm"}
//           variant={"outline"}
//         >
//           <Minus />
//         </Button>
//         <p>{item.quantity}</p>
//         <Button
//           // onClick={async () => {
//           //   const res = await updateCartQuantityById(
//           //     item._id,
//           //     item.quantity + 1
//           //   );
//           //   if (res?.success) {
//           //     getCartsByUserId(user._id);
//           //   } else {
//           //     console.error("Failed to increase quantity");
//           //   }
//           // }}

//           onClick={async () => {
//             if (!user) return console.warn("No user found");

//             const res = await updateCartQuantityById(
//               item._id,
//               item.quantity + 1
//             );
//             if (res.success) {
//               getCartsByUserId(user._id);
//             }
//           }}
//           size={"sm"}
//           variant={"outline"}
//         >
//           <Plus />
//         </Button>
//       </div>

//       <div>
//         <Button
//           onClick={async () => {
//             const res = await deleteCartById(item._id);
//             if (res.success) {
//               getCartsByUserId(user._id);
//             } else {
//               console.error("Delete failed");
//             }
//           }}
//           variant={"destructive"}
//         >
//           <X />
//         </Button>
//       </div>
//     </div>
//   ));
// }

// {cartList?.length > 0 ? (
//   cartList.map((item: any) => (
//     <div
//       key={item?._id}
//       className="flex flex-wrap items-center justify-between gap-1 md:gap-2 border-b border-gray-300 dark:border-gray-500 py-4 !m-0"
//     >
//       <div className="flex items-center space-x-4">
//         <Image
//           src={item?.productId?.images && item?.productId?.images[0]}
//           alt="Product"
//           height={64}
//           width={64}
//           className="w-16 h-16 rounded-lg object-cover"
//         />
//         <Link
//           href={`/shop/${item._id}`}
//           className="text-xl font-semibold text-gray-900 dark:text-white hover:opacity-60 overflow-hidden"
//         >
//           {item?.productId?.productName?.slice(0, 13)}...
//         </Link>
//       </div>
//       <p className="border rounded-md border-green-400 py-1 px-2  text-xl text-green-500">
//         {/* ₹{formatPrice(item?.price)} */}
//         {`₹ ${item?.productId?.price}`}
//       </p>

//       <div className="flex items-center gap-2">
//         <Button
//           disabled={item?.quantity === 1}
//           // onClick={async () => {
//           //   const res = await updateCartQuantityById(
//           //     item._id,
//           //     item.quantity - 1
//           //   );
//           //   if (res.success) {
//           //     getCartsByUserId(user._id); // optionally refetch cart
//           //   } else {
//           //     console.error("Failed to decrease quantity");
//           //   }
//           // }}
//           onClick={async () => {
//             if (!user) return console.warn("No user found");

//             const res = await updateCartQuantityById(
//               item._id,
//               item.quantity - 1
//             );
//             if (res.success) {
//               getCartsByUserId(user._id);
//             }
//           }}
//           size={"sm"}
//           variant={"outline"}
//         >
//           <Minus />
//         </Button>
//         <p>{item.quantity}</p>
//         <Button
//           // onClick={async () => {
//           //   const res = await updateCartQuantityById(
//           //     item._id,
//           //     item.quantity + 1
//           //   );
//           //   if (res?.success) {
//           //     getCartsByUserId(user._id);
//           //   } else {
//           //     console.error("Failed to increase quantity");
//           //   }
//           // }}

//           onClick={async () => {
//             if (!user) return console.warn("No user found");

//             const res = await updateCartQuantityById(
//               item._id,
//               item.quantity + 1
//             );
//             if (res.success) {
//               getCartsByUserId(user._id);
//             }
//           }}
//           size={"sm"}
//           variant={"outline"}
//         >
//           <Plus />
//         </Button>
//       </div>

//       <div>
//         <Button
//           onClick={async () => {
//             const res = await deleteCartById(item._id);
//             if (res.success) {
//               getCartsByUserId(user._id);
//             } else {
//               console.error("Delete failed");
//             }
//           }}
//           variant={"destructive"}
//         >
//           <X />
//         </Button>
//       </div>
//     </div>
//   ))
// ) : (
//   <div className="text-center py-6 text-lg text-muted-foreground">
//     No items in your cart yet.
//   </div>
// )}
