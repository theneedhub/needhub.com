import { create } from "zustand";
import { persist } from "zustand/middleware";

type SelectedImageState = {
  imageUrl: string | null;
  productId: string | null;
  coverType: string | null;
  setSelectedImage: (data: {
    imageUrl: string;
    productId: string;
    coverType?: string;
  }) => void;
  clearSelectedImage: () => void;
};

export const useSelectedImageStore = create<SelectedImageState>()(
  persist(
    (set) => ({
      imageUrl: null,
      productId: null,
      coverType: null,

      setSelectedImage: ({ imageUrl, productId, coverType }) =>
        set({
          imageUrl,
          productId,
          coverType: coverType ?? null,
        }),

      clearSelectedImage: () =>
        set({
          imageUrl: null,
          productId: null,
          coverType: null,
        }),
    }),
    {
      name: "selected-image-store", // localStorage key
    }
  )
);
