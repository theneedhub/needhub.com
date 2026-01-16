import React, { useEffect } from "react";
import { Button } from "../ui/button";
import { Minus, Plus } from "lucide-react";
interface ProductQuantityChangeProps {
  quantity: number;
  setQuantity: (qty: number) => void;
  maxQuantity: number;
}
const ProductQuantityChange = ({
  quantity,
  setQuantity,
  maxQuantity,
}: ProductQuantityChangeProps) => {
  useEffect(() => {
    setQuantity(1); // Reset quantity to 1 when the component mounts
  }, [setQuantity]);

  return (
    <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-200 dark:bg-slate-700">
      <Button
        disabled={quantity === 1}
        onClick={() => setQuantity(quantity - 1)}
        className="p-4 rounded-full"
        variant={"outline"}
      >
        <Minus />
      </Button>
      <p className="text-lg font-semibold">{quantity}</p>
      <Button
        onClick={() => setQuantity(quantity + 1)}
        className="p-4 rounded-full"
        variant={"outline"}
        disabled={quantity === maxQuantity || maxQuantity <= 1}
      >
        <Plus />
      </Button>
    </div>
  );
};

export default ProductQuantityChange;
