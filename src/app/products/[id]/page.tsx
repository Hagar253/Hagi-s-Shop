"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Product } from "@/types/product";
import { ArrowLeft } from "lucide-react";
import AddToCartButton from "@/Components/AddToCartButton";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProduct() {
      try {
        if (!id) return;
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) throw new Error("Failed to fetch product");
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error(err);
        setError("Oops, something went wrong.");
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen bg-[#FFFBF0]">
        <img src="/loading.gif" alt="Loading" className="w-40 h-40" />
      </div>
    );

  if (error)
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-[#FFFBF0]" >
        <img src="/error.png" alt="Error" className="w-40 h-40 mb-4" />
        <p className="text-lg text-[#78350F] font-bold">Oops, something went wrong. Please refresh.</p>
        <button
          onClick={() => router.refresh()}
          className="mt-4 px-6 py-2 bg-[#C2410C] text-white rounded-xl font-bold hover:bg-[#78350F] transition"
        >
          Try Again
        </button>
      </div>
    );

  if (!product) return null;

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto relative mt-20">
        {/* Back Button */}
        <button onClick={() => router.push("/products")} className="absolute top-6 left-6 group flex items-center justify-center w-12 h-12 bg-[#78350F] text-white rounded-full transition-all duration-300 shadow-md z-10">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
        </button>

        <div className="grid md:grid-cols-2 gap-10 items-center bg-white p-8 rounded-[2.5rem] border-2 border-[#FEF3C7] shadow-sm">
          {/* Image */}
          <div className="flex justify-center bg-[#FFFBF0] rounded-3xl p-6">
            <img src={product.image} alt={product.title} className="w-80 h-80 object-contain"/>
          </div>

          {/* Details */}
          <div>
            <h1 className="text-4xl font-black text-[#451A03] mb-4 tracking-tighter">
              {product.title}
            </h1>

            <p className="text-[#D97706] font-bold mb-3 capitalize tracking-widest text-sm">
              {product.category}
            </p>

            <p className="text-[#78350F] mb-8 leading-relaxed opacity-80">
              {product.description}
            </p>

            <p className="text-4xl font-black text-[#451A03]">
              ${product.price}
            </p>
            
            {/* Add to card button */}
            <AddToCartButton product={product} className="flex-1 max-w-[200px] mt-10" />
          </div>
        </div>
      </div>
    </div>
  );
}