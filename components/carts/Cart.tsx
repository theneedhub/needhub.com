"use client";
import { ShoppingBag, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Badge } from "../ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Separator } from "../ui/separator";
import Image from "next/image";
import ViewCart from "../buttons/ViewCart";
import CheckoutBtn from "../buttons/CheckoutBtn";
import { Button } from "../ui/button";
import useCartStore from "@/store/cartStore";
import { showToast } from "@/lib/showToast";
// import { CartItem } from "@/types";
import { formatPrice } from "@/lib/formatPrice";
import { cartStore } from "@/app/store/cartStore";
import { useAuthStore } from "@/app/store/useAuthStore";
import useGlobalStore from "@/app/store/useGlobalStore";
import { SyncLoader } from "react-spinners";

const Cart = () => {
  const { cartItems, getTotalItems, removeFromCart, getTotalPrice } =
    useCartStore();
  const { user } = useAuthStore();
  const { allCarts, getCartsByUserId, deleteCartById } = cartStore();
  const [showSheet, setShowSheet] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { loading } = useGlobalStore();

  const handleRovomeItemFromCart = (item: any) => {
    removeFromCart(item.id);
  };

  useEffect(() => {
    if (!user || !user._id) return;
    getCartsByUserId(user._id);
  }, [user, getCartsByUserId]);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="relative p-2 hover:bg-gray-200 dark:hover:bg-gray-800 duration-200 rounded-md">
        <ShoppingBag size={25} />
        <Badge className="absolute -top-2 -right-3" variant="destructive">
          0
        </Badge>
      </div>
    );
  }

  return (
    <div className="max-w-screen-xl mx-auto">
      <Sheet open={showSheet} onOpenChange={() => setShowSheet(!showSheet)}>
        <SheetTrigger>
          <div className="relative p-2 hover:bg-gray-200 dark:hover:bg-gray-800 duration-200 rounded-md mt-2">
            <ShoppingBag size={25} />
            <Badge className="absolute -top-0 -right-2" variant="destructive">
              {allCarts.length}
            </Badge>
          </div>
        </SheetTrigger>
        <SheetContent className="w-[90%] overflow-y-auto md:overflow-y-hidden">
          {loading ? (
            <div className="flex justify-center items-end">
              <SyncLoader color="#36d7b7" />
            </div>
          ) : (
            <SheetHeader>
              <SheetTitle>Shopping Cart</SheetTitle>
              <Separator />
              <SheetDescription className="flex items-start justify-between gap-4 flex-col h-[90vh]">
                <div className="overflow-y-auto w-full">
                  {/* cart items here */}
                  {/* {allCarts.map((item: any) => (
                    <div
                      key={item._id}
                      className="flex items-center justify-start gap-2 p-2
                      mt-2 border-b-2 border-t-gray-500"
                    >
                      <Image
                        className="rounded-full object-contain"
                        src={
                          item?.productId?.images && item?.productId?.images[0]
                        }
                        alt="product image"
                        width={70}
                        height={70}
                      />
                      <div className="space-y-2">
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
                          <h2>{item?.productId?.productName}...</h2>
                        </div>

                        <div className="flex items-center justify-between w-full">
                          <p className="text-lg border border-green-500 px-2 rounded-md text-green-500">
                            ₹{item?.productId?.price}
                          </p>
                          <p className="text-lg">Qty : {item?.quantity}</p>
                          <Button
                            onClick={async () => {
                              const res = await deleteCartById(item._id);
                              if (res.success) {
                                showToast(
                                  "Item Removed from Cart",
                                  item?.productId?.images[0] as string,
                                  item?.productId?.productName
                                );
                                getCartsByUserId(user._id);
                                location.reload();
                              } else {
                                console.error("Delete failed");
                              }
                            }}
                            variant={"destructive"}
                            size={"sm"}
                            className="rounded-full ml-5"
                          >
                            <X />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))} */}

                  {allCarts.length === 0 ? (
                    <p className="text-center text-gray-500 text-lg mt-4">
                      No items yet
                    </p>
                  ) : (
                    allCarts.map((item: any) => (
                      <div
                        key={item._id}
                        className="flex items-center justify-start gap-2 p-2 mt-2 border-b-2 border-t-gray-500"
                      >
                        {/* <Image
                          className="object-cover w-[70px] h-[70px]"
                          src={
                            item?.productId?.images &&
                            item?.productId?.images[0]
                          }
                          alt="product image"
                          width={70}
                          height={70}
                        /> */}

                        <div className="w-[70px] h-[70px] rounded overflow-hidden shrink-0">
                          <Image
                            className="w-full h-full object-cover"
                            src={
                              item?.croppedImage
                                ? item?.croppedImage
                                : item?.productId?.images[0]
                            }
                            alt="product image"
                            width={70}
                            height={70}
                          />
                        </div>
                        <div className="space-y-2 w-full">
                          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
                            <h2>{item?.productId?.productName}</h2>
                          </div>

                          <div className="flex items-center justify-between w-full">
                            <p className="text-lg border border-green-500 px-2 rounded-md text-green-500">
                              ₹{item?.productId?.price}
                            </p>
                            <p className="text-lg">Qty : {item?.quantity}</p>
                            <Button
                              onClick={async () => {
                                const isLastItem = allCarts.length === 1;

                                const res = await deleteCartById(item._id);
                                if (res.success) {
                                  showToast(
                                    "Item Removed from Cart",
                                    item?.productId?.images[0] as string,
                                    item?.productId?.productName
                                  );

                                  if (isLastItem) {
                                    // If last item was removed, clear cart state manually
                                    cartStore.setState({ allCarts: [] });
                                  } else {
                                    // Otherwise refetch the cart
                                    getCartsByUserId(user._id);
                                  }
                                } else {
                                  console.error("Delete failed");
                                }
                              }}
                              variant={"destructive"}
                              size={"sm"}
                              className="rounded-full ml-5"
                            >
                              <X />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* subtotal and buttons here */}
                <div className="w-full">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl text-center font-semibold">
                      Your Subtotal :
                    </h3>
                    <p className="text-xl text-center font-bold text-green-500">
                      {/* ₹ {formatPrice(getTotalPrice())} */}
                      {allCarts.reduce(
                        (acc: any, item: any) =>
                          acc + item?.productId?.price * item.quantity,
                        0
                      )}
                    </p>
                  </div>

                  <Separator className="!my-2" />
                  <div
                    className={`flex flex-col items-center my-2 ${
                      allCarts.length === 0 && "mb-5"
                    }`}
                    onClick={() => setShowSheet(false)}
                  >
                    <ViewCart />
                    {allCarts.length !== 0 && (
                      <CheckoutBtn cartList={allCarts} />
                    )}
                  </div>
                </div>
              </SheetDescription>
            </SheetHeader>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
};
export default Cart;
