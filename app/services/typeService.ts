export const getAllTypesApi = async () => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/types`
    );
    return response;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Fetching types failed";
    throw new Error(errorMessage);
  }
};

export const getTypeByIdApi = async (id:any) => {

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/types/${id}`
    );
    return response;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Fetching types failed";
    throw new Error(errorMessage);
  }
};
