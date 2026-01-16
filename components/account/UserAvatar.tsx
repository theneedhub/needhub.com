import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuthStore } from "@/app/store/useAuthStore";

const UserAvatar = () => {
  const { user } = useAuthStore();
  return (
    <div className="flex items-center gap-2">
      <Avatar>
        <AvatarImage
          src={
            user.logo
              ? user.logo
              : "https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png"
          }
        />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div>
        <h2 className="font-semibold text-lg">Welcome,</h2>
        <p className="-mt-1">{user.name}</p>
      </div>
    </div>
  );
};

export default UserAvatar;
