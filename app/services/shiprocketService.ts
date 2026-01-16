export const getShippingRatesApi = async (
  pinCode: any,
  cod: any,
  weight: any
) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/shiprocket/getShippingRates?destinationPin=${pinCode}&cod=${cod}&weight=${weight}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response;
  } catch (error: any) {
    const errorMessage = error || "Getting Shipping Rates failed";
    throw new Error(errorMessage);
  }
};

export const trackOrderApi = async (shipmentId: any) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/shiprocket/track-order?shipment_id=${shipmentId}`
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "Tracking Order failed";
    throw new Error(errorMessage);
  }
};
