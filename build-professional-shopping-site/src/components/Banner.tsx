export function Banner() {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Big Card */}
          <div className="md:col-span-2 relative rounded-3xl overflow-hidden h-64 md:h-72 group cursor-pointer">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&h=500&fit=crop"
              alt="Summer Sale"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-center px-8">
              <span className="text-amber-400 text-xs font-bold tracking-widest uppercase mb-2">Limited Time</span>
              <h3 className="text-white text-3xl font-extrabold leading-tight">Summer Sale<br />Up to 50% Off</h3>
              <button className="mt-4 inline-flex items-center gap-2 bg-white text-gray-900 px-5 py-2.5 rounded-full text-sm font-bold hover:bg-amber-400 transition-colors w-fit">
                Shop Now
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
            </div>
          </div>

          {/* Two Small Cards */}
          <div className="flex flex-col gap-5">
            <div className="relative rounded-3xl overflow-hidden h-32 group cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&h=250&fit=crop"
                alt="New Tech"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center px-6">
                <span className="text-indigo-300 text-xs font-semibold">New Arrivals</span>
                <h4 className="text-white font-bold text-lg leading-tight">Tech Gadgets</h4>
              </div>
            </div>
            <div className="relative rounded-3xl overflow-hidden h-32 group cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=500&h=250&fit=crop"
                alt="Fashion"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-rose-900/80 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center px-6">
                <span className="text-rose-300 text-xs font-semibold">Trending</span>
                <h4 className="text-white font-bold text-lg leading-tight">Fashion Picks</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
