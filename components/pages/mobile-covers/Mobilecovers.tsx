"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useBrandStore } from "@/app/store/brandStore";
import { ArrowLeft } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import useGlobalStore from "@/app/store/useGlobalStore";
import { SyncLoader } from "react-spinners";

const Mobilecovers = () => {
  const { allBrands, getAllBrands } = useBrandStore();
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const coverType = searchParams.get("coverType") || "";
  const productId = searchParams.get("productId") || "";
  const { loading } = useGlobalStore();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const filterProduct = allBrands.filter((brand: any) =>
    brand.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    getAllBrands();
  }, [getAllBrands]);

  return (
    <div className="py-10 px-4 sm:px-6 bg-gradient-to-br from-gray-100 via-white to-gray-50 min-h-screen">
      {loading ? (
        <div className="flex h-screen w-full justify-center items-center">
          <SyncLoader color="#36d7b7" />
        </div>
      ) : (
        <div>
          {/* UPPER SECTION */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-6xl mx-auto mb-10">
            <div className="flex items-center gap-4">
              <ArrowLeft
                onClick={() => router.back()}
                size={30}
                className="cursor-pointer transition-transform hover:scale-110 text-gray-800"
              />
              <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500">
                Select Mobile Company
              </h1>
            </div>
            {/* Search Input */}
            <input
              type="text"
              placeholder="Search mobile brand..."
              value={searchQuery}
              onChange={handleChange}
              className="w-full sm:w-64 px-4 py-2 text-base border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>
          {/* CARDS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {filterProduct.length > 0 ? (
              filterProduct.map((brand: any, index: number) => (
                <Link
                  key={index}
                  href={`/model?brandName=${encodeURIComponent(
                    brand.name
                  )}&coverType=${encodeURIComponent(
                    coverType
                  )}`
                  // &productId=${encodeURIComponent(productId)}`
                }
                >
                  <div className="bg-white rounded-xl shadow p-6 flex items-center justify-center text-center hover:shadow-lg hover:border-blue-500 hover:scale-105 border border-gray-100 transition-all duration-200 cursor-pointer">
                    <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                      {brand.name}
                    </h2>
                  </div>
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

export default Mobilecovers;
