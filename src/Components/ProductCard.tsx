import Link from "next/link";
import { Product } from "@/types/product";
import AddToCartButton from "@/Components/AddToCartButton";

export default function ProductCard({ product }: { product: Product }) {

  return (
    <div className="bg-white rounded-[2rem] p-5 shadow-sm hover:shadow-xl transition-all border border-[#FEF3C7] group flex flex-col">
      <div className="bg-[#FFF9F0] rounded-[1.5rem] overflow-hidden mb-4 relative aspect-square flex items-center justify-center p-4">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      <h2 className="font-black text-[#451A03] line-clamp-1 text-sm">{product.title}</h2>
      <p className="text-xs font-bold text-[#D97706] mb-2 tracking-widest">{product.category}</p>
      
      <div className="mt-auto pt-4 flex items-center justify-between">
        <span className="text-xl font-black text-[#78350F]">${product.price}</span>
        <Link
          href={`/products/${product.id}`}
          className="bg-[#FBBF24] hover:bg-[#F59E0B] text-[#78350F] px-4 py-2 rounded-xl font-bold text-xs transition-colors"
        >
          View
        </Link>
      </div>
      {/* Add to cart button */}
      <AddToCartButton product={product} className="mt-4 w-full" />
    </div>
  );
}
