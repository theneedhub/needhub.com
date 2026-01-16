export const placeOrderApi = async (
  price: any,
  quantity: any,
  transactionId: any,
  productIds: any,
  isPayment: any,
  status: any,
  userId: any,
  qty: any,
  company: any,
  model: any,
  coverType: any,
  croppedImage: string,
  normalImage?: string,
  method?: string,
  paypalOrderId?: string
) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/orders`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          price, // you should have this available from searchParams or props
          quantity, // get this from auth store or context
          transactionId,
          productIds,
          isPayment,
          status,
          userId,
          qty,
          company,
          model,
          coverType,
          croppedImage,
          normalImage,
          method,
          paypalOrderId,
        }),
      }
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "Placing order failed";
    throw new Error(errorMessage);
  }
};

export const getOrdersListApi = async (id: any) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/orders/${id}`
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "Fetching order items failed";
    throw new Error(errorMessage);
  }
};
