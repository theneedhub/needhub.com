import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const products = [
  {
    id: 1,
    title: "Customized Hard Mobile Cover",
    category: "Hard Cover",
    originalPrice: 299,
    discountedPrice: 99,
    imageUrl:
      "https://images.pexels.com/photos/29004276/pexels-photo-29004276/free-photo-of-minimalist-white-smartphone-case-on-black-background.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 2,
    title: "Transparent Soft Cover",
    category: "Transparent Cover",
    originalPrice: 349,
    discountedPrice: 149,
    imageUrl:
      "https://images.pexels.com/photos/9027745/pexels-photo-9027745.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
  },
  {
    id: 3,
    title: "Black Soft Mobile Cover",
    category: "Soft Cover",
    originalPrice: 399,
    discountedPrice: 199,
    imageUrl:
      "https://images.pexels.com/photos/27836675/pexels-photo-27836675/free-photo-of-iphone-11-pro-max-case.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  },
  {
    id: 4,
    title: "Readymade Soft Black Cover",
    category: "Soft Cover",
    originalPrice: 149,
    discountedPrice: 49,
    imageUrl:
      "https://images.pexels.com/photos/10921040/pexels-photo-10921040.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
  },
  {
    id: 5,
    title: "Customized Glass Back Cover",
    category: "Glass Cover",
    originalPrice: 449,
    discountedPrice: 249,
    imageUrl:
      "https://images.pexels.com/photos/12436272/pexels-photo-12436272.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
  },
  {
    id: 6,
    title: "Silicone Mobile Back Case",
    category: "Silicone Cover",
    originalPrice: 499,
    discountedPrice: 199,
    imageUrl:
      "https://images.pexels.com/photos/8141730/pexels-photo-8141730.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
  },
  {
    id: 7,
    title: "Leather Texture Mobile Case",
    category: "Leather Cover",
    originalPrice: 699,
    discountedPrice: 349,
    imageUrl:
      "https://images.pexels.com/photos/14979770/pexels-photo-14979770/free-photo-of-smart-phone-in-black-case.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
  },
  {
    id: 8,
    title: "Matte Finish Hard Cover",
    category: "Hard Cover",
    originalPrice: 399,
    discountedPrice: 179,
    imageUrl:
      "https://images.pexels.com/photos/10343714/pexels-photo-10343714.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
  },
  {
    id: 9,
    title: "Frosted Transparent Cover",
    category: "Transparent Cover",
    originalPrice: 299,
    discountedPrice: 139,
    imageUrl:
      "https://images.pexels.com/photos/9558940/pexels-photo-9558940.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
  },
  {
    id: 10,
    title: "Military Grade Protective Case",
    category: "Protective Cover",
    originalPrice: 799,
    discountedPrice: 399,
    imageUrl:
      "https://images.pexels.com/photos/15458049/pexels-photo-15458049/free-photo-of-iphone-13-in-close-up-shot.png?auto=compress&cs=tinysrgb&w=600&lazy=load",
  },
  {
    id: 11,
    title: "MagSafe Compatible Case",
    category: "MagSafe Cover",
    originalPrice: 999,
    discountedPrice: 499,
    imageUrl:
      "https://images.pexels.com/photos/9558938/pexels-photo-9558938.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
  },
  {
    id: 12,
    title: "Customized Couple Photo Cover",
    category: "Customized Cover",
    originalPrice: 599,
    discountedPrice: 299,
    imageUrl:
      "https://images.pexels.com/photos/373923/pexels-photo-373923.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
  },
];
