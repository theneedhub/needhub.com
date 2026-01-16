export const getAllBrandsApi = async () => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/brand`
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "fetching brands failed";
    throw new Error(errorMessage);
  }
};
