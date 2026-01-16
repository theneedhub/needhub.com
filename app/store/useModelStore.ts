import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { getAllModelsApi } from "../services/modelService";
import useGlobalStore from "./useGlobalStore";

const { openLoader, closeLoader } = useGlobalStore.getState();

export const useModelStore = create<any>()(
  devtools((set) => ({
    allModels: [],

    getAllModels: async (brandName: String, coverType: String) => {
      openLoader("Loading.....");
      try {
        const response = await getAllModelsApi(brandName, coverType);
        const jsonResponse = await response.json();

        if (response.ok) {
          set({ allModels: jsonResponse.allPhoneModels });
          return { success: true };
        } else {
          set({ allModels: [] });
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
