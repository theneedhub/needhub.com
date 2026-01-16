import { create } from "zustand";
import { devtools } from "zustand/middleware";
import {
  getShippingRatesApi,
  trackOrderApi,
} from "../services/shiprocketService";
import useGlobalStore from "./useGlobalStore";

const { openLoader, closeLoader } = useGlobalStore.getState();

export const useShiprocketStore = create<any>(
  devtools((set) => ({
    shippingRate: "",

    getShippingRates: async (pinCode: string, cod: string, weight: string) => {
      openLoader("Loading");
      try {
        const response = await getShippingRatesApi(pinCode, cod, weight);
        const jsonData = await response.json();
        if (response.ok) {
          return { success: true, jsonData };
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

    trackOrder: async (shipmentId: any) => {
      openLoader("Loading");
      try {
        const response = await trackOrderApi(shipmentId);
        const jsonResponse = await response.json();
        if (response.ok) {
          return {
            success: true,
            trackingUrl: jsonResponse.data.tracking_data.track_url,
          };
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
