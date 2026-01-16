import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { getAllTypesApi, getTypeByIdApi } from "../services/typeService";
import useGlobalStore from "./useGlobalStore";

const { openLoader, closeLoader } = useGlobalStore.getState();

export const useTypeStore = create<any>()(
  devtools((set) => ({
    allTypes: [],
    type:null,

    getAllTypes: async () => {
      openLoader("");
      try {
        const response = await getAllTypesApi();
        const jsonResponse = await response.json();

        if (response.ok) {
          set({ allTypes: jsonResponse.allTypes });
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
    getTypeById: async (id:any) => {
      openLoader("");
      try {
        const response = await getTypeByIdApi(id);
        const jsonResponse = await response.json();

        if (response.ok) {
          set({ type: jsonResponse.type });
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
