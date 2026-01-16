"use client";

import { useTypeStore } from "@/app/store/typeStore";
import useGlobalStore from "@/app/store/useGlobalStore";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { SyncLoader } from "react-spinners";

export default function ProductsPage() {
  const { getAllTypes, allTypes } = useTypeStore();
  const { loading } = useGlobalStore();

  useEffect(() => {
    getAllTypes();
  }, [getAllTypes]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-extrabold mb-4 text-center text-gray-800">
        Discover Your Perfect Cover
      </h1>
      <p className="text-center text-gray-500 mb-10 text-md">
        Customized & Ready-Made Covers at Unbeatable Prices
      </p>
      {loading ? (
        <div className="fixed inset-0 flex justify-center items-center">
          <SyncLoader color="#36d7b7" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {allTypes?.map((product: any) => {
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
                key={product?._id}
                className="bg-white/70 backdrop-blur-md rounded-2xl overflow-hidden shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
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
                      className="inline-block bg-blue-200 text-blue-700 text-2xl font-semibold rounded-3xl px-2 py-0.5 max-w-full break-words w-fit
      whitespace-normal"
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

                        <span className="text-lg font-bold text-black">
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
          })}
        </div>
      )}
    </div>
  );
}
