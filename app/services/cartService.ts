export const getCartByUserIdApi = async (userId: any) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/cart/${userId}`
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "fetching carts by userId failed";
    throw new Error(errorMessage);
  }
};

export const addToCartApi = async (
  productId: any,
  quantity: any,
  userId: any,
  company: any,
  model: any,
  coverType: string,
  croppedImage: string
) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/cart`,
      {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({
          productId,
          quantity,
          userId,
          company,
          model,
          coverType,
          croppedImage,
        }),
      }
    );

    return response;
  } catch (error: any) {
    const errorMessage = error || "adding cart failed";
    throw new Error(errorMessage);
  }
};

export const updateCartQuantityByIdApi = async (
  id: any,
  updatedQuantity: any
) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/cart/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ quantity: updatedQuantity }),
      }
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "updating cart quantity by userId failed";
    throw new Error(errorMessage);
  }
};

export const deleteCartByIdApi = async (id: any) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/cart/${id}`,
      {
        method: "DELETE",
      }
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "updating cart quantity by userId failed";
    throw new Error(errorMessage);
  }
};

export const deleteAllCartItemsApi = async (id: any) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/cart/delete-all/${id}`,
      { method: "DELETE" }
    );

    return response;
  } catch (error: any) {
    const errorMessage = error || "deleting all cart items by userId failed";
    throw new Error(errorMessage);
  }
};
