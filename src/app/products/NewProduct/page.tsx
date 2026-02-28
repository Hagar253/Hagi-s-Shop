"use client";

import { useEffect, useState } from "react";

export default function NewProductPage() {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [image, setImage] = useState("");

    const [categories, setCategories] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch Categories for the dropdown
    useEffect(() => {
        async function fetchCategories() {
            const res = await fetch("https://fakestoreapi.com/products/categories");
            const data = await res.json();
            setCategories(data);
        }
        fetchCategories();
    }, []);

    // Handle Submition: Validation and POST
    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault(); 
        setError("");
        setSuccess("");

        // Validation 
        if (!title || !description || !price || !category || !image) {
            setError("Please fill all fields.");
            return;
        }

        if (Number(price) <= 0) {
            setError("Price must be a positive number.");
            return;
        }

        try {

            setLoading(true);

            const res = await fetch("https://fakestoreapi.com/products", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title,
                    description,
                    price: Number(price),
                    category,
                    image,
                }),
            });

            if (!res.ok) {
                throw new Error("Failed to create product.");
            }

            setSuccess("Product created successfully!");
            // Clear form
            setTitle("");
            setDescription("");
            setPrice("");
            setCategory("");
            setImage("");
        } catch (err) {
            setError("Something went wrong while creating the product.");
        } finally {
            setLoading(false);
        }
    }


    return (
        <div className="max-w-3xl mx-auto p-6">
            <h1 className="text-[#451A03] text-3xl font-bold mb-6">Create New Product</h1>

            {error && <p className="text-red-500 mb-4">{error}</p>}
            {success && <p className="text-green-500 mb-4">{success}</p>}

            {/* Build the form UI */}
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} className="border border-gray-300 rounded-md p-2" />

                <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="border border-gray-300 rounded-md p-2" />

                <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} className="border border-gray-300 rounded-md p-2" />

                <select value={category} onChange={(e) => setCategory(e.target.value)} className="border border-gray-300 rounded-md p-2">
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>

                <input type="text" placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} className="border border-gray-300 rounded-md p-2" />

                <button type="submit" disabled={loading} className="bg-[#C2410C] text-white px-4 py-2 rounded-md hover:bg-gray-800 transition">
                    {loading ? ( <img src="/loadingbutton.gif" alt="loading" className="w-10 h-10 mx-auto" /> ) : ("Create Product")}
                </button>
            </form>
        </div>

    );
}