import { useState } from "react";
import { Product } from "@/data/products";
import { cn } from "@/utils/cn";

type Props = {
  product: Product;
  onAddToCart: (product: Product) => void;
  onWishlist: (product: Product) => void;
  isWishlisted: boolean;
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(star => (
        <svg
          key={star}
          className={cn("w-3.5 h-3.5", star <= Math.round(rating) ? "text-amber-400" : "text-gray-200")}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function ProductCard({ product, onAddToCart, onWishlist, isWishlisted }: Props) {
  const [selectedColor, setSelectedColor] = useState(0);
  const [added, setAdded] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-gray-50 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className={cn(
            "w-full h-full object-cover transition-transform duration-500",
            hovered ? "scale-110" : "scale-100"
          )}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className={cn(
              "text-xs font-bold px-2.5 py-1 rounded-full",
              product.badge === "Sale" ? "bg-red-500 text-white" :
              product.badge === "New" ? "bg-blue-500 text-white" :
              product.badge === "Best Seller" ? "bg-amber-500 text-white" :
              "bg-violet-600 text-white"
            )}>
              {product.badge}
            </span>
          )}
          {discount && (
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-green-500 text-white">
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={() => onWishlist(product)}
          className={cn(
            "absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-md",
            isWishlisted ? "bg-red-500 text-white scale-110" : "bg-white text-gray-400 hover:text-red-500 hover:scale-110"
          )}
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill={isWishlisted ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </button>

        {/* Quick add overlay */}
        <div className={cn(
          "absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm py-3 px-4 transition-all duration-300",
          hovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
        )}>
          <button
            onClick={handleAddToCart}
            className={cn(
              "w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-200",
              added
                ? "bg-green-500 text-white"
                : "bg-gray-900 text-white hover:bg-violet-600"
            )}
          >
            {added ? "✓ Added to Cart" : "Add to Cart"}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <p className="text-xs font-medium text-violet-600 uppercase tracking-wide">{product.category}</p>
        <h3 className="text-sm font-semibold text-gray-900 leading-snug line-clamp-2">{product.name}</h3>
        <p className="text-xs text-gray-400 line-clamp-2">{product.description}</p>

        {/* Rating */}
        <div className="flex items-center gap-1.5">
          <StarRating rating={product.rating} />
          <span className="text-xs font-semibold text-gray-700">{product.rating}</span>
          <span className="text-xs text-gray-400">({product.reviews.toLocaleString()})</span>
        </div>

        {/* Colors */}
        <div className="flex items-center gap-1.5">
          {product.colors.map((color, i) => (
            <button
              key={i}
              onClick={() => setSelectedColor(i)}
              className={cn(
                "w-4 h-4 rounded-full border-2 transition-all",
                selectedColor === i ? "border-violet-500 scale-125" : "border-transparent"
              )}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mt-auto pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-extrabold text-gray-900">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className={cn(
              "p-2 rounded-xl transition-all",
              added ? "bg-green-500 text-white" : "bg-violet-50 text-violet-600 hover:bg-violet-600 hover:text-white"
            )}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
