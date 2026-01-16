import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { paypalApi } from "../services/paypalService";

export const usePaypalStore = create<any>()(
  devtools((set) => ({
    payWithPaypal: async (amount: number) => {
      try {
        const response = await paypalApi(amount);

        const data = await response.json();

        const approvalUrl = data.links.find((l: any) => l.rel === "approve")?.href;

        if (approvalUrl) window.location.href = approvalUrl;
      } catch (error) {
        console.error(error);
      }
    },
  }))
);
