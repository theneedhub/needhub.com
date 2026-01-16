"use client";
import React, { Suspense, useEffect, useRef, useState } from "react";
import ProductViewChange from "../product/ProductViewChange";
import { productsData } from "@/data/products/productsData";
import Pagination from "../others/Pagination";
import SingleProductListView from "@/components/product/SingleProductListView"; // ✅ IMPORT FIXED
import SingleProductCartView from "../product/SingleProductCartView";
import { Loader2 } from "lucide-react";
import Loader from "../others/Loader";
import { useProductStore } from "@/app/store/useProductStore";
import useGlobalStore from "@/app/store/useGlobalStore";
import { SyncLoader } from "react-spinners";

interface ShopPageContainerProps {
  searchParams: any;
  gridColumn?: number;
  modelName: any;
}

const ShopPageContainerComponent = ({
  searchParams,
  gridColumn,
}: ShopPageContainerProps) => {
  const { loading } = useGlobalStore();
  const [isLoading, setIsLoading] = useState(true);
  const [listView, setListView] = useState(false);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [paginatedData, setPaginatedData] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(
    Number(searchParams.page) || 1
  );
  const itemsPerPage = 6;

  const { allProducts, getAllProducts } = useProductStore();

  const filterData = () => {
    let filteredProducts = productsData;

    if (searchParams.category) {
      filteredProducts = filteredProducts.filter(
        (product) => product.category === searchParams.category
      );
    }

    if (searchParams.brand) {
      filteredProducts = filteredProducts.filter(
        (product) => product?.brand === searchParams.brand
      );
    }

    if (searchParams.color) {
      filteredProducts = filteredProducts.filter((product) =>
        product?.color.includes(searchParams.color)
      );
    }

    if (searchParams.min && searchParams.max) {
      const minPrice = parseFloat(searchParams.min);
      const maxPrice = parseFloat(searchParams.max);
      filteredProducts = filteredProducts.filter(
        (product) => product.price >= minPrice && product.price <= maxPrice
      );
    }

    return filteredProducts;
  };

  const hasFetchedRef = useRef(false);

  useEffect(() => {
    setIsLoading(true);
    const filterDataInternal = () => {
      let filteredProducts = allProducts;

      if (searchParams.category) {
        filteredProducts = filteredProducts?.filter(
          (product: any) => product.category === searchParams.category
        );
      }

      if (searchParams.brand) {
        filteredProducts = filteredProducts?.filter(
          (product: any) => product?.brandName === searchParams.brandName
        );
      }

      if (searchParams.color) {
        filteredProducts = filteredProducts?.filter((product: any) =>
          product?.color.includes(searchParams.color)
        );
      }

      if (searchParams.min && searchParams.max) {
        const minPrice = parseFloat(searchParams.min);
        const maxPrice = parseFloat(searchParams.max);
        filteredProducts = filteredProducts?.filter(
          (product: any) =>
            product.price >= minPrice && product.price <= maxPrice
        );
      }

      return filteredProducts;
    };

    const filteredProducts = filterDataInternal();
    setFilteredData(filteredProducts);
    setCurrentPage(1);
    setIsLoading(false);
  }, [searchParams, allProducts]); // ✅ Add `allProducts` as dependency

  useEffect(() => {
    setCurrentPage(Number(searchParams.page) || 1);
  }, [searchParams.page]);

  useEffect(() => {
    setIsLoading(true);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedProducts = filteredData?.slice(startIndex, endIndex);
    setPaginatedData(paginatedProducts);
    setIsLoading(false);
  }, [filteredData, currentPage]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen w-full flex-col gap-3">
        <Loader2 className="animate-spin text-xl" size={50} />
        <p>Loading products..</p>
      </div>
    );
  }

  if (paginatedData?.length === 0) {
    return (
      <div className="h-screen w-full flex items-center justify-center flex-col gap-4 text-xl mx-auto font-semibold space-y-4">
        <ProductViewChange
          listView={listView}
          setListView={setListView}
          totalPages={Math.ceil(filteredData?.length / itemsPerPage)}
          itemPerPage={itemsPerPage}
          currentPage={currentPage}
        />
        <p>Sorry no result found with your filter selection</p>
      </div>
    );
  }

  return (
    <div className="md:ml-4 p-2 md:p-0">
      {loading ? (
        <div className="flex h-screen w-full justify-center items-center">
          <SyncLoader color="#36d7b7" />
        </div>
      ) : (
        <div>
          {/* product status and filter options */}
          <ProductViewChange
            listView={listView}
            setListView={setListView}
            totalPages={Math.ceil(filteredData?.length / itemsPerPage)}
            itemPerPage={itemsPerPage}
            currentPage={currentPage}
          />

          {/* showing product list or cart view based on state */}
          {listView === true && (
            <div className="max-w-screen-xl mx-auto overflow-hidden py-4 md:py-8 flex flex-col gap-4 lg:gap-6">
              {paginatedData.map((product) => (
                <SingleProductListView key={product._id} product={product} />
              ))}
            </div>
          )}

          {!listView &&
            (paginatedData?.length > 0 ? (
              <div
                className={`max-w-screen-xl mx-auto overflow-hidden py-4 md:py-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${
                  gridColumn || 3
                } gap-4 lg:gap-6`}
              >
                {paginatedData?.map((product) => (
                  <SingleProductCartView key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="h-[500px] flex justify-center items-center">
                <h2 className="text-xl text-gray-400">No products yet</h2>
              </div>
            ))}

          {/* product pagination here */}
          {paginatedData?.length > 0 && (
            <Suspense fallback={<Loader />}>
              <Pagination
                totalPages={Math.ceil(filteredData?.length / itemsPerPage)}
                currentPage={currentPage}
                pageName="page"
              />
            </Suspense>
          )}
        </div>
      )}
    </div>
  );
};

const ShopPageContainer = React.memo(ShopPageContainerComponent);
export default ShopPageContainer;
