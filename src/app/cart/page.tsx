'use client';

import { useCartStore } from "@/store/cartStore";
import { Trash2, Plus, Minus, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
  const {
    items,
    removeFromCart,
    increaseQty,
    decreaseQty,
    clearCart,
    getTotal,
  } = useCartStore();

  // If there are no items in the cart 
  if (items.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center h-screen p-6 text-center">
        <img src="/empty-cart.png" alt="Empty Cart" className="w-32 h-32 mb-6 opacity-80"/>
        <h2 className="text-3xl font-black text-[#451A03] tracking-tighter mb-4">
          Your cart is empty
        </h2>
        <Link href="/products" className="bg-[#C2410C] text-white px-8 py-4 rounded-2xl font-black tracking-widest text-xs hover:bg-[#78350F] transition-all active:scale-95">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFBF0] pt-24 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-4xl font-black text-[#451A03] tracking-tighter">
            Your Cart <span className="text-[#D97706] ml-2 text-2xl">({items.length})</span>
          </h1>
          <button onClick={clearCart} className="text-[10px] font-black tracking-[0.2em] text-red-500 hover:text-red-700 transition">
            Clear All
          </button>
        </div>

        {/* List of items in cart */}
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex flex-col sm:flex-row items-center justify-between bg-white p-6 rounded-[2rem] border-2 border-[#FEF3C7] shadow-sm gap-6">
              <div className="flex items-center gap-6 flex-1 w-full">
                <div className="bg-[#FFFBF0] p-3 rounded-2xl w-24 h-24 flex shrink-0 items-center justify-center">
                  <img src={item.image} alt={item.title} className="w-full h-full object-contain mix-blend-multiply"/>
                </div>
                <div className="flex-1">
                  <h2 className="font-black text-[#451A03] text-lg leading-tight line-clamp-1">
                    {item.title}
                  </h2>
                  <p className="text-[#D97706] font-bold text-sm tracking-wide mt-1">
                    ${item.price}
                  </p>
                </div>
              </div>

              {/* Items count */}
              <div className="flex items-center gap-4 bg-[#FFFBF0] p-2 rounded-xl border border-[#FEF3C7]">
                <button onClick={() => decreaseQty(item.id)} className="w-8 h-8 flex items-center justify-center bg-white rounded-lg text-[#78350F] hover:bg-[#C2410C] hover:text-white transition shadow-sm">
                  <Minus size={14} strokeWidth={3} />
                </button>

                <span className="font-black text-[#451A03] w-6 text-center">{item.quantity}</span>

                <button onClick={() => increaseQty(item.id)} className="w-8 h-8 flex items-center justify-center bg-white rounded-lg text-[#78350F] hover:bg-[#C2410C] hover:text-white transition shadow-sm">
                  <Plus size={14} strokeWidth={3} />
                </button>
              </div>

              {/* Total of items and remove button */}
              <div className="flex items-center gap-6 justify-between sm:justify-end w-full sm:w-auto">
                <div className="text-xl font-black text-[#451A03]">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Estimated total */}
        <div className="mt-12 bg-[#451A03] p-10 rounded-[2.5rem] text-white flex flex-col md:flex-row justify-between items-center gap-8 shadow-xl">
          <div>
            <p className="text-[#FEF3C7] text-xs font-black tracking-[0.3em] mb-1">Estimated Total</p>
            <div className="text-5xl font-black tracking-tighter">
              ${getTotal().toFixed(2)}
            </div>
          </div>
          
          <button className="w-full md:w-auto px-12 py-5 bg-[#C2410C] text-white rounded-2xl font-black tracking-[0.2em] text-sm hover:bg-white hover:text-[#C2410C] transition-all transform active:scale-95 shadow-lg">
            Checkout Now
          </button>
        </div>

        <Link href="/products" className="mt-8 flex items-center justify-center gap-2 text-[#78350F] font-black text-xs tracking-widest hover:opacity-70 transition">
          <ArrowLeft size={16} /> Continue Browsing
        </Link>
      </div>
    </div>
  );
}