import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CheckoutProduct {
  productId: string;
  price: number;
  quantity: number;
  weight: string;
  productQuantity: number;
  company: string;
  model: string;
  gst: string;
  coverType: string;
  croppedImage?: string;
}

interface CheckoutState {
  items: CheckoutProduct[];
  setItems: (items: CheckoutProduct[]) => void;
  clearItems: () => void;
}

const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set) => ({
      items: [],
      setItems: (items) => set({ items }),
      clearItems: () => set({ items: [] }),
    }),
    {
      name: "checkout-storage", // stored in localStorage
    }
  )
);

export default useCheckoutStore;
