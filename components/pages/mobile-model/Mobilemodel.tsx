"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useModelStore } from "@/app/store/useModelStore";
import { ArrowLeft } from "lucide-react";
import useGlobalStore from "@/app/store/useGlobalStore";
import { SyncLoader } from "react-spinners";

const Mobilemodel = () => {
  const [Search, setSearch] = useState("");
  const router = useRouter();
  const { allModels, getAllModels } = useModelStore();

  const searchParams = useSearchParams();

  // ✅ Get brandName and productId from URL
  const brandName = searchParams.get("brandName") || "";
  // const productId = searchParams.get("productId") || "";
  const coverType = searchParams.get("coverType") || "";

  const { loading } = useGlobalStore();

  // ✅ Filter models by search input
  const filterpage = allModels?.filter((model: any) =>
    model.modelName.toLowerCase().includes(Search.toLowerCase())
  );

  // ✅ Fetch models on mount
  useEffect(() => {
    getAllModels(brandName, coverType);
  }, [getAllModels, brandName, coverType]);

  return (
    <div className="min-h-screen py-10 px-6 bg-gradient-to-br from-gray-100 via-white to-gray-200">
      {loading ? (
        <div className="flex h-screen w-full justify-center items-center">
          <SyncLoader color="#36d7b7" />
        </div>
      ) : (
        <div>
          {/* UPPER SECTION */}
          <div className="flex flex-col sm:flex-row items-center justify-between mb-10 max-w-6xl mx-auto gap-4">
            <div className="flex items-center gap-4">
              <ArrowLeft
                onClick={() => router.back()}
                size={30}
                className="cursor-pointer transition-transform duration-200 hover:scale-110 text-gray-800"
              />
              <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500">
                Select Mobile Model
              </h1>
            </div>
            <input
              type="text"
              placeholder="Search mobile model"
              value={Search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:w-80 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          {/* MODELS GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {filterpage?.length > 0 ? (
              filterpage?.map((model: any, index: number) => (
                <Link
                  key={index}
                  href={`/shop/${model?.productId
                  }?brandName=${encodeURIComponent(
                    brandName
                  )}&modelName=${encodeURIComponent(
                    model.modelName
                  )}&coverType=${encodeURIComponent(coverType)}`}
                  className="bg-white border border-gray-200 rounded-3xl shadow-md p-4 flex flex-col items-center text-center hover:shadow-xl hover:border-blue-500 transition-all duration-300"
                >
                  <div className="relative bg-gray-100 rounded-xl w-[80px] h-[120px] flex items-center justify-center overflow-hidden mb-2">
                    <Image
                      src={model.modelImage}
                      alt={`${model.modelName} Image`}
                      width={120}
                      height={120}
                      className="w-[80px] h-[120px] object-cover rounded-xl"
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-800">
                    {model.modelName}
                  </span>
                </Link>
              ))
            ) : (
              <p className="col-span-full text-center text-gray-600 text-lg">
                No results found.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Mobilemodel;
