"use client";
import React, { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Heart,
  Home,
  ListOrdered,
  LogOut,
  Menu,
  Store,
  Text,
  User,
} from "lucide-react";
import Link from "next/link";
import { Separator } from "../ui/separator";
import { cn } from "@/lib/utils";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/app/store/useAuthStore";
import { toast } from "sonner";

const MobileHeader = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const userLogout = useAuthStore((state) => state.userLogout); // ✅ Get the logout function

  const userLinks = [
    { link: "/my-account", label: "My Account", icon: <User /> },
    { link: "/wishlist", label: "Wishlist", icon: <Heart /> },
    { link: "/my-orders", label: "My Orders", icon: <ListOrdered /> },
  ];

  const navlinks = [
    { link: "/", label: "Home", icon: <Home /> },
    { link: "/shop", label: "Shop", icon: <Store /> },
    { link: "/about", label: "About Us", icon: <Text /> },
  ];

  const handleLogout = async () => {
    const response = await userLogout();
    if (response.success) {
      toast.success("Logged out successfully");
      router.push("/");
    } else {
      toast.error("Logout failed");
    }
    setOpen(false); // ✅ Close the drawer
  };

  return (
    <div className="lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger onClick={() => setOpen(true)}>
          <Menu className="mt-2" size={25} />
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetDescription>
              <ul className="space-y-1 text-start text-lg p-2">
                {[...navlinks, ...userLinks].map((link) => (
                  <Link
                    key={link.link}
                    href={link.link}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center gap-2 p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-800",
                      pathname === link.link && "bg-gray-200 dark:bg-gray-800"
                    )}
                  >
                    {link.icon} {link.label}
                  </Link>
                ))}
                <Separator className="!my-2" />
                {user?._id && (
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 p-2 bg-transparent hover:opacity-50 w-full"
                  >
                    <LogOut />
                    Logout
                  </button>
                )}
              </ul>
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileHeader;
