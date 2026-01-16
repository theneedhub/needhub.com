"use client";
import { useSelectedImageStore } from "@/app/store/selectedImageStore";
import { cn } from "@/lib/utils";
import Image from "next/image";
import React, { useEffect, useState } from "react";

interface ProductGalleryProps {
  images: string[];
  isInModal: boolean;
}

const ProductGallery = ({ images, isInModal }: ProductGalleryProps) => {
  const [selectedImage, setSelectedImage] = useState("");
    const { imageUrl } = useSelectedImageStore();
  

  const handleImageSelection = (image: string) => {
    setSelectedImage(image);
  };

  useEffect(() => {
    if (images && images.length > 0) {
      setSelectedImage(images[0]);
    }
  }, [images]);

  return (
    <div>
      <div
        className={cn(
          "relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-gray-200",
          isInModal
            ? "w-full lg:min-w-[30rem] h-[15rem] lg:h-[25rem]"
            : "w-full lg:min-w-[30rem] h-[20rem] lg:h-[30rem]"
        )}
      >
        <Image
          className="object-cover"
          src={imageUrl||""}
          alt="product"
          fill
        />
      </div>
      {/* <div className="flex items-center gap-2 p-2 overflow-auto hide-scrollbar mt-2">
        {images?.map((image) => (
          <div
            key={image}
            className="w-[150px] h-[150px] flex items-center justify-center rounded-md overflow-hidden border cursor-pointer"
            onClick={() => handleImageSelection(image)}
          >
            <Image
              src={image}
              alt="product"
              width={100}
              height={100}
              className={cn(
                "object-cover w-full h-full",
                image === selectedImage && "ring-2 ring-blue-500"
              )}
            />
          </div>
        ))}
      </div> */}
    </div>
  );
};

export default ProductGallery;
