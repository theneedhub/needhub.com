"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const SingleProductCartView = ({ product }: { product: any }) => {
  const [isMounted, setIsMounted] = useState(false);
  const { id } = product;

  useEffect(() => {
    setIsMounted(true);
  }, [id]);

  if (!isMounted) {
    return null;
  }
  const images = [
    product?.image1,
    product?.image2,
    product?.image3,
    product?.image4,
    product?.image5,
  ].filter(Boolean);
  return (
    <Link
      href={
        product?.tag.toLowerCase().includes("customized")
          ? `/brands?coverType=${encodeURIComponent(product?.tag)}`
          : `/all-images?coverType=${encodeURIComponent(
              product?.tag
            )}&typeId=${encodeURIComponent(product?._id)}`
      }
      // href={"/drag"}
      className="relative border rounded-xl shadow-lg overflow-hidden group"
    >
      <div className="relative w-full h-44 group cursor-pointer">
        <Carousel
          plugins={[
            Autoplay({
              delay: 2000,
              stopOnInteraction: false,
            }),
          ]}
          className="h-full"
        >
          <CarouselContent>
            {images.map((img, index) => (
              <CarouselItem key={index} className="relative h-44">
                <Image
                  src={img}
                  alt={product?.name}
                  fill
                  className="object-contain transition-transform duration-300"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
      <div className="p-4 flex flex-col justify-between h-36">
        <div className="flex flex-col gap-1">
          <span
            className="inline-block bg-blue-200 text-blue-700 text-lg font-semibold rounded-3xl  px-2 py-1 max-w-full w-fit"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {product?.tag}
          </span>
          {/* <h2 className="text-lg font-bold text-gray-700 leading-tight">
            {product?.name}
          </h2> */}
        </div>
        <div>
          <div>
            <span className="text-blue-600 font-bold text-lg">
              Starting from
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1 font-bold">
              {/* Original price visible on mobile and desktop, crossed out */}
              <span className="text-gray-400 line-through text-xs sm:block">
                ₹{product?.mrp}
              </span>
              {/* Discounted price visible on all devices */}
              <span className="text-lg font-bold text-black dark:text-white">
                ₹{product?.price}
              </span>
            </div>
            <button className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-3 py-1 rounded-full transition duration-200 shadow-sm hover:shadow-md">
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default SingleProductCartView;
