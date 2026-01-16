import { create } from "zustand";
import { devtools } from "zustand/middleware";
import useGlobalStore from "./useGlobalStore";
import { razorpayApi } from "../services/razorpayService";

const { openLoader, closeLoader } = useGlobalStore.getState();

export const useRazorpayStore = create<any>()(
  devtools((set) => ({
    razorpay: async (
      amount: string,
      name: string,
      email: string,
      phone: string,
      onSuccess?: () => void,
      onError?: () => void
    ) => {
      openLoader("Loading");
      try {
        const response = await razorpayApi(amount);
        const data = await response.json();

        if (!data.id) throw new Error("Order creation failed!");

        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
          amount: data.amount,
          currency: data.currency,
          name: "The Need Hub",
          description: "Purchase Order",
          order_id: data.id,
          handler: function (response: any) {
            // alert("Payment Successful!");
            onSuccess?.(); // call onSuccess callback
          },
          prefill: {
            name: name,
            email: email,
            contact: phone,
          },
          theme: {
            color: "#3b82f6", // blue-500
          },
        };
        const razorpay = new (window as any).Razorpay(options);
        razorpay.open();
      } catch (error) {
        console.error(error);
        // alert("Payment failed. Please try again.");
        onError?.(); // call onError callback
      } finally {
        closeLoader();
      }
    },
  }))
);
