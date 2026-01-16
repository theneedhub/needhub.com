"use client";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import React, { useEffect, useState } from "react";
import SingleProductCartView from "../product/SingleProductCartView";
import { useTypeStore } from "@/app/store/typeStore";
import { SyncLoader } from "react-spinners";
import useGlobalStore from "@/app/store/useGlobalStore";

const ProductsCollectionOne = () => {
  const [isMounted, setIsMounted] = useState(false);
  const { getAllTypes, allTypes } = useTypeStore();
  const { loading } = useGlobalStore();


  useEffect(() => {
    setIsMounted(true);
    getAllTypes();
  }, [getAllTypes]);

  if (!isMounted) {
    return null;
  }

  return (
    <section className="max-w-screen-xl mx-auto py-16 px-4 md:px-8 w-full">
      <Tabs defaultValue="top-rated" className="w-full space-y-8 mx-0">
        <div className="flex items-center flex-col md:flex-row justify-between gap-2 flex-wrap w-full">
          <h2 className="text-3xl md:text-5xl font-semibold border-l-4 border-l-rose-500 p-2">
            Featured Covers
          </h2>
        </div>
        <TabsContent value="top-rated" className="w-full">
          {loading ? (
            <div className="flex justify-center items-center min-h-[300px] w-full">
              <SyncLoader color="#36d7b7" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
              {allTypes?.map((product: any) => {
                return (
                  <SingleProductCartView key={product.id} product={product} />
                );
              })}
            </div>
          )}
        </TabsContent>
        {/* <TabsContent value="most-popular">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products?.map((product: any) => {
              return (
                <SingleProductCartView key={product.id} product={product} />
              );
            })}
          </div>
        </TabsContent> */}
        {/* <TabsContent value="new-items">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {homePageProducts?.slice(0, 8)?.map((product: any) => {
              return (
                <SingleProductCartView key={product._id} product={product} />
              );
            })}
          </div>
        </TabsContent> */}
      </Tabs>
    </section>
  );
};

export default ProductsCollectionOne;
