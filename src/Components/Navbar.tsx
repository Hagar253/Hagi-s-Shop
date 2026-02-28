"use client";

import Link from "next/link";
import { PlusCircle, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

export default function Navbar() {
  const count = useCartStore((state) => state.getCount());

  return (
    <nav className="bg-[#FFFBF0]/90 backdrop-blur-md border-b border-[#FEF3C7] px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      {/* Logo */}
      <Link href="/products" className="text-2xl font-black text-[#451A03] tracking-tighter shrink-0">
        Hagi&apos;s Shop
      </Link>

      <div className="flex items-center gap-3">
        {/* Add product */}
        <Link href="/products/NewProduct" className="group flex items-center gap-2 px-3 py-2 hover:bg-white/50 rounded-xl transition-all">
          <PlusCircle size={20} className="text-[#D97706] group-hover:rotate-90 transition-transform duration-300" />
          <span className="hidden sm:inline font-black text-[10px] tracking-widest text-[#78350F]">
            Add Product
          </span>
        </Link>

        {/* Cart */}
        <Link href="/cart" className="relative flex items-center justify-center p-2 group">
          <div className="bg-white border-2 border-[#FEF3C7] p-2 rounded-full shadow-sm group-hover:bg-[#C2410C] group-hover:border-[#C2410C] transition-all">
            <ShoppingBag size={18} className="text-[#78350F] group-hover:text-white transition-colors"/>
          </div>
          
          {count > 0 && (
            <span className="absolute top-1 right-1 bg-[#C2410C] text-white text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full border border-white shadow-sm pointer-events-none">
              {count}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}