"use client";
import { useEffect, useState } from "react";
import { getProducts } from "@/services/product.service";
import { Product } from "@/types/product";
import ProductCard from "@/Components/ProductCard";
import { useProducts } from "@/context/ProductContext";

export default function ProductsPage() {
  const { products, setProducts } = useProducts();
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filters and sorting
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [priceSort, setPriceSort] = useState<"none" | "asc" | "desc">("none");

  // Pagination 
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10; 

  // Fetch products
  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
        setFilteredProducts(data);
      } catch (err) {
        setError("Failed to load products. Please try again.");
      } finally { 
        setLoading(false); 
      }
    }
    fetchProducts();
  }, []);

  // Apply Filtering
  useEffect(() => {
    let temp = [...products];

    if (categoryFilter !== "all") {
      temp = temp.filter(p => p.category === categoryFilter);
    }

    if (priceSort === "asc") {
      temp.sort((a, b) => a.price - b.price);
    } else if (priceSort === "desc") {
      temp.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(temp);
    setCurrentPage(1); // Reset to page 1 when filters change
  }, [categoryFilter, priceSort, products]);

  // Pagination 
  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <img
          src="/loading.gif"
          alt="Loading"
          className="w-40 h-40 mb-4"
        />
        <p className="text-gray-700 text-lg">Loading products</p>
      </div>
    );

    if (error)
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <img
          src="/error.png"
          alt="Error"
          className="w-40 h-40 mb-4"
        />
        <p className="text-center text-gray-700 text-lg">
          Something went wrong. Please refresh.
        </p>
      </div>
  );

  if (!filteredProducts.length) {
    return <p className="text-center mt-10 text-gray-600">No products found</p>;
  }

  const categories = ["all", "men's clothing", "women's clothing", "electronics", "jewelery"];

  return (
    <div className="min-h-screen bg-[#FFFBF0] pb-20">
      
      {/* Hero banner */}
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <div className="w-full bg-[#FFD8A8] rounded-[2.5rem] relative overflow-hidden group">
          <img
            src="/hero2.png" 
            alt="hero banner"
            className="w-full h-auto block transform scale-100 group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-12 flex flex-col md:flex-row gap-10">
        
        {/* Sidebar Categories */}
        <aside className="w-full md:w-64 space-y-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`w-full text-left px-6 py-4 rounded-2xl font-black text-xs tracking-wider transition-all border-2 ${
                categoryFilter === cat 
                ? "bg-[#C2410C] text-white border-[#C2410C] shadow-lg -translate-y-1" 
                : "bg-white text-[#78350F] border-transparent hover:border-[#FDE68A] hover:bg-[#FEF3C7]"
              }`}
            >
              {cat.replace("'", "")}
            </button>
          ))}
        </aside>

        {/* Content */}
        <main className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-end mb-8 gap-4">
            <h1 className="text-5xl font-black text-[#451A03] tracking-tighter">
              {categoryFilter === 'all' ? 'Coats' : categoryFilter}
            </h1>
            
            {/* Sort by price dropdown */}
            <select 
              value={priceSort}
              onChange={(e) => setPriceSort(e.target.value as "none" | "asc" | "desc")}
              className="bg-white border-2 border-[#FEF3C7] rounded-xl px-6 py-3 font-bold text-[#78350F] appearance-none cursor-pointer hover:bg-[#FEF3C7] transition-colors outline-none"
            >
              <option value="none">Sort by Price</option>
              <option value="asc">Low to High</option>
              <option value="desc">High to Low</option>
            </select>
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-12 gap-3">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  onClick={() => {
                    setCurrentPage(num);
                    window.scrollTo({ top: 400, behavior: 'smooth' });
                  }}
                  className={`w-12 h-12 flex items-center justify-center rounded-xl font-black transition-all ${
                    currentPage === num
                      ? "bg-[#78350F] text-white scale-110 shadow-md"
                      : "bg-white text-[#78350F] hover:bg-[#FEF3C7] border-2 border-[#FEF3C7]"
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}