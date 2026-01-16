import { create } from "zustand";
import { devtools } from "zustand/middleware";
const useGlobalStore = create<any>()(
  devtools(
    (set) => ({
      loading: false,
      message: null,
      openError: false,
      errorMessage: null,
      darkMode: false,
      setDarkMode: (value: boolean) => set({ darkMode: value }),
      openLoader: (message: string) => set({ loading: true, message }),
      closeLoader: () => set({ loading: false, message: null }),
      setError: (error: any) => set({ openError: true, errorMessage: error }),
      clearError: () => set({ openError: false, error: null }),
    }),
    {
      name: "darkMode",
      partialize: (state: any) => ({
        darkMode: state.darkMode,
      }),
    }
  )
);
export default useGlobalStore;
