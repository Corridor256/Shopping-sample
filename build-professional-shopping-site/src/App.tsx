import { useState, useCallback } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Banner } from "./components/Banner";
import { ProductGrid } from "./components/ProductGrid";
import { Testimonials } from "./components/Testimonials";
import { Footer } from "./components/Footer";
import { Cart, CartItem } from "./components/Cart";
import { products, categories, Product } from "./data/products";

export function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlisted, setWishlisted] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [toast, setToast] = useState<{ msg: string; visible: boolean }>({ msg: "", visible: false });

  const showToast = useCallback((msg: string) => {
    setToast({ msg, visible: true });
    setTimeout(() => setToast({ msg: "", visible: false }), 2500);
  }, []);

  const handleAddToCart = useCallback((product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) {
        return prev.map(i =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`${product.name} added to cart!`);
  }, [showToast]);

  const handleRemoveFromCart = useCallback((id: number) => {
    setCartItems(prev => prev.filter(i => i.product.id !== id));
  }, []);

  const handleUpdateQty = useCallback((id: number, qty: number) => {
    if (qty <= 0) {
      handleRemoveFromCart(id);
    } else {
      setCartItems(prev =>
        prev.map(i => i.product.id === id ? { ...i, quantity: qty } : i)
      );
    }
  }, [handleRemoveFromCart]);

  const handleWishlist = useCallback((product: Product) => {
    setWishlisted(prev => {
      if (prev.includes(product.id)) {
        showToast(`${product.name} removed from wishlist`);
        return prev.filter(id => id !== product.id);
      }
      showToast(`${product.name} added to wishlist!`);
      return [...prev, product.id];
    });
  }, [showToast]);

  const handleShopNow = useCallback((cat: string) => {
    const matched = categories.find(c => c.toLowerCase().includes(cat.toLowerCase()));
    setActiveCategory(matched ?? "All");
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const cartCount = cartItems.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Toast Notification */}
      <div
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] transition-all duration-300 ${
          toast.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <div className="bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl text-sm font-medium flex items-center gap-2 whitespace-nowrap">
          <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {toast.msg}
        </div>
      </div>

      {/* Navbar */}
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlisted.length}
        onCartOpen={() => setCartOpen(true)}
        onSearch={setSearchQuery}
        activeCategory={activeCategory}
        categories={categories}
        onCategoryChange={setActiveCategory}
      />

      {/* Cart Drawer */}
      <Cart
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onRemove={handleRemoveFromCart}
        onUpdateQty={handleUpdateQty}
      />

      {/* Main Content */}
      <main>
        <Hero onShopNow={handleShopNow} />
        <Features />
        <Banner />
        <div id="products">
          <ProductGrid
            products={products}
            onAddToCart={handleAddToCart}
            onWishlist={handleWishlist}
            wishlisted={wishlisted}
            searchQuery={searchQuery}
            activeCategory={activeCategory}
          />
        </div>
        <Testimonials />
      </main>

      <Footer />
    </div>
  );
}
