"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import AddToWishlistBtn from "../buttons/AddToWishlistBtn";
import AddToCartBtn from "../buttons/AddToCartBtn";
import { calculateDiscount } from "@/lib/calculateDiscount";
import { cartStore } from "@/app/store/cartStore";

const SingleProductListView = ({ product }: { product: any }) => {
  const {
    category,
    discount,
    _id,
    images,
    productName,
    price,
    rating,
    reviews,
    mrp,
    description,
  } = product;

  const { addToCart } = cartStore();
  const discountPrice = calculateDiscount(price, discount);

  return (
    <Link
      href={`/shop/${_id}`}
      className="group flex flex-col lg:flex-row items-start gap-6 p-4 md:p-6 border rounded-lg shadow-sm hover:shadow-md transition"
    >
      {/* Product Image */}
      <div className="w-full lg:w-64 h-56 relative rounded-md overflow-hidden bg-gray-100">
        <Image
          src={images?.[0]}
          alt={productName}
          fill
          className="object-contain"
        />
      </div>

      {/* Product Info and Buttons */}
      <div className="flex-1 w-full flex flex-col justify-between h-full">
        {/* Top: Product Info */}
        <div className="space-y-2">
          <p className="text-sm text-sky-500">{category}</p>
          <h3 className="text-lg sm:text-xl font-bold hover:text-green-500">
            {productName}
          </h3>
          <div className="text-base font-semibold space-x-2">
            <span className="line-through text-muted-foreground">₹{mrp}</span>
            <span className="text-green-600 font-bold">₹{price}</span>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-3">
            {description}
          </p>
        </div>

        {/* Bottom: Buttons aligned right on large screens */}
        <div
          className="flex flex-col sm:flex-row gap-2 pt-4 lg:justify-end mt-auto"
          onClick={(e) => e.preventDefault()}
        >
          <div className="w-full sm:w-fit">
            <AddToWishlistBtn product={product} />
          </div>
          <div className="w-full sm:w-fit">
            <AddToCartBtn
              product={{ ...product, quantity: 1, selectedColor: "" }}
            />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default SingleProductListView;
