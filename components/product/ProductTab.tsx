import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
interface ProductTabsProps {
  product: any;
  reviews?: any[];
}

const ProductTab = ({ product = [], reviews = [] }: ProductTabsProps) => {
  return (
    <div>
      <Tabs defaultValue="aboutitem" className="w-full p-4 -mt-2 ">
        <TabsList className="bg-transparent ">
          <TabsTrigger value="aboutitem">About This Item</TabsTrigger>
        </TabsList>
        <TabsContent value="aboutitem">
          {/* <div>
            <p>{aboutItem}</p>
          </div> */}
          <div className="space-y-6 text-sm text-gray-700 dark:text-gray-300">
            {/* Description */}
            <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4">
              <h3 className="text-base font-semibold mb-2 text-gray-900 dark:text-gray-100">
                Product Description
              </h3>
              <p className="leading-relaxed">
                {product?.description || "No description available"}
              </p>
            </div>

            {/* Product Details */}
            <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4">
              <h3 className="text-base font-semibold mb-3 text-gray-900 dark:text-gray-100">
                Product Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Detail label="Brand" value={product?.brand} />
                <Detail label="Category" value={product?.category} />
                <Detail label="Sub Category" value={product?.subCategory} />
                <Detail label="Type" value={product?.type} />
                <Detail label="Color" value={product?.color} />
                <Detail label="Material" value={product?.material} />
                <Detail label="Theme" value={product?.theme} />
                <Detail
                  label="Compatible Model"
                  value={product?.compatibleModel}
                />
                <Detail label="Size" value={product?.size} />
                <Detail
                  label="Weight"
                  value={product?.weight && `${product.weight} kg`}
                />
                <Detail label="Country of Origin" value={product?.country} />
              </div>
            </div>

            {/* Additional Info */}
            {product?.additionalFields && (
              <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4">
                <h3 className="text-base font-semibold mb-2 text-gray-900 dark:text-gray-100">
                  Additional Information
                </h3>
                <p>{product.additionalFields}</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProductTab;
const Detail = ({ label, value }: { label: string; value?: string }) => {
  if (!value) return null;

  return (
    <div className="flex flex-col rounded-lg p-3 bg-white dark:bg-gray-800">
      <span className="text-xs text-gray-500 dark:text-gray-400">{label}</span>
      <span className="font-medium text-gray-900 dark:text-gray-100">
        {value}
      </span>
    </div>
  );
};
