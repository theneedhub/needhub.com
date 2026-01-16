export const getAllProductsApi = async (model: any) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/products?model=${model}`
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "fetching all products failed";
    throw new Error(errorMessage);
  }
};

export const getSingleProductByIdApi = async (
  id: any,
  model: any,
  coverType: any
) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/single-product/${id}?type=${coverType}&model=${model}`
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "fetching all products failed";
    throw new Error(errorMessage);
  }
};

export const getHomePageProductsApi = async () => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/all-products`
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "fetching all products failed";
    throw new Error(errorMessage);
  }
};

export const getBulkFilesApi = async () => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/bulk-products`
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "fetching all bulk files failed";
    throw new Error(errorMessage);
  }
};

export const getAllImagesApi = async (coverType: String) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/all-products/images?type=${coverType}`
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "fetching all images failed";
    throw new Error(errorMessage);
  }
};

export const updateProductQuantityApi = async (
  productId: any,
  quantity: any
) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/single-product/${productId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          quantity,
        }),
      }
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "Updating product quantity failed";
    throw new Error(errorMessage);
  }
};

export const searchProductApi = async (productName: any) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/search-single-product?productName=${productName}`
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "Searching Product failed";
    throw new Error(errorMessage);
  }
};
