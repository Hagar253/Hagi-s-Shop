"use client";

import { useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { Product } from "@/types/product";

export default function AddToCartButton({ product, className = "" }: { product: Product; className?: string }) {
  const addToCart = useCartStore((state) => state.addToCart);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
    });

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={isAdded}
      className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-black tracking-widest text-[10px] transition-all duration-300 ${
        isAdded 
          ? "bg-green-600 text-white scale-95" 
          : "bg-[#C2410C] text-white hover:bg-[#78350F] active:scale-95"
      } ${className}`}
    >
      {isAdded ? (
        <>
          <Check size={14} strokeWidth={3} />
          Added to Cart!
        </>
      ) : (
        <>
          <ShoppingCart size={14} strokeWidth={3} />
          Add to Cart
        </>
      )}
    </button>
  );
}