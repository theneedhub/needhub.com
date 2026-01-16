"use client";
import React, { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import ShopPageContainer from "@/components/products/ShopPageContainer";
import { SyncLoader } from "react-spinners";
import useGlobalStore from "@/app/store/useGlobalStore";

function Featuredcover() {
  const params = useSearchParams();
  const model = params.get("model");
  const { loading } = useGlobalStore();

  const searchParams = {
    page: params.get("page") || "1",
    category: params.get("category") || "",
    brand: params.get("brand") || "",
    search: params.get("search") || "",
    min: params.get("min") || "0",
    max: params.get("max") || "100000",
    color: params.get("color") || "",
    model: params.get("model") || "",
  };

  return (
    <>
      {loading ? (
        <div className="flex h-screen w-full justify-center items-center">
          <SyncLoader color="#36d7b7" />
        </div>
      ) : (
        <div>
          <ShopPageContainer
            modelName={model}
            searchParams={searchParams}
            gridColumn={3}
          />
        </div>
      )}
    </>
  );
}

export default Featuredcover;
