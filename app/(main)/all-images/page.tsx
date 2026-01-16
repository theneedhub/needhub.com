"use client";

import { useSelectedImageStore } from "@/app/store/selectedImageStore";
import { useTypeStore } from "@/app/store/typeStore";
import useGlobalStore from "@/app/store/useGlobalStore";
import { useProductStore } from "@/app/store/useProductStore";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { use, useEffect } from "react";
import { SyncLoader } from "react-spinners";

export default function Note10Skins() {
  const { allProductsWithImages, getAllImages } = useProductStore();
  const setSelectedImage = useSelectedImageStore(
    (state) => state.setSelectedImage
  );

  const { getTypeById, type } = useTypeStore();
  const { loading } = useGlobalStore();
  const searchParams = useSearchParams();
      const { imageUrl } = useSelectedImageStore();
  
  const coverType = searchParams.get("coverType") || "";
  const typeId = searchParams.get("typeId") || "";
  const router = useRouter();
  useEffect(() => {
    getAllImages(coverType);
  }, [coverType]);

  useEffect(() => {
    getTypeById(typeId);
  }, [typeId]);
  const extraImages =
    type?.extraImages?.map((url: string) => ({
      image: url,
      productId: type?._id,
    })) || [];
    

  return (
    <div>
      {loading ? (
        <div className="flex h-screen w-full justify-center items-center bg-gray-100">
          <SyncLoader color="#36d7b7" />
        </div>
      ) : (
        <div className="min-h-screen bg-gray-100 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-6xl mx-auto mb-10">
            <div className="flex items-center gap-4">
              <ArrowLeft
                onClick={() => router.back()}
                size={30}
                className="cursor-pointer transition-transform hover:scale-110 text-gray-800"
              />
              <h1 className="text-3xl font-bold text-transparent h-10 bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500">
                All Images
              </h1>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {extraImages?.map((product: any, index: any) => (
              <div
                key={index}
                onClick={() => {
                  setSelectedImage({
                    imageUrl: product?.image,
                    productId: product?.productId,
                    coverType,
                  });
                  router.push(
                    `/brands?coverType=${coverType}`
                    // &productId=${product?.productId}`
                  );
                }}
                className="relative w-full aspect-[2/3] overflow-hidden rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
              >
                <Image
                  src={product?.image}
                  alt={`Skin ${index + 1}`}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-2xl"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
