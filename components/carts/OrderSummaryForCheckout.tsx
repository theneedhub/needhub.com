"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import Loader from "../others/Loader";
import useGlobalStore from "@/app/store/useGlobalStore";
import { SyncLoader } from "react-spinners";
import { toast } from "sonner";
import { useRazorpayStore } from "@/app/store/useRazorpay";
import { useRouter, useSearchParams } from "next/navigation";
import { useOrderStore } from "@/app/store/useOrderStore";
import { useAuthStore } from "@/app/store/useAuthStore";
import useCheckoutStore from "@/app/store/useCheckoutStore";
import { useShiprocketStore } from "@/app/store/shiprocketStore";
import { useProductStore } from "@/app/store/useProductStore";
import { cartStore } from "@/app/store/cartStore";
import { calculateSubtotalWithGST } from "@/utils/gstCalculator";
import { useSelectedImageStore } from "@/app/store/selectedImageStore";
import { Label } from "../ui/label";
import { usePaypalStore } from "@/app/store/usePaypal";

const OrderSummaryForCheckout = () => {
  const [shippingCharges, setShippingCharges] = useState(null);
  const [deliveryPartner, setDeliveryPartner] = useState(null);
  const [deliveryTime, setDeliveryTime] = useState(null);
  const [isMounted, setIsMounted] = useState(false);
  const { user } = useAuthStore();
  const router = useRouter();
  const searchParams = useSearchParams();

  const {
    averageTax,
    updateProductQuantity,
    getSingleProductById,
    setAverageTax,
    croppedImage,
    setCroppedImage,
  } = useProductStore();
  const { getShippingRates } = useShiprocketStore();
  const { setAllCarts, deleteCartById, allCarts, getCartsByUserId } =
    cartStore();
  const { items } = useCheckoutStore();
  const { loading, openLoader, closeLoader } = useGlobalStore();
  const { razorpay } = useRazorpayStore();
  const { payWithPaypal } = usePaypalStore();
  const hasFetchedShipping = useRef(false);
  const { subtotal, totalGst } = calculateSubtotalWithGST(items);
  const { imageUrl, clearSelectedImage } = useSelectedImageStore();
  const [paymentMethod, setPaymentMethod] = useState<
    "razorpay" | "paypal" | null
  >(null);



  useEffect(() => {
    setIsMounted(true);

    // Load Razorpay script
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    if (user?._id) {
      getCartsByUserId(user._id);
    }
  }, [getCartsByUserId, user?._id]);

  // ✅ Get brandName and productId from URL
  const company = searchParams.get("brandName") || "";
  const model = searchParams.get("modelName") || "";
  const coverType = searchParams.get("coverType") || "";

  // 1. Fetch carts only once when component mounts or user changes
  useEffect(() => {
    if (user?._id) {
      getCartsByUserId(user._id);
    }
  }, [user._id, getCartsByUserId]);

  // 2. Run calculations when allCarts is populated
  useEffect(() => {
    if (
      hasFetchedShipping.current ||
      !items ||
      items.length === 0 ||
      !allCarts ||
      allCarts.length === 0 ||
      !user?.zipCode
    )
      return;

    const fetchShippingData = async () => {
      hasFetchedShipping.current = true;
      try {
        openLoader("Loading");
        const getTotalWeightInKg = () => {
          const totalWeightInGrams = items.reduce((acc: any, item: any) => {
            const weightInGrams = item?.weight || 0;
            const quantity = item.quantity || 0;
            return acc + weightInGrams * quantity;
          }, 0);

          return totalWeightInGrams / 1000;
        };

        const totalWeightInKg = getTotalWeightInKg();

        const { totalTaxAmount, totalCartValue } = allCarts.reduce(
          (acc: any, item: any) => {
            const price = Number(item?.productId?.price || 0);
            const taxPercent = Number(item?.productId?.gst || 0);
            const qty = Number(item.quantity || 0);

            const itemTotal = price * qty;
            const itemTaxAmount = itemTotal * (taxPercent / 100);

            acc.totalCartValue += itemTotal;
            acc.totalTaxAmount += itemTaxAmount;

            return acc;
          },
          { totalTaxAmount: 0, totalCartValue: 0 }
        );

        const averageTaxPercent = totalCartValue
          ? (totalTaxAmount / totalCartValue) * 100
          : 0;

        setAverageTax(averageTaxPercent);

        const response = await getShippingRates(
          user.zipCode,
          1,
          totalWeightInKg
        );

        if (response.success) {
          setShippingCharges(response.jsonData.rate);
          setDeliveryPartner(response.jsonData.courier_name);
          setDeliveryTime(response.jsonData.delivery_estimate);
        }

        setIsMounted(true);
        // hasFetchedShipping.current = true;
      } catch (error) {
        console.error(
          "Something went wrong while calculating the shipping details"
        );
      } finally {
        closeLoader();
      }
    };

    fetchShippingData();
  }, [
    allCarts,
    closeLoader,
    getShippingRates,
    items,
    openLoader,
    setAverageTax,
    user.zipCode,
  ]);

  const { placeOrder } = useOrderStore();

  const averageGst = items.length
    ? items.reduce((acc, item) => acc + Number(item.gst || 0), 0) / items.length
    : 0;

  if (!isMounted) {
    return <Loader />;
  }

  const totalQuantity = items.reduce((acc, item) => acc + item.quantity, 0);
  // const subtotal = getSubtotal();
  // assuming 18% GST
  const totalAmount = subtotal + (shippingCharges ?? 0); // total amount including shipping charges
  const finalAmount = totalAmount.toFixed(2); // Format to 2 decimal places

  const productIds = items.map((item) => item.productId); // assuming each item has an _id field

  const disabled = !user?.zipCode || shippingCharges === null || !paymentMethod;

  const handlePlaceOrder = async () => {
    try {
      toast.success("Payment Successful!");

      const qty = allCarts.map((item: any) => item.quantity);

      const companyName = company
        ? company
        : allCarts.map((item: any) => item.company);

      const modelName = model ? model : allCarts.map((item: any) => item.model);

      const cover = coverType
        ? coverType
        : allCarts.map((item: any) => item.coverType);

      const customizedImage =
        items.length === 1 && croppedImage
          ? [croppedImage]
          : allCarts.map((item: any) => item.croppedImage);

      const response = await placeOrder(
        finalAmount,
        totalQuantity,
        "001",
        productIds,
        true,
        "Pending",
        user._id,
        qty,
        companyName,
        modelName,
        cover,
        customizedImage,
        imageUrl,
        "razorpay"
      );

      if (response.success) {
        toast.success("Order Placed Successfully!");
        clearSelectedImage();

        for (const item of items) {
          await updateProductQuantity(
            item.productId,
            item.productQuantity - item.quantity
          );
        }

        for (const cartItem of allCarts) {
          const isInOrder = items.some(
            (orderedItem: any) =>
              orderedItem.productId === cartItem?.productId?._id
          );

          if (isInOrder) {
            await deleteCartById(cartItem._id);
          }
        }

        router.push("/my-orders");
        await getCartsByUserId(user._id);
      }
    } catch (error: any) {
      console.error(error);
      toast.error("Order failed: " + error.message);
    }
  };
  const handleRazorpayPayment = async () => {
    await razorpay(
      finalAmount,
      user.name,
      user.email,
      user.phone,
      handlePlaceOrder, // success callback
      () => toast.error("Payment Failed!")
    );
  };
  const saveCheckoutPayload = () => {
    const payload = {
      finalAmount,
      totalQuantity,
      productIds,
      items,
      allCarts,
      imageUrl,
      croppedImage,
      paymentMethod: "paypal",
      userId: user._id,
    };
    

    sessionStorage.setItem("checkout_payload", JSON.stringify(payload));
  };
  const handlePaypalPayment = async () => {
    saveCheckoutPayload();
    await payWithPaypal(finalAmount);
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
      {loading ? (
        <div className="flex h-screen w-full justify-center items-center">
          <SyncLoader color="#36d7b7" />
        </div>
      ) : (
        <div>
          <div className="lg:px-4 w-full h-[460px]">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Order Summary
            </h2>
            <div className="flex justify-between mb-4">
              <span className="text-gray-700 dark:text-gray-300">
                Subtotal:
              </span>
              <div className="flex flex-col items-end">
                <span className="text-gray-900 dark:text-white">
                  ₹{subtotal.toFixed(2)}
                </span>
              </div>
            </div>
            <div className="flex justify-between mb-4">
              <span className="text-gray-700 dark:text-gray-300">
                GST Included:
              </span>
              <span className="text-gray-900 dark:text-white">
                ₹{totalGst.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between mb-4">
              <span className="text-gray-700 dark:text-gray-300">
                Shipping:
              </span>
              <span className="text-gray-900 dark:text-white">
                ₹{shippingCharges}
              </span>
            </div>
            <div className="flex justify-between mb-4">
              <span className="text-gray-700 dark:text-gray-300">
                Estimated Delivery:
              </span>
              <span className="text-gray-900 dark:text-white">
                {deliveryTime} days
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-xl font-semibold text-gray-900 dark:text-white">
                Total:
              </span>
              <span className="text-xl font-semibold text-gray-900 dark:text-white">
                {/* ₹{formatPrice(getTotalAmount())} */}₹
                {totalAmount.toFixed(2)}
              </span>
            </div>

            {!user?.zipCode && (
              <div className="mt-4 bg-yellow-100 border border-yellow-400 text-yellow-800 text-sm font-medium px-4 py-3 rounded-lg shadow-sm text-center">
                Please add your PIN code to place order.
              </div>
            )}

            <div className="mt-6">
              <Label className="mb-3 block text-base font-medium">
                Payment Method
              </Label>

              <div className="flex gap-10">
                {/* Razorpay */}
                <label className="flex items-center gap-3 cursor-pointer text-base">
                  <input
                    type="radio"
                    value="razorpay"
                    checked={paymentMethod === "razorpay"}
                    onChange={() => setPaymentMethod("razorpay")}
                    className="w-5 h-5 accent-blue-600"
                  />
                  <span className="text-gray-900 dark:text-white">
                    Razorpay
                  </span>
                </label>

                {/* PayPal */}
                <label className="flex items-center gap-3 cursor-pointer text-base">
                  <input
                    type="radio"
                    value="paypal"
                    checked={paymentMethod === "paypal"}
                    onChange={() => setPaymentMethod("paypal")}
                    className="w-5 h-5 accent-blue-600"
                  />
                  <span className="text-gray-900 dark:text-white">PayPal</span>
                </label>
              </div>
            </div>

            {/* PLEASE CHANGE THIS BEFORE PUSHING */}
            <Button
              // onClick={async () => {
              //   const res = await razorpay(
              //     finalAmount, //changes the value to totalAmount
              //     user.name,
              //     user.email,
              //     user.phone,
              //     async () => {
              //       toast.success("Payment Successful!");
              //       const qty = allCarts.map((item: any) => item.quantity);
              //       const companyName = company
              //         ? company
              //         : allCarts.map((item: any) => item.company);
              //       const modelName = model
              //         ? model
              //         : allCarts.map((item: any) => item.model);
              //       const cover = coverType
              //         ? coverType
              //         : allCarts.map((item: any) => item.coverType);
              //       const customizedImage =
              //         items.length === 1 && croppedImage
              //           ? [croppedImage] // wrap in array if single product
              //           : allCarts.map((item: any) => item.croppedImage);

              //       try {
              //         const response = await placeOrder(
              //           finalAmount,
              //           totalQuantity,
              //           "001",
              //           productIds,
              //           true,
              //           "Pending",
              //           user._id,
              //           qty,
              //           companyName,
              //           modelName,
              //           cover,
              //           customizedImage,
              //           imageUrl
              //         );

              //         if (response.success) {
              //           toast.success("Order Placed Successfully!");
              //           clearSelectedImage();

              //           for (const item of items) {
              //             const update = await updateProductQuantity(
              //               item.productId,
              //               item.productQuantity - item.quantity
              //             );
              //           }
              //           for (const cartItem of allCarts) {
              //             const isInOrder = items.some(
              //               (orderedItem: any) =>
              //                 orderedItem.productId === cartItem?.productId?._id
              //             );

              //             if (isInOrder) {
              //               await deleteCartById(cartItem._id); // ✅ delete only ordered items
              //             }
              //           }

              //           router.push("/my-orders");
              //           await getCartsByUserId(user._id);
              //         }
              //       } catch (error: any) {
              //         console.error(error);
              //         toast.error("Order API failed: " + error.message);
              //       }
              //     },
              //     () => {
              //       toast.error("Payment Failed!");
              //     }
              //   );
              // }}
              onClick={async () => {
                if (paymentMethod === "razorpay") {
                  await handleRazorpayPayment();
                } else if (paymentMethod === "paypal") {
                  await handlePaypalPayment();
                }
              }}
              className="text-xl mt-6 bg-blue-500 dark:bg-blue-600 text-white py-6 px-12 hover:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none rounded-full hover:ring-2"
              disabled={disabled}
            >
              Place Order
            </Button>

            {/* test for order id to send */}
            {/* <Button
              onClick={async () => {
                try {
                  openLoader("Placing Order...");

                  const qty = allCarts.map((item: any) => item.quantity);

                  const companyName = company
                    ? company
                    : allCarts.map((item: any) => item.company);

                  const modelName = model
                    ? model
                    : allCarts.map((item: any) => item.model);

                  const cover = coverType
                    ? coverType
                    : allCarts.map((item: any) => item.coverType);

                  const customizedImage =
                    items.length === 1 && croppedImage
                      ? [croppedImage]
                      : allCarts.map((item: any) => item.croppedImage);
                    

                  const response = await placeOrder(
                    finalAmount,
                    totalQuantity,
                    "001",
                    productIds,
                    true,
                    "Pending",
                    user._id,
                    qty,
                    companyName,
                    modelName,
                    cover,
                    customizedImage,
                    imageUrl
                  );

                  if (response.success) {
                    toast.success("Order Placed Successfully!");
                    clearSelectedImage();

                    for (const item of items) {
                      await updateProductQuantity(
                        item.productId,
                        item.productQuantity - item.quantity
                      );
                    }

                    for (const cartItem of allCarts) {
                      const isInOrder = items.some(
                        (orderedItem: any) =>
                          orderedItem.productId === cartItem?.productId?._id
                      );

                      if (isInOrder) {
                        await deleteCartById(cartItem._id);
                      }
                    }

                    router.push("/my-orders");
                    await getCartsByUserId(user._id);
                  }
                } catch (error: any) {
                  console.error(error);
                  toast.error("Order failed: " + error.message);
                } finally {
                  closeLoader();
                }
              }}
              disabled={disabled}
              className="text-xl mt-6 bg-blue-500 text-white py-6 px-12 rounded-full"
            >
              Place Order (Test)
            </Button> */}
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderSummaryForCheckout;

{
}
