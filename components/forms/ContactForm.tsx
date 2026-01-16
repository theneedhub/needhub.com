"use client";
import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useContactusStore } from "@/app/store/contactusStore";
import { toast } from "sonner";
import useGlobalStore from "@/app/store/useGlobalStore";

// Define Zod schema for form validation
const schema = z.object({
  name: z.string().min(3, "Name is required"),
  email: z.string().email("Invalid email"),
  phonenumber: z
    .string()
    .min(10, "Phone number is required")
    .regex(/^\d{10,}$/, "Phone number must be at least 10 digits"),
  message: z.string().min(5, "Message is required"),
});

type FormData = z.infer<typeof schema>;

const ContactForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const { saveContactus } = useContactusStore();

  // Handle form submission
  const onSubmit: SubmitHandler<FormData> = async (data) => {
    const response = await saveContactus(data);
    if (response.success) {
      toast.success("Information Sent");
    }
  };

  return (
    <div className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden">
      <div className="px-6 py-8 md:px-10">
        <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">
          Contact Us
        </h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 gap-y-6">
            <div>
              <Label htmlFor="name">Your Name</Label>
              <Input
                type="text"
                id="name"
                autoComplete="name"
                {...register("name")}
              />
              {errors.name && (
                <span className="text-red-500">{errors.name.message}</span>
              )}
            </div>

            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                type="email"
                id="email"
                autoComplete="email"
                {...register("email")}
              />
              {errors.email && (
                <span className="text-red-500">{errors.email.message}</span>
              )}
            </div>

            <div>
              <Label htmlFor="number">Phone Number</Label>
              <Input
                type="tel"
                id="phonenumber"
                autoComplete="tel"
                {...register("phonenumber")}
              />
              {errors.phonenumber && (
                <span className="text-red-500">
                  {errors.phonenumber.message}
                </span>
              )}
            </div>

            <div>
              <Label htmlFor="message">Message</Label>
              <textarea
                id="message"
                rows={10}
                className="mt-1 bg-white dark:bg-slate-950 p-2 block w-full shadow-sm sm:text-sm border-gray-300 dark:border-gray-600 rounded-md border"
                {...register("message")}
              ></textarea>
              {errors.message && (
                <span className="text-red-500">{errors.message.message}</span>
              )}
            </div>

            <div className="mt-4 flex items-center justify-end">
              <Button type="submit" className="px-6 py-4 text-base font-medium">
                Send Message
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
