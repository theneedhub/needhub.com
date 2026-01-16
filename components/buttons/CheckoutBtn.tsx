import React from "react";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import useCheckoutStore from "@/app/store/useCheckoutStore";

const CheckoutBtn = ({ cartList }: any) => {
  const router = useRouter();

  const handleCartCheckout = () => {
    const cartItems = cartList.map((item: any) => ({
      productId: item?.productId._id,
      price: item?.productId?.price,
      quantity: item.quantity,
      weight: item?.productId?.weight,
      productQuantity: item?.productId?.quantity,
      company: item?.company,
      model: item?.model,
      gst: item?.productId?.gst,
    }));

    useCheckoutStore.getState().setItems(cartItems);
    router.push("/checkout");
  };

  return (
    <button
      onClick={handleCartCheckout}
      className="w-full flex items-center justify-center gap-3 my-2 text-xl bg-blue-500 dark:bg-blue-600 text-white py-3 px-8 rounded-full hover:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none"
    >
      {" "}
      <ArrowRight /> Checkout Now
    </button>
  );
};

export default CheckoutBtn;
