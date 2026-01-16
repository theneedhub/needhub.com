export const saveContactusApi = async (data: any) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/contact-us`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "Saving Contact Us Data failed";
    throw new Error(errorMessage);
  }
};
