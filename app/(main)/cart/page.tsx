"use client";

import { cartStore } from "@/app/store/cartStore";
import { useAuthStore } from "@/app/store/useAuthStore";
import CartPageOne from "@/components/pages/cart-pages/CartPageOne";
import React, { useEffect } from "react";

const CartPage = () => {
  const { allCarts, getCartsByUserId } = cartStore();
  const { user } = useAuthStore();

  useEffect(() => {
    if (user?._id) {
      getCartsByUserId(user?._id);
    }
  }, [getCartsByUserId, user?._id]);

  if (!user) return <div>Loading...</div>;

  return (
    <div>
      <CartPageOne cartList={allCarts} />
    </div>
  );
};

export default CartPage;
