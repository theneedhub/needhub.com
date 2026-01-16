import { create } from "zustand";
import { devtools } from "zustand/middleware";
import useGlobalStore from "./useGlobalStore";
import {
  addToWishlistApi,
  deleteWishlistByIdApi,
  getWishlistByUserIdApi,
} from "../services/wishlistService";

const { openLoader, closeLoader } = useGlobalStore.getState();

export const wishlistStore = create<any>()(
  devtools((set) => ({
    allWishlist: [],

    getWishlistByUserId: async (userId: any) => {
      openLoader("Loading.......");

      try {
        const response = await getWishlistByUserIdApi(userId);
        const jsonResponse = await response.json();

        if (response.ok) {
          set({ allWishlist: jsonResponse.wishlistByUserId });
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

    addToWishlistById: async (productId: any, userId: any) => {
      openLoader("Loading.......");

      try {
        const response = await addToWishlistApi(productId, userId);
        const jsonResponse = await response.json();
        if (response.ok && jsonResponse.success) {
          return { success: true };
        } else {
          return { success: false, message: jsonResponse.message };
        }
      } catch (error: any) {
        const message = error?.message || "Something went wrong";
        return { success: false, message };
      } finally {
        closeLoader();
      }
    },

    deleteWishlistById: async (id: any) => {
      openLoader("Loading......");

      try {
        const response = await deleteWishlistByIdApi(id);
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
