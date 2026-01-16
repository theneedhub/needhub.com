"use client";
import React from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Heart, ListOrdered, LogIn, LogOut, User } from "lucide-react";
import Link from "next/link";
import { Separator } from "../ui/separator";
import UserAvatar from "./UserAvatar";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/app/store/useAuthStore";
import { toast } from "sonner";
import { cartStore } from "@/app/store/cartStore";

const AccountPopover = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { userLogout, user } = useAuthStore();
  const isLoggedIn = Boolean(user?._id);

  const userLinks = [
    {
      link: "/my-account",
      label: "My Account",
      icon: <User />,
      isActive: pathname.includes("/my-account"),
    },
    {
      link: "/wishlist",
      label: "Wishlist",
      icon: <Heart />,
      isActive: pathname.includes("/wishlist"),
    },
    {
      link: "/my-orders",
      label: "My Orders",
      icon: <ListOrdered />,
      isActive: pathname.includes("/my-orders"),
    },
  ];

  const handleLogout = async () => {
    const response = await userLogout();
    if (response.success) {
      // cartStore.getState().resetCartStore();
      toast.success("Logged out successfully");
      router.push("/");
    }
  };

  return (
    <div className="hidden lg:block">
      <Popover>
        <PopoverTrigger className="flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-800 duration-200 p-2 rounded-md">
          <User size={25} />
        </PopoverTrigger>
        <PopoverContent className="rounded-2xl">
          {!isLoggedIn ? (
            /* ---------------- NOT LOGGED IN ---------------- */
            <div className="flex flex-col gap-2">
              <Link
                href="/sign-in"
                className="flex items-center gap-2 justify-center p-2 rounded-md bg-black text-white hover:opacity-90"
              >
                <LogIn size={18} />
                Login
              </Link>
            </div>
          ) : (
            /* ---------------- LOGGED IN ---------------- */
          <ul className="space-y-1 text-center">
            <UserAvatar />
            <Separator className="!my-2" />
            {userLinks.map((link) => (
              <Link
                key={link.link}
                href={link.link}
                className={cn(
                  "flex items-center gap-2 hover:bg-gray-200 dark:hover:bg-gray-800 p-2 rounded-md",
                  link.isActive && "bg-gray-200  dark:bg-gray-800"
                )}
              >
                {link.icon} {link.label}
              </Link>
            ))}
            <Separator className="!my-2" />
            {user._id && (
              <button
                onClick={handleLogout}
                className="flex items-start justify-start gap-2 p-2 bg-transparent hover:opacity-50 w-full"
              >
                <LogOut />
                Logout
              </button>
            )}
          </ul>
          )}
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default AccountPopover;
