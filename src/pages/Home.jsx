import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../services/api";
import ProductCard from "../components/ProductCard";

export default function Home() {

  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  const categories = [
    "All",
    "Cars",
    "Bikes",
    "Trucks",
    "Luxury",
    "Spare Parts",
  ];

  /* ================= LOAD PRODUCTS ================= */
  const loadProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.log("Error loading products:", err);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  /* ================= FILTER SYSTEM ================= */
  useEffect(() => {

    let data = [...products];

    const query = searchQuery?.toLowerCase().trim();

    /* ================= GLOBAL SEARCH ================= */
    if (query) {

      data = data.filter((p) => {

        const text = `
          ${p.title || ""}
          ${p.category || ""}
          ${p.brand || ""}
          ${p.description || ""}
          ${p.model || ""}
          ${p.price || ""}
        `.toLowerCase();

        return text.includes(query);
      });

    } 
    /* ================= CATEGORY FILTER ================= */
    else if (selectedCategory !== "All") {

      data = data.filter(
        (p) =>
          p.category?.trim().toLowerCase() ===
          selectedCategory.trim().toLowerCase()
      );
    }

    setFiltered(data);

  }, [products, selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white flex">

      {/* ================= SIDEBAR ================= */}
      <aside className="w-64 bg-[#111827] p-4 h-screen sticky top-0">

        <h2 className="text-[#00D1FF] text-xl mb-4">
          Categories
        </h2>

        <div className="flex flex-col gap-3">

          {categories.map((c, i) => (
            <button
              key={i}
              onClick={() => setSelectedCategory(c)}
              className={`text-left px-2 py-1 rounded transition
                ${
                  selectedCategory === c
                    ? "bg-[#00D1FF] text-black"
                    : "hover:bg-[#0B0F1A] hover:text-[#00D1FF]"
                }`}
            >
              {c}
            </button>
          ))}

        </div>

      </aside>

      {/* ================= MAIN ================= */}
      <main className="flex-1 p-4 overflow-hidden">

        {/* HEADER */}
        <h1 className="text-3xl text-[#00D1FF] mb-4">
          PrimeMart Marketplace 🚗
        </h1>

        {/* ================= CATEGORY SCROLL ================= */}
        <div className="relative overflow-hidden bg-[#111827] p-3 mb-6 rounded">

          <div className="flex gap-6 animate-scroll">

            {[...categories, ...categories].map((c, i) => (
              <div
                key={i}
                onClick={() => setSelectedCategory(c)}
                className={`min-w-[140px] text-center px-4 py-2 rounded-lg border cursor-pointer transition
                  ${
                    selectedCategory === c
                      ? "bg-[#00D1FF] text-black border-[#00D1FF]"
                      : "bg-[#0B0F1A] border-gray-700 hover:bg-[#00D1FF] hover:text-black"
                  }`}
              >
                {c}
              </div>
            ))}

          </div>

        </div>

        {/* ================= PRODUCTS GRID ================= */}
        <div className="grid grid-cols-3 gap-4">

          {filtered.length === 0 ? (
            <div className="col-span-3 text-center py-20">
              <h2 className="text-2xl text-gray-400 mb-2">
                No Products Found
              </h2>
              <p className="text-gray-500">
                Try changing category or search
              </p>
            </div>
          ) : (
            filtered.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))
          )}

        </div>

      </main>

      {/* ================= SCROLL ANIMATION ================= */}
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }

          .animate-scroll {
            display: flex;
            animation: scroll 25s linear infinite;
          }

          .animate-scroll:hover {
            animation-play-state: paused;
          }
        `}
      </style>

    </div>
  );
}