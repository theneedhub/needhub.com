export const getWishlistByUserIdApi = async (userId: any) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/wishlist/${userId}`
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "fetching wishlist by userId failed";
    throw new Error(errorMessage);
  }
};

export const addToWishlistApi = async (productId: any, userId: any) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/wishlist`,
      {
        // Please change the url
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({ productId, userId }),
      }
    );

    return response;
  } catch (error: any) {
    const errorMessage = error || "Adding to Wishlist failed";
    throw new Error(errorMessage);
  }
};

export const deleteWishlistByIdApi = async (id: any) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/wishlist/${id}`,
      {
        method: "DELETE",
      }
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "deleting wishlist item by id failed";
    throw new Error(errorMessage);
  }
};
