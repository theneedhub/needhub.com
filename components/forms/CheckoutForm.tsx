"use client";
import React, { useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useAuthStore } from "@/app/store/useAuthStore";
import { toast } from "sonner";
// Defined Zod schema for form validation
const schema = z.object({
  name: z.string().min(3, "First Name is required"),
  // email: z.string().min(3, "Last Name is required"),
  address: z.string().min(5, "Address is required"),
  phone: z.string().min(8, "Phone is required"),
  city: z.string().min(3, "City is required"),
  zip: z.string().min(5, "ZIP Code is required"),
  state: z.string().min(2, "State is required"),
  country: z.string().min(2, "Country is required"),
});

// Defined types for form data
type FormData = z.infer<typeof schema>;

const CheckoutForm: React.FC = () => {
  const { user, updateUserDetails } = useAuthStore();
  // Initialize React Hook Form
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      // email: "",
      address: "",
      phone: "",
      city: "",
      zip: "",
      state: "",
      country: "",
    },
  });

  // 🧠 Set user data into form fields when available
  useEffect(() => {
    if (user) {
      reset({
        name: user.name || "",
        // email: user.email || "",
        address: user.address || "",
        phone: user.phone || "",
        city: user.city || "",
        zip: user.zipCode || "",
        state: user.state || "",
        country: user.country || "",
      });
    }
  }, [user, reset]);

  // Handle form submission
  const onSubmit: SubmitHandler<FormData> = async (data) => {
    const response = await updateUserDetails(
      user._id,
      data.name,
      data.phone,
      data.city,
      data.zip,
      data.country,
      data.address,
      data.state
    );

    if (response.success) {
      toast.success(response?.message);
    } else {
      toast.error(response.error);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-4"> */}
        <div>
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            {...register("name")}
            className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-6 focus:outline-none"
          />
          {errors.name && (
            <span className="text-red-500">{errors.name.message}</span>
          )}
        </div>
        {/* <div>
            <Label htmlFor="state">Last Name</Label>
            <Input
              id="email"
              {...register("email")}
              className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-6 focus:outline-none"
            />
            {errors.email && (
              <span className="text-red-500">{errors.lastName.message}</span>
            )}
          </div> */}
        {/* </div> */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input
              type="tel"
              id="phone"
              {...register("phone")}
              className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-6 focus:outline-none"
            />
            {errors.phone && (
              <span className="text-red-500">{errors.phone.message}</span>
            )}
          </div>
          <div>
            <Label htmlFor="address">Address</Label>
            <Input
              id="address"
              {...register("address")}
              className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-6 focus:outline-none"
            />
            {errors.address && (
              <span className="text-red-500">{errors.address.message}</span>
            )}
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="city">City</Label>
            <Input
              id="city"
              {...register("city")}
              className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-6 focus:outline-none"
            />
            {errors.city && (
              <span className="text-red-500">{errors.city.message}</span>
            )}
          </div>
          <div>
            <Label htmlFor="zip">PIN Code</Label>
            <Input
              id="zip"
              {...register("zip")}
              className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-6 focus:outline-none"
            />
            {errors.zip && (
              <span className="text-red-500">{errors.zip.message}</span>
            )}
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="state">State</Label>
            <Input
              id="state"
              {...register("state")}
              className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-6 focus:outline-none"
            />
            {errors.state && (
              <span className="text-red-500">{errors.state.message}</span>
            )}
          </div>

          <div>
            <Label htmlFor="country">Country</Label>
            <Input
              id="country"
              {...register("country")}
              className="w-full p-6 border border-gray-300 dark:border-gray-700 rounded-lg  focus:outline-none"
            />
            {errors.country && (
              <span className="text-red-500">{errors.country.message}</span>
            )}
          </div>
        </div>
        <div className="flex items-center justify-end">
          <Button type="submit">Save</Button>
        </div>
      </form>
    </div>
  );
};

export default CheckoutForm;
