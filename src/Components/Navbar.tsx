"use client";

import Link from "next/link";
import { PlusCircle } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-[#FFFBF0] border-b border-[#FEF3C7] px-6 py-5 flex justify-between items-center sticky top-0 z-50">
      <Link href="/products" className="text-3xl font-black text-[#451A03] tracking-tighter ">
        Hagi&apos;s Shop
      </Link>

      <div className="flex items-center gap-6 text-[#78350F]">
        <Link
          href="/products/NewProduct"
          className="flex items-center gap-2 font-black text-xs tracking-widest hover:text-[#C2410C] transition-colors"
        >
          <PlusCircle size={20} className="text-[#F59E0B]" />
          <span className="hidden sm:inline">Add Product</span>
        </Link>

        
      </div>
    </nav>
  );
}