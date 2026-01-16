"use client";
import React, { useEffect, useRef, useState } from "react";
import CheckoutBtn from "../buttons/CheckoutBtn";
import useCartStore from "@/store/cartStore";
import Loader from "../others/Loader";
import { formatPrice } from "@/lib/formatPrice";
import useCheckoutStore from "@/app/store/useCheckoutStore";
import { useShiprocketStore } from "@/app/store/shiprocketStore";
import { useAuthStore } from "@/app/store/useAuthStore";
import { useProductStore } from "@/app/store/useProductStore";
import { cartStore } from "@/app/store/cartStore";
import { calculateSubtotalWithGST } from "@/utils/gstCalculator";

const OrderSummaryForCart = ({ cartList }: any) => {
  const [isMounted, setIsMounted] = useState(false);
  const hasFetchedShipping = useRef(false);
  const [shippingCharges, setShippingCharges] = useState(0);
  const [deliveryPartner, setDeliveryPartner] = useState(null);
  const [deliveryTime, setDeliveryTime] = useState(null);
  // const [averageTax, setAverageTax] = useState(0);
  const [subtotalWithTax, setSubtotalWithTax] = useState(0);
  const { qtys, setQtys } = cartStore();

  const { items, clearItems } = useCheckoutStore();
  const { getShippingRates } = useShiprocketStore();
  const { user } = useAuthStore();
  const { averageTax, setAverageTax } = useProductStore();
  const { subtotal, totalGst } = calculateSubtotalWithGST(cartList);
  const shippingFee = 40;

  const total =
    cartList.reduce(
      (acc: any, item: any) => acc + item?.productId?.price * item.quantity,
      0
    ) + shippingFee;

  const totalWeightInKg = cartList.reduce(
    (acc: number, item: any) =>
      acc + ((item?.productId?.weight || 0) * item.quantity) / 1000,
    0
  );

  useEffect(() => {
    const fetchData = async () => {
      if (hasFetchedShipping.current) return;
      if (!cartList || cartList.length === 0) return;

      const isReady = cartList.every((item: any) => item?.productId?.weight);
      if (!isReady) {
        return;
      }

      hasFetchedShipping.current = true;

      const totalWeightInKg = cartList.reduce((acc: number, item: any) => {
        const rawWeight = item?.productId?.weight;
        const weight = Number(rawWeight);
        const qty = item.quantity;

        if (isNaN(weight)) return acc;
        return acc + (weight * qty) / 1000;
      }, 0);

      // Calculate average tax
      const { totalTaxAmount, totalCartValue } = cartList.reduce(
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

      // Make sure to handle async function properly here
      const response = await getShippingRates(user.zipCode, 1, totalWeightInKg);
      if (response.success) {
        setShippingCharges(response.jsonData.rate);
        setDeliveryPartner(response.jsonData.courier_name);
        setDeliveryTime(response.jsonData.delivery_estimate);
      }
      setIsMounted(true);
    };

    fetchData();
  }, [cartList, getShippingRates, setAverageTax, user.zipCode]);

  if (!isMounted) {
    return <Loader />;
  }

  // let totalGst = 0; // Declare this outside if you want to access it elsewhere

  // const getSubtotal = () => {
  //   if (cartList.length === 0) return 0;

  //   let subtotal = 0;
  //   totalGst = 0; // Reset GST accumulator

  //   cartList.forEach((item: any) => {
  //     const price = Number(item?.productId?.price) || 0;
  //     const quantity = Number(item?.quantity) || 0;
  //     const gstPercent = Number(item?.productId?.gst) || 0;

  //     const itemTotal = price * quantity;
  //     const itemGst = itemTotal * (gstPercent / 100);

  //     subtotal += itemTotal + itemGst;
  //     totalGst += itemGst; // Accumulate individual GSTs
  //   });

  //   return subtotal;
  // };

  // const averageTaxFraction = averageTax / 100; // → 0.18

  // const subtotal = getSubtotal();
  const tax = subtotal * 0.18; // assuming 18% GST
  const totalAmount = subtotal + shippingCharges;

  return (
    <div className="w-full shadow-md  bg-gray-100 dark:bg-gray-700 p-4 md:p-6 rounded-lg">
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
        Order Summary
      </h2>
      <div className="flex justify-between mb-4">
        <span className="text-gray-700 dark:text-gray-300">Subtotal:</span>
        <div className="flex flex-col items-end">
          <span className="text-gray-900 dark:text-white">
            ₹{subtotal?.toFixed(2)}
          </span>
        </div>
      </div>
      <div className="flex justify-between mb-4">
        <span className="text-gray-700 dark:text-gray-300">GST Included:</span>
        <span className="text-gray-900 dark:text-white">
          ₹{totalGst?.toFixed(2)}
        </span>
      </div>
      <div className="flex justify-between mb-4">
        <span className="text-gray-700 dark:text-gray-300">Shipping:</span>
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
          ₹{totalAmount?.toFixed(2)}
        </span>
      </div>
      <div className="w-fit mt-4">
        {cartList.length !== 0 && <CheckoutBtn cartList={cartList} />}
      </div>
    </div>
  );
};

export default OrderSummaryForCart;
