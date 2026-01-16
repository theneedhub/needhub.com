export const calculateSubtotalWithGST = (data: any[]) => {
  let subtotal = 0;
  let totalGst = 0;

  data.forEach((item) => {
    const price = Number(item?.productId?.price || item?.price) || 0;
    const quantity = Number(item?.quantity) || 0;
    const gstPercent = Number(item?.productId?.gst || item?.gst) || 0;

    const itemTotal = price * quantity;
    const itemGst = itemTotal * (gstPercent / 100);

    subtotal += itemTotal + itemGst;
    totalGst += itemGst;
  });

  return { subtotal, totalGst };
};
