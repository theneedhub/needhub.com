"use client";

import ProductGallery from "@/components/product/ProductGallery";
import { productsData } from "@/data/products/productsData";
import React, { useEffect, useState } from "react";
import BreadcrumbComponent from "@/components/others/Breadcrumb";
import ProductDetails from "@/components/product/ProductDetails";
import { useProductStore } from "@/app/store/useProductStore";
import useGlobalStore from "@/app/store/useGlobalStore";
import { SyncLoader } from "react-spinners";
import { useAuthStore } from "@/app/store/useAuthStore";
import { cartStore } from "@/app/store/cartStore";
import { useSearchParams } from "next/navigation";
import CustomizeCover from "@/components/CustomizeCover";

// Define the props interface for the component
interface ProductIdPageProps {
  params: { productId: any };
}

// Define the main component
const ProductIdPage = ({ params }: ProductIdPageProps) => {
  // TODO: fetch product data with the productId
  const { productId } = params;
  const { singleProduct, getSingleProductById } = useProductStore();
  const { loading } = useGlobalStore();
  const { user } = useAuthStore();
  const { getCartsByUserId, allCarts } = cartStore();
  const searchParams = useSearchParams();

  // ✅ Get brandName and productId from URL
  const model = searchParams.get("modelName") || "";
  const coverType = searchParams.get("coverType") || "";

  const [disableButtons, setDisableButtons] = useState(
    coverType.toLowerCase().includes("customized") ? true : false
  );

  // Find the product with the specified ID from the products data
  const product = productsData.find(
    (product: any) => product._id === Number(1)
  );

  // // Filter related products based on the category of the current product

  useEffect(() => {
    if (user._id) {
      getCartsByUserId(user._id);
    }

    getSingleProductById(productId, model, coverType);
  }, [productId, user._id]);

  return (
    <>
      {loading ? (
        <div className="flex h-screen w-full justify-center items-center">
          <SyncLoader color="#36d7b7" />
        </div>
      ) : (
        <div className="max-w-screen-xl mx-auto p-4 md:p-8 flex flex-col items-start gap-2 min-h-screen">
          {/* Breadcrumb Component */}
          <div className="my-2">
            <BreadcrumbComponent
              links={["/shop"]}
              pageText={singleProduct?.productName!}
            />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8">
            {/* Product Gallery */}
            {coverType?.toLowerCase().includes("customize") ? (
              <CustomizeCover
                images={singleProduct?.images!}
                disableDefaultImage={true}
                setDisableButtons={setDisableButtons}
              />
            ) : (
              <ProductGallery
                isInModal={false}
                images={singleProduct?.images!}
              />
            )}

            {/* product details */}
            <ProductDetails
              product={singleProduct!}
              model={model}
              disableButtons={disableButtons}
            />
          </div>
        </div>
      )}
    </>
  );
};

// Export the component as default
export default ProductIdPage;
