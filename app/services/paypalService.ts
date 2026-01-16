export const paypalApi = async (amount: any) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/paypal-order`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ amount }),
      }
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "paypal order api failed";
    throw new Error(errorMessage);
  }
};
