import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import {
  getAllImagesApi,
  getAllProductsApi,
  getBulkFilesApi,
  getHomePageProductsApi,
  getSingleProductByIdApi,
  searchProductApi,
  updateProductQuantityApi,
} from "../services/productService";
import useGlobalStore from "./useGlobalStore";

const { openLoader, closeLoader } = useGlobalStore.getState();

export const useProductStore = create<any>()(
  devtools(
    persist(
      (set, get) => ({
        allProducts: [],
        singleProduct: {},
        searchedProducts: [],
        allProductsWithImages: [],
        homePageProducts: [],
        bulkFiles: [],
        productid: {},
        averageTax: 0,
        selectedReadyMadeImage: null,
        setSelectedReadyMadeImage: (src: string) =>
          set({ selectedReadyMadeImage: src }),

        isCapturing: false,
        setIsCapturing: (value: boolean) => set({ isCapturing: value }),

        croppedImage: "",
        setCroppedImage: (image: string) => set({ croppedImage: image }),

        setAverageTax: (tax: number) => set({ averageTax: tax }),

        getAllProducts: async (model: any) => {
          openLoader("Loading");
          try {
            const response = await getAllProductsApi(model);
            const jsonResponse = await response.json();
            if (response.ok) {
              set({ allProducts: jsonResponse.allProducts });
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

        getSingleProductById: async (id: any, model: any, coverType: any) => {
          openLoader("Loader.........");
          try {
            const response = await getSingleProductByIdApi(
              id,
              model,
              coverType
            );
            const jsonResponse = await response.json();
            if (response.ok) {
              set({ singleProduct: jsonResponse.singleProduct });
            } else {
              console.error("Something happened");
            }
          } catch (error: any) {
            const message = error?.message || "Something went wrong";
            return { success: false, message };
          } finally {
            closeLoader();
          }
        },

        getHomePageProducts: async () => {
          openLoader("Loading.....");
          try {
            const response = await getHomePageProductsApi();
            const jsonResponse = await response.json();
            if (response.ok) {
              set({ homePageProducts: jsonResponse.allProducts });
              return { success: true };
            } else {
              console.error("Failed to set");
              return { success: false };
            }
          } catch (error: any) {
            const message = error?.message || "Something went wrong";
            return { success: false, message };
          } finally {
            closeLoader();
          }
        },

        getBulkFiles: async () => {
          openLoader("Loading.....");
          try {
            const response = await getBulkFilesApi();
            const jsonResponse = await response.json();
            if (response.ok) {
              set({ bulkFiles: jsonResponse.allBulkUploads });
              return { success: true };
            } else {
              console.error("Failed to set bulk files");
              return { success: false };
            }
          } catch (error: any) {
            const message = error?.message || "Something went wrong";
            return { success: false, message };
          } finally {
            closeLoader();
          }
        },

        getAllImages: async (coverType: String) => {
          openLoader("Loading.....");
          try {
            const response = await getAllImagesApi(coverType);
            const jsonResponse = await response.json();
            if (response.ok) {
              set({ allProductsWithImages: jsonResponse.data });
              return { success: true };
            } else {
              console.error("Failed to set all images");
              return { success: false };
            }
          } catch (error: any) {
            const message = error?.message || "Something went wrong";
            return { success: false, message };
          } finally {
            closeLoader();
          }
        },

        updateProductQuantity: async (id: any, quantity: any) => {
          openLoader("Loading.....");
          try {
            const response = await updateProductQuantityApi(id, quantity);
            if (response.ok) {
              return { success: true };
            } else {
              console.error("Failed to update product quantity");
              return { success: false };
            }
          } catch (error: any) {
            const message = error?.message || "Something went wrong";
            return { success: false, message };
          } finally {
            closeLoader();
          }
        },

        searchProduct: async (productName: any) => {
          openLoader("Loading");
          try {
            const response = await searchProductApi(productName);
            const jsonResponse = await response.json();
            if (response.ok) {
              set({ searchedProducts: jsonResponse.matchingProducts });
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
      }),
      {
        name: "product-store", // key in localStorage
        partialize: (state) => ({
          allProducts: state.allProducts,
          singleProduct: state.singleProduct,
          allProductsWithImages: state.allProductsWithImages,
          homePageProducts: state.homePageProducts,
          bulkFiles: state.bulkFiles,
          productid: state.productid,
          averageTax: state.averageTax,
          croppedImage: state.croppedImage,
        }),
      }
    )
  )
);
