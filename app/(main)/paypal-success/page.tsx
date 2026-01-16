"use client";

import { useEffect, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { useOrderStore } from "@/app/store/useOrderStore";
import useGlobalStore from "@/app/store/useGlobalStore";
import useCheckoutStore from "@/app/store/useCheckoutStore";
import { cartStore } from "@/app/store/cartStore";
import { useAuthStore } from "@/app/store/useAuthStore";
import { useSelectedImageStore } from "@/app/store/selectedImageStore";
import { useProductStore } from "@/app/store/useProductStore";

export default function PaypalSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { placeOrder } = useOrderStore();
  const { deleteCartById, allCarts, getCartsByUserId } = cartStore();
  const { clearSelectedImage } = useSelectedImageStore();
  const { updateProductQuantity } = useProductStore();

  const { user } = useAuthStore();
  const { items } = useCheckoutStore();
  const openLoader = useGlobalStore((s) => s.openLoader);
  const closeLoader = useGlobalStore((s) => s.closeLoader);
  const loading = useGlobalStore((s) => s.loading);
  const hasCapturedRef = useRef(false);
  const hasPlacedOrderRef = useRef(false);

  useEffect(() => {
    const orderId = searchParams.get("token");

    if (!orderId) {
      toast.error("Invalid PayPal response");
      router.replace("/shop");
      return;
    }

    if (hasCapturedRef.current) return;
    hasCapturedRef.current = true;

    capturePayment(orderId);
  }, []);

  const capturePayment = async (orderId: string) => {
    openLoader("Finalizing your order...");
    try { 
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/paypal-capture`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId }),
        }
      );

      const data = await res.json();
      const isPaymentSuccess =
        data.status === "COMPLETED" || data.alreadyCaptured === true;

      if (!isPaymentSuccess) {
        toast.error("Payment failed");
        router.replace("/shop");
        return;
      }

      if (hasPlacedOrderRef.current) return;
      hasPlacedOrderRef.current = true;
      // 2️⃣ Get stored payload
      const payloadRaw = sessionStorage.getItem("checkout_payload");

      if (!payloadRaw) {
        toast.error("Checkout session expired");
        router.replace("/shop");
        return;
      }

      const payload = JSON.parse(payloadRaw);

      // 3️⃣ Place order (same as Razorpay)
      const response = await placeOrder(
        payload.finalAmount,
        payload.totalQuantity,
        "001",
        payload.productIds,
        true,
        "Pending",
        payload.userId,
        payload.items.map((i: any) => i.quantity),
        payload.items.map((i: any) => i.company),
        payload.items.map((i: any) => i.model),
        payload.items.map((i: any) => i.coverType),
        payload.croppedImage,
        payload.imageUrl,
        "paypal",
        orderId
      );
      if (!response?.success) {
        toast.error("Order placement failed");
        return;
      }

      clearSelectedImage();

      for (const item of payload.items) {
        await updateProductQuantity(
          item.productId,
          item.productQuantity - item.quantity
        );
      }

      for (const cartItem of payload.allCarts) {
        const isInOrder = items.some(
          (orderedItem: any) =>
            orderedItem.productId === cartItem?.productId?._id
        );

        if (isInOrder) {
          await deleteCartById(cartItem._id);
        }
      }

      await getCartsByUserId(payload.userId);

      sessionStorage.removeItem("checkout_payload");

      toast.success("Order placed successfully!");
      window.history.replaceState({}, "", "/my-orders");
      router.replace("/my-orders");
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      closeLoader();
    }
  };

  return (
    <p className="p-6 text-center">
      {" "}
      {loading ? "Finalizing your order..." : "Redirecting..."}
    </p>
  );
}
