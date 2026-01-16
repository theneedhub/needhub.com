import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { getAllBrandsApi } from "../services/brandService";
import useGlobalStore from "./useGlobalStore";

const { openLoader, closeLoader } = useGlobalStore.getState();

export const useBrandStore = create<any>()(
  devtools((set) => ({
    allBrands: [],

    getAllBrands: async () => {
      openLoader("Loading..........");
      try {
        const response = await getAllBrandsApi();
        const jsonResponse = await response.json();

        if (response.ok) {
          set({ allBrands: jsonResponse.allBrands });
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
