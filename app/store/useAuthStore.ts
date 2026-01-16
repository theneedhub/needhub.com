import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import {
  forgotPasswordApi,
  resetPasswordApi,
  updateUserDetailsApi,
  userLoginApi,
  userSignUp,
} from "@/app/services/authService";
import useGlobalStore from "./useGlobalStore";
// const loggedInUser = {
//   email: "",
//   name: "",
//   logo: "",
//   password: "",
//   phone: "",
//   id: "",
//   address: "",
//   pinCode: "",
//   state: "",
//   country: "",
//   zipCode: "",
// };

const { openLoader, closeLoader } = useGlobalStore.getState();
export const useAuthStore = create<any>()(
  devtools(
    persist(
      (set, get) => ({
        loggedInUser: {},
        user: {},
        userLogin: async (email: string, password: string) => {
          openLoader("Logging in...");
          try {
            const response = await userLoginApi({ email, password });
            // const result = await response.json();
            if (response?._id) {
              // Save to localStorage
              set({ user: response });
              return { success: true };
            } else {
              console.error("Login Failed Dude");
              return { success: false };
            }
          } catch (error: any) {
            const message = error?.message || "Something went wrong";
            return { success: false, message };
          } finally {
            closeLoader();
          }
        },

        userLogout: async () => {
          openLoader("Logging out...");
          try {
            // Optionally: call an API to destroy session/token on server
            // await fetch("/api/logout", { method: "POST" });
            const response = await fetch(`/api/logout`, { method: "POST" });

            if (response.ok) {
              set({ user: {}, loggedInUser: {} }); // Clear user data from store
              localStorage.removeItem("user"); // Clear persisted state if needed

              return { success: true };
            } else {
              return { success: false };
            }
          } catch (error: any) {
            console.error("Logout failed:", error?.message || error);
            return {
              success: false,
              message: error?.message || "Something went wrong",
            };
          } finally {
            closeLoader();
            // window.location.href = "/login"; // Redirect to login
          }
        },

        updateUserDetails: async (
          id: any,
          name: any,
          phone: any,
          city: any,
          zipCode: any,
          country: any,
          address: any,
          state: any,
          password: any
        ) => {
          openLoader("Loading.....");
          try {
            const response = await updateUserDetailsApi(
              id,
              name,
              phone,
              city,
              zipCode,
              country,
              address,
              state,
              password
            );
            const jsonData = await response.json();

            if (response.ok && jsonData.success) {
              set({ user: jsonData.updatedBuyer, success: true });
              return { success: true, message: jsonData.message ||"updated " };
            } else {
              console.error("Updating user details failed");
              return { success: false, error: jsonData.error };
            }
          } catch (error: any) {
            const message = error?.message || "Something went wrong";
            return { success: false, message };
          } finally {
            closeLoader();
          }
        },

        userSignUp: async (name: any, email: any, password: any) => {
          openLoader("Logging out...");
          try {
            const response = await userSignUp(name, email, password);
            const result = await response.json();
            if (response.ok) {
              return { success: true };
            } else {
              return { success: false, message: result.message };
            }
          } catch (error: any) {
            const message = error?.message || "Something went wrong";
            console.error("Error in signup API:", message);
            return { success: false, message };
          } finally {
            closeLoader();
          }
        },
        forgotPassword: async (email: any) => {
          openLoader("Loading");
          try {
            const response = await forgotPasswordApi(email);
            const data = await response.json();
            if (response.ok && data.success) {
              return { success: true };
            } else {
              return { success: false, error: data.error };
            }
          } catch (error: any) {
            const message = error?.message || "Something went wrong";
            console.error("Forgot Password exception:", message);
            return { success: false, message };
          } finally {
            closeLoader();
          }
        },

        resetPassword: async (token: any, password: any) => {
          openLoader("Loading");
          try {
            const response = await resetPasswordApi(token, password);
            if (response.ok) {
              return { success: true };
            } else {
              return { success: false };
            }
          } catch (error: any) {
            const message = error?.message || "Something went wrong";
            console.error("Reset Password exception:", message);
            return { success: false, message };
          } finally {
            closeLoader();
          }
        },
        //         updateUserPassword: async (
        //           currentPassword: string,
        //           newPassword: string,
        //           id: string
        //         ) => {
        //           openLoader("Updating password...");
        //           try {
        //             const response = await updatePassword(
        //               currentPassword,
        //               newPassword,
        //               id
        //             );
        //             const result = await response.json();
        //
        //             if (!response.ok) {
        //               const message = result?.message || "Password update failed";
        //               console.error("Password update error:", message);
        //               return { success: false, message };
        //             }
        //
        //             return { success: true, message: "Password changed successfully" };
        //           } catch (error: any) {
        //             const message = error?.message || "Something went wrong";
        //             console.error("Password update exception:", message);
        //             return { success: false, message };
        //           } finally {
        //             closeLoader();
        //           }
        //         },
        //         updateUserDetails: async (updatedData: any, id: any) => {
        //           openLoader("Updating user details...");
        //           try {
        //             const response = await updateUserDetails(updatedData, id);
        //             const result = await response.json();
        //             if (!response.ok) {
        //               const message =
        //                 result?.message || "Failed to update user details";
        //               console.error("Update failed:", message);
        //               return { success: false, message };
        //             }
        //             const user = result?.updatedUser;
        //             if (!user) {
        //               const message = "Invalid server response";
        //               return { success: false, message };
        //             }
        //
        //             set(() => ({
        //               loggedInUser: {
        //                 id: user?._id,
        //                 name: user?.name,
        //                 email: user?.email,
        //                 logo: user?.logo,
        //                 password: user?.password,
        //                 phone: user?.phone,
        //               },
        //             }));
        //             return { success: true, message: "User details updated" };
        //           } catch (error: any) {
        //             const message = error?.message || "Something went wrong";
        //             console.error("Update exception:", message);
        //             return { success: false, message };
        //           } finally {
        //             closeLoader();
        //           }
        //         },
      }),
      {
        name: "user",
        partialize: (state: any) => ({ user: state.user }),
      }
    ),
    { name: "AuthStore" }
  )
);
