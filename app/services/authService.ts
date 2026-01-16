export const userLoginApi = async ({ email, password }: any) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/buyer/login`,
      {
        // Please change the url
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      }
    );

    const data = await response.json();

    if (!data?.token || !response?.ok)
      throw new Error(data.message || "Login failed");

    const { token, existingBuyer } = data;

    // Step 2: Send token to user panel API to set cookie
    if (token) {
      await fetch(`/api/set-token`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // optional, good if you're reading cookies client-side
        body: JSON.stringify({ token }),
      });
    }

    return existingBuyer;
  } catch (error: any) {
    const errorMessage = error || "Login failed";
    throw new Error(errorMessage);
  }
};

//signup
export const userSignUp = async (
  name: string,
  email: string,
  password: string
) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/buyer/signup`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      }
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "Signup failed";
    throw new Error(errorMessage);
  }
};

// Update user details
export const updateUserDetailsApi = async (
  id: string,
  name: string,
  phone: string,
  city: string,
  zipCode: string,
  country: string,
  address: string,
  state: string,
  password: string
) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/buyer/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          phone,
          city,
          zipCode,
          country,
          address,
          state,
          password,
        }),
      }
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "User Update failed";
    throw new Error(errorMessage);
  }
};

export const forgotPasswordApi = async (email: any) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/forgot-password`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      }
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "Forgot Password failed";
    throw new Error(errorMessage);
  }
};

export const resetPasswordApi = async (token: any, password: any) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/buyer/reset-password`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword: password }),
      }
    );
    return response;
  } catch (error: any) {
    const errorMessage = error || "Reset Password failed";
    throw new Error(errorMessage);
  }
};
