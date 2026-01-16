import ShopPageTwo from "@/components/pages/shop-pages/ShopPageTwo";
// import { SearchParams } from '@/types'
import React from "react";

const ShoppageTwoWrapper = ({ searchParams }: any) => {
  return (
    <div>
      <ShopPageTwo searchParams={searchParams} />
    </div>
  );
};

export default ShoppageTwoWrapper;
