export const getAllModelsApi = async (brandName: String, coverType: String) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/phone-model?brandName=${brandName}&type=${coverType}` // Please make sure to deploy the code before pushing and then change the url to the deployed one
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "fetching all models failed";
    throw new Error(errorMessage);
  }
};
