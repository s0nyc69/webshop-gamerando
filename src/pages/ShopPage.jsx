import { useRef, useState } from "react";

import products from "../data/products.json";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const searchRef = useRef();

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex flex-col min-h-screen">
      <section id="shop">
        <div className="p-8 flex-1">
          <div className="relative rounded-xl border-1 border-blue-500 hover:border-orange-400 overflow-hidden mb-4">
            <input
              ref={searchRef}
              className="w-full p-2 text-slate-900 rounded-xl"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Produkte durchsuchen"
              id="search"
            />
            <span
              className="pointer absolute top-1 right-1 text-slate-900 px-4 py-2 translate-x-1 -translate-y-1"
              onClick={() => {
                setSearch("");
                searchRef.current.focus();
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            </span>
          </div>
          <h1 className="text-3xl font-bold mb-8">Shop Our Products</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
