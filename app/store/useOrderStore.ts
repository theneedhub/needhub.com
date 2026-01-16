import { create } from "zustand";
import { devtools } from "zustand/middleware";
import useGlobalStore from "./useGlobalStore";
import { getOrdersListApi, placeOrderApi } from "../services/orderService";

const { openLoader, closeLoader } = useGlobalStore.getState();

export const useOrderStore = create<any>()(
  devtools((set) => ({
    allOrders: [],
    getOrdersList: async (id: any) => {
      openLoader("Loading.....");
      try {
        const response = await getOrdersListApi(id);
        const jsonData = await response.json();
        if (response.ok) {
          set({ allOrders: jsonData.getOrdersByUserId });
        } else {
          console.error("Setting orders failed");
        }
      } catch (error: any) {
        const message = error?.message || "Something went wrong";
        return { success: false, message };
      } finally {
        closeLoader();
      }
    },
    placeOrder: async (
      price: string | number,
      quantity: string | number,
      transactionId: string,
      productId: string,
      isPayment: string | boolean,
      status: string,
      userId: string,
      qty: string | number,
      company: string,
      model: string,
      coverType: string,
      croppedImage: string,
      normalImage?: string,
      method?: string,
      paypalOrderId?:string
    ) => {
      openLoader("Loading......");
      try {
        const response = await placeOrderApi(
          price,
          quantity,
          transactionId,
          productId,
          isPayment,
          status,
          userId,
          qty,
          company,
          model,
          coverType,
          croppedImage,
          normalImage,
          method,
          paypalOrderId
        );

        if (response.ok) {
          return { success: true };
        } else {
          return { success: false };
        }
      } catch (error: any) {
        const message = error?.message || "Something went wrong";
        return { success: false, message };
      } finally {
        closeLoader();
      }
    },
  }))
);
