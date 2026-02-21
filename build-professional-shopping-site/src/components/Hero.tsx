import { useState, useEffect } from "react";

const slides = [
  {
    badge: "New Collection 2025",
    title: "Discover Premium",
    highlight: "Electronics",
    subtitle: "Cutting-edge gadgets designed for the modern lifestyle. Shop the latest in tech innovation.",
    cta: "Shop Electronics",
    bg: "from-violet-950 via-indigo-900 to-purple-900",
    accent: "from-violet-400 to-indigo-400",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=700&h=500&fit=crop",
    stat1: { label: "Products", value: "5,000+" },
    stat2: { label: "Brands", value: "200+" },
  },
  {
    badge: "Summer Fashion Drop",
    title: "Elevate Your",
    highlight: "Style",
    subtitle: "Explore handpicked fashion pieces that define modern elegance. Luxury made accessible.",
    cta: "Shop Fashion",
    bg: "from-rose-950 via-pink-900 to-rose-900",
    accent: "from-rose-400 to-pink-400",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700&h=500&fit=crop",
    stat1: { label: "Styles", value: "2,500+" },
    stat2: { label: "Designers", value: "80+" },
  },
  {
    badge: "Home & Lifestyle",
    title: "Transform Your",
    highlight: "Living Space",
    subtitle: "Curated home essentials that blend beauty with function. Create a space you'll love.",
    cta: "Shop Home",
    bg: "from-amber-950 via-orange-900 to-amber-900",
    accent: "from-amber-400 to-orange-400",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&h=500&fit=crop",
    stat1: { label: "Items", value: "3,200+" },
    stat2: { label: "Happy Homes", value: "50K+" },
  },
];

export function Hero({ onShopNow }: { onShopNow: (cat: string) => void }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent(p => (p + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  const slide = slides[current];

  return (
    <section className={`relative bg-gradient-to-br ${slide.bg} transition-all duration-700 overflow-hidden`}>
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="space-y-6 text-white">
            <span className={`inline-block text-xs font-semibold tracking-widest uppercase bg-gradient-to-r ${slide.accent} bg-clip-text text-transparent border border-white/20 px-4 py-1.5 rounded-full backdrop-blur-sm bg-white/5`}>
              {slide.badge}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              {slide.title}{" "}
              <span className={`bg-gradient-to-r ${slide.accent} bg-clip-text text-transparent`}>
                {slide.highlight}
              </span>
            </h1>
            <p className="text-white/70 text-lg max-w-md leading-relaxed">
              {slide.subtitle}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => onShopNow(slide.highlight.split(" ")[0])}
                className="bg-white text-gray-900 px-8 py-3.5 rounded-full font-bold text-sm hover:shadow-lg hover:scale-105 transition-all"
              >
                {slide.cta}
              </button>
              <button className="border border-white/30 text-white px-8 py-3.5 rounded-full font-medium text-sm hover:bg-white/10 transition-all">
                View Lookbook
              </button>
            </div>
            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div>
                <p className="text-2xl font-bold text-white">{slide.stat1.value}</p>
                <p className="text-white/50 text-sm">{slide.stat1.label}</p>
              </div>
              <div className="w-px bg-white/20" />
              <div>
                <p className="text-2xl font-bold text-white">{slide.stat2.value}</p>
                <p className="text-white/50 text-sm">{slide.stat2.label}</p>
              </div>
              <div className="w-px bg-white/20" />
              <div>
                <p className="text-2xl font-bold text-white">4.9★</p>
                <p className="text-white/50 text-sm">Avg Rating</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 bg-white/10 rounded-3xl blur-2xl scale-110" />
            <img
              src={slide.image}
              alt={slide.highlight}
              className="relative rounded-3xl object-cover w-full max-w-md h-72 sm:h-96 shadow-2xl ring-1 ring-white/20"
            />
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-500">Verified Quality</p>
                <p className="text-sm font-bold text-gray-900">100% Authentic</p>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 bg-white rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3">
              <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-500">Free Delivery</p>
                <p className="text-sm font-bold text-gray-900">Orders $100+</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 pb-6">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all ${i === current ? "w-6 h-2 bg-white" : "w-2 h-2 bg-white/40"}`}
          />
        ))}
      </div>
    </section>
  );
}
