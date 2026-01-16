import { create } from "zustand";
import { devtools } from "zustand/middleware";
import useGlobalStore from "./useGlobalStore";
import { saveContactusApi } from "../services/contactusService";

const { openLoader, closeLoader } = useGlobalStore.getState();

export const useContactusStore = create<any>()(
  devtools((set) => ({
    saveContactus: async (data: any) => {
      openLoader("Loading");
      try {
        const response = await saveContactusApi(data);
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
