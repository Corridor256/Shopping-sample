import { useState, useMemo } from "react";
import { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { cn } from "@/utils/cn";

type Props = {
  products: Product[];
  onAddToCart: (p: Product) => void;
  onWishlist: (p: Product) => void;
  wishlisted: number[];
  searchQuery: string;
  activeCategory: string;
};

type SortOption = "featured" | "price-asc" | "price-desc" | "rating" | "reviews";

export function ProductGrid({ products, onAddToCart, onWishlist, wishlisted, searchQuery, activeCategory }: Props) {
  const [sort, setSort] = useState<SortOption>("featured");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);

  const filtered = useMemo(() => {
    let list = [...products];

    if (activeCategory !== "All") {
      list = list.filter(p => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sort) {
      case "price-asc": return list.sort((a, b) => a.price - b.price);
      case "price-desc": return list.sort((a, b) => b.price - a.price);
      case "rating": return list.sort((a, b) => b.rating - a.rating);
      case "reviews": return list.sort((a, b) => b.reviews - a.reviews);
      default: return list;
    }
  }, [products, activeCategory, searchQuery, sort, priceRange]);

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {activeCategory === "All" ? "All Products" : activeCategory}
            </h2>
            <p className="text-gray-400 text-sm mt-1">{filtered.length} products found</p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {/* Price Range */}
            <div className="flex items-center gap-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-xl px-3 py-2">
              <span className="text-xs font-medium text-gray-500">Max $</span>
              <input
                type="range"
                min={0}
                max={500}
                step={25}
                value={priceRange[1]}
                onChange={e => setPriceRange([priceRange[0], +e.target.value])}
                className="w-24 accent-violet-600"
              />
              <span className="text-xs font-semibold text-gray-700 w-8">{priceRange[1]}</span>
            </div>

            {/* Sort */}
            <select
              value={sort}
              onChange={e => setSort(e.target.value as SortOption)}
              className="text-sm border border-gray-200 rounded-xl px-3 py-2.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-500 cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Best Rated</option>
              <option value="reviews">Most Reviewed</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>
            <p className="text-lg font-semibold text-gray-700">No products found</p>
            <p className="text-gray-400 text-sm">Try adjusting your filters or search terms</p>
          </div>
        ) : (
          <div className={cn("grid gap-5", "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4")}>
            {filtered.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onWishlist={onWishlist}
                isWishlisted={wishlisted.includes(product.id)}
              />
            ))}
          </div>
        )}

        {/* Load More */}
        {filtered.length > 0 && (
          <div className="flex justify-center mt-10">
            <button className="px-8 py-3 border-2 border-violet-600 text-violet-600 font-semibold rounded-full hover:bg-violet-600 hover:text-white transition-all text-sm">
              Load More Products
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
