import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import {
  addToCartApi,
  deleteAllCartItemsApi,
  deleteCartByIdApi,
  getCartByUserIdApi,
  updateCartQuantityByIdApi,
} from "../services/cartService";
import useGlobalStore from "./useGlobalStore";

const { openLoader, closeLoader } = useGlobalStore.getState();

export const cartStore = create<any>()(
  devtools(
    persist(
      (set) => ({
        allCarts: [],
        averageTax: 0,
        qtys: [],

        setAverageTax: (value: any) => set({ averageTax: value }),
        setQtys: (value: any) => set({ qtys: value }),
        setAllCarts: (items: any) => set({ allCarts: items }),

        getCartsByUserId: async (userId: any) => {
          openLoader("Loading..........");
          try {
            const response = await getCartByUserIdApi(userId);
            const jsonResponse = await response.json();

            if (response.ok) {
              set({ allCarts: jsonResponse.cartByUserId });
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

        addToCartByUserId: async (
          productId: any,
          quantity: any,
          userId: any,
          company: any,
          model: any,
          coverType: string,
          croppedImage: string
        ) => {
          openLoader("Loading.....");
          try {
            const response = await addToCartApi(
              productId,
              quantity,
              userId,
              company,
              model,
              coverType,
              croppedImage
            );
            const jsonResponse = await response.json();
            if (response.ok && jsonResponse.success) {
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

        updateCartQuantityById: async (id: any, updatedQuantity: any) => {
          openLoader("Loading..........");
          try {
            const response = await updateCartQuantityByIdApi(
              id,
              updatedQuantity
            );
            const jsonResponse = await response.json();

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
        deleteCartById: async (id: string, currentCartLength: number) => {
          openLoader("Removing item...");
          try {
            const response = await deleteCartByIdApi(id);
            if (response.ok) {
              return {
                success: true,
                cartEmpty: currentCartLength === 1, // true if it was the last item
              };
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

        deleteAllCartItems: async (id: any) => {
          openLoader("Loading");

          try {
            const response = await deleteAllCartItemsApi(id);

            if (response.ok) {
              return { success: true };
            } else {
              console.error("Deleting all cart items failed");
              return { success: false };
            }
          } catch (error: any) {
            const message = error?.message || "Something went wrong";
            return { success: false, message };
          } finally {
            closeLoader();
          }
        },

        resetCartStore: () =>
          set(
            {
              allCarts: [],
              averageTax: 0,
              qtys: [],
            },
            true
          ),
      }),
      {
        name: "cart-storage", // localStorage key
      }
    )
  )
);
