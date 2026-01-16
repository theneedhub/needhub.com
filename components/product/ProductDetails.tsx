"use client";
import React, { useState } from "react";
import { Separator } from "../ui/separator";
import ProductTab from "./ProductTab";
import BuyNowBtn from "../buttons/BuyNowBtn";
import AddToCartBtn from "../buttons/AddToCartBtn";
import ProductQuantityChange from "./ProductQuantityChange";
import Link from "next/link";
import { useAuthStore } from "@/app/store/useAuthStore";
import { useSearchParams } from "next/navigation";

const ProductDetails = ({
  product,
  model,
  disableButtons,
}: {
  product: any;
  model: any;
  disableButtons: boolean;
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("red");
const searchParams = useSearchParams();
const modelName = searchParams.get("modelName");
const coverType = searchParams.get("coverType");


  // Calculate total price
  const totalPrice = product?.price * quantity;

  return (
    <div className="space-y-2 mt-2">
      {/* Category */}
      <div className="flex flex-col gap-2 items-start">
      <Link
        href={`/shop?category=${product?.category}`}
        className="bg-lime-500 py-1 px-4 rounded-full w-fit"
      >
        {product?.category}
      </Link>

      

      <p className="inline-block text-2xl md:text-3xl px-4 py-1 bg-gray-100 text-gray-700 font-medium rounded-3xl border border-gray-300 shadow-sm">
        {modelName}{" Back Cover "}{coverType}
      </p>
      </div>
      {/* Product Name */}
      <h2 className="text-sm md:text-sm font-bold capitalize">
        {product?.productName}
      </h2>

      {/* Rating and Review */}
      {/* <RatingReview
        rating={product?.rating || 4}
        review={product?.reviews?.length || 45}
      /> */}

      <div>
        {product?.quantity <= 0 ? (
          <p className="text-lg text-red-500 font-semibold">Out of stock</p>
        ) : (
          <p className="text-lg text-muted-foreground">
            {product?.quantity <= 5
              ? `Only (${product?.quantity}) left in stock`
              :  " "
              //  `(${product?.quantity}) items in stock`
               }
          </p>
        )}
      </div>

      <div className="flex items-center gap-6">
        <div>
          {/* Original Price */}
          <p className="text-muted-foreground line-through text-2xl">
            ₹ {product?.mrp}
          </p>

          <div className="flex items-center gap-4">
            {/* Dynamic Total Price */}
            <p className="text-3xl font-bold text-green-500 border-green-500 border py-2 px-6 rounded-lg">
              ₹{totalPrice}
            </p>

            {/* Quantity Changer */}
            <ProductQuantityChange
              quantity={quantity}
              setQuantity={setQuantity}
              maxQuantity={product?.quantity}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-4 !my-6">
        {/* Add To Cart Button */}
        <AddToCartBtn
          product={{ ...product, selectedQuantity: quantity, selectedColor }}
          disableButtons={disableButtons}
        />

        {/* Buy Now Button */}
        <BuyNowBtn
          product={{ ...product, selectedQuantity: quantity, selectedColor }}
          disableButtons={disableButtons}
        />
      </div>

      {/* Separator */}
      <Separator className="!mt-4" />

      {/* Product Tab */}
      <ProductTab product={product} />
    </div>
  );
};

export default ProductDetails;
