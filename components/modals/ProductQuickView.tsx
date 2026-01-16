"use client";
import React, { useEffect, useState } from "react";
import BuyNowBtn from "../buttons/BuyNowBtn";
import AddToCartBtn from "../buttons/AddToCartBtn";
import ProductDescription from "../product/ProductDescription";

import { useProductQuickViewStore } from "@/store/productQuickViewStore";
import { Button } from "../ui/button";
import { X } from "lucide-react";
import ProductColorSelection from "../product/ProductColorSelection";
import ProductQuantityChange from "../product/ProductQuantityChange";
import ProductTab from "../product/ProductTab";
import { useProductStore } from "@/app/store/useProductStore";
import Image from "next/image";

const ProductQuickViewModal = () => {
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const { isOpen, closeModal, product } = useProductQuickViewStore();
  const { singleProduct } = useProductStore();
  const [selectedImage, setSelectedImage] = useState<string>("");

  useEffect(() => {
    if (product && product.images.length > 0) {
      setSelectedImage(product.images[0]);
    }
    document.body.style.overflow = isOpen ? "hidden" : "auto";
  }, [isOpen, product]);

  const handleImageSelection = (image: string) => setSelectedImage(image);

  const handleCloseModal = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) closeModal();
  };

  const totalPrice = product ? product.price * quantity : 0;
  const totalMrp = product ? product.mrp * quantity : 0;

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 m-auto flex items-center justify-center bg-black/70"
          onClick={handleCloseModal}
        >
          <div className="absolute top-0 right-0 m-4 z-50">
            <Button
              variant={"outline"}
              className="p-2 text-white rounded-full bg-black/50 hover:bg-black/70"
              onClick={closeModal}
            >
              <X />
            </Button>
          </div>

          <div className="bg-white dark:bg-slate-800 p-4 lg:p-8 rounded-lg shadow-lg h-[95%] w-[90%] lg:w-[80%] lg:h-[90%] overflow-auto hide-scrollbar">
            {product && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left: Images */}
                <div className="flex flex-col items-center gap-4">
                  {/* Main Image */}
                  {/* <div className="w-full h-[300px] flex items-center justify-center bg-white dark:bg-slate-700 rounded-xl overflow-hidden">
                    <img
                      src={selectedImage}
                      alt="product"
                      className="object-contain max-w-full max-h-full transition-all duration-300 rounded-xl"
                    />
                  </div> */}

                  <div className="w-full h-[300px] flex items-center justify-center bg-white dark:bg-slate-700 rounded-xl overflow-hidden relative">
                    <Image
                      src={selectedImage}
                      alt="product"
                      fill
                      className="object-contain transition-all duration-300 rounded-xl"
                    />
                  </div>

                  {/* Thumbnails */}
                  {/* <div className="flex items-center gap-2 overflow-auto hide-scrollbar">
                    {product.images.map((image: string) => (
                      <div
                        key={image}
                        className={`w-[70px] h-[70px] flex items-center justify-center border rounded-md overflow-hidden cursor-pointer ${
                          selectedImage === image ? "ring-2 ring-blue-500" : ""
                        }`}
                        onClick={() => handleImageSelection(image)}
                      >
                        <img
                          src={image}
                          alt="product-thumbnail"
                          className="object-cover w-full h-full"
                        />
                      </div>
                    ))}
                  </div> */}

                  <div className="flex items-center gap-2 overflow-auto hide-scrollbar">
                    {product.images.map((image: string) => (
                      <div
                        key={image}
                        className={`w-[70px] h-[70px] relative flex items-center justify-center border rounded-md overflow-hidden cursor-pointer ${
                          selectedImage === image ? "ring-2 ring-blue-500" : ""
                        }`}
                        onClick={() => handleImageSelection(image)}
                      >
                        <Image
                          src={image}
                          alt="product-thumbnail"
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Product Info */}
                <div className="space-y-4">
                  {/* Category */}
                  <small className="bg-lime-500 text-white py-1 px-4 rounded-full inline-block">
                    {product.category}
                  </small>

                  {/* Product Name */}
                  <h2 className="text-2xl md:text-3xl font-bold capitalize">
                    {product.productName}
                  </h2>

                  {/* Stock Info */}
                  {product.quantity == 0 ? (
                    <p className="text-lg text-red-500 font-semibold">
                      Out of stock
                    </p>
                  ) : (
                    <p className="text-lg text-muted-foreground">
                      {product.quantity <= 5
                        ? `Only (${product.quantity}) left in stock`
                        : `(${product.quantity}) items in stock`}
                    </p>
                  )}

                  {/* Color Selection */}
                  {/* <ProductColorSelection
                    allColors={singleProduct.color!}
                    color={selectedColor}
                    setColor={setSelectedColor}
                  /> */}

                  {/* Price and Quantity */}
                  <div className="flex items-center gap-6">
                    <div>
                      {/* Original MRP × Quantity */}
                      <p className="text-muted-foreground line-through">
                        ₹{totalMrp}
                      </p>

                      {/* Final Price × Quantity */}
                      <p className="text-3xl font-bold text-green-600">
                        ₹{totalPrice}
                      </p>

                      {/* Per item note */}
                      <p className="text-sm text-gray-500">
                        (₹{product.price} per item)
                      </p>
                    </div>

                    {/* Quantity selector */}
                    <ProductQuantityChange
                      quantity={quantity}
                      setQuantity={setQuantity}
                      maxQuantity={product?.quantity}
                    />
                  </div>

                  {/* Action Buttons */}
                  <div
                    className="flex flex-col sm:flex-row items-center gap-3"
                    onClick={closeModal}
                  >
                    <AddToCartBtn
                      product={{ ...product, quantity, selectedColor }}
                    />
                    <BuyNowBtn
                      product={{
                        ...product,
                        selectedQuantity: quantity,
                        selectedColor,
                      }}
                    />
                  </div>

                  {/* Tabs */}
                  <ProductTab
                    product={product?.description}
                    reviews={singleProduct.reviews}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ProductQuickViewModal;
