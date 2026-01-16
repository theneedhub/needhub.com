"use client";
import { useShiprocketStore } from "@/app/store/shiprocketStore";
import { useAuthStore } from "@/app/store/useAuthStore";
import useGlobalStore from "@/app/store/useGlobalStore";
import { useOrderStore } from "@/app/store/useOrderStore";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { SyncLoader } from "react-spinners";

const MyOrdersPage = () => {
  const router = useRouter();
  const { user } = useAuthStore();
  const { getOrdersList, allOrders } = useOrderStore();
  const { loading } = useGlobalStore();
  const { trackOrder } = useShiprocketStore();

  const handleTrackOrder = async (shipmentId: any) => {
    try {
      const response = await trackOrder(shipmentId);
      if (response.success) {
        const trackingUrl = response.trackingUrl;
        if (trackingUrl) {
          // Redirect user to the tracking URL
          window.open(trackingUrl, "_blank");
        } else {
          alert("Tracking URL not found!");
        }
      }
    } catch (error) {
      console.error("Some error happened");
    }
  };

  useEffect(() => {
    if (user?._id) getOrdersList(user._id);
  }, [getOrdersList, user?._id]);

  return (
    <div className="px-4 py-8 lg:px-16 lg:py-12 bg-gray-100 dark:bg-gray-800">
      {loading ? (
        <div className="flex h-screen w-full justify-center items-center">
          <SyncLoader color="#36d7b7" />
        </div>
      ) : (
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 dark:text-white mb-8">
            My Orders
          </h1>
          <div className="space-y-8">
            {allOrders?.length > 0 ? (
              allOrders.map((order: any) => (
                <div
                  key={order._id}
                  className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md"
                >
                  <div className="flex justify-between mb-4">
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                      Order #{order.orderId}
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300">
                      Date: {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex justify-between mb-4">
                    <p className="text-gray-700 dark:text-gray-300 font-medium">
                      Total: ₹{order.price}
                    </p>
                    <p className="text-gray-700 dark:text-gray-300">
                      Status: {order.status}
                    </p>
                  </div>
                  <Separator />

                  <div>
                    <h2 className="text-lg font-medium my-4">Ordered Items</h2>
                    {order?.productIds?.map((product: any, index: number) => {
                      const imageSrc =
                        product?.croppedImage ||
                        order?.normalImage ||
                        product?.productId?.images?.[0];
                      return (
                        <div
                          key={index}
                          className="flex flex-col md:flex-row justify-between items-center gap-2 p-2 shadow-sm mb-2"
                        >
                          <Image
                            // src={
                            //   product?.croppedImage
                            //     ? product?.croppedImage
                            //     : product?.productId?.images[0]
                            // }
                            src={imageSrc}
                            alt={
                              product?.productId?.productName || "product-image"
                            }
                            width={64}
                            height={64}
                            unoptimized
                            className="w-16 h-16 object-cover rounded-lg"
                          />

                          <p className="text-gray-800 dark:text-white">
                            {product?.productId?.productName}
                          </p>
                          <p className="text-gray-700 dark:text-gray-300">
                            Quantity: {product?.qty}
                          </p>
                        </div>
                      );
                    })}

                    <div className="mt-4 text-right">
                      {order.shipmentId && (
                        <button
                          onClick={() => handleTrackOrder(order.shipmentId)}
                          className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition"
                        >
                          Track Order
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-gray-600 dark:text-gray-300 text-lg mt-10">
                No orders yet.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MyOrdersPage;
