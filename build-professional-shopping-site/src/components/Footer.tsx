const links = {
  Shop: ["Electronics", "Fashion", "Home & Living", "Sports", "Beauty", "New Arrivals"],
  Company: ["About Us", "Careers", "Press", "Sustainability", "Investors"],
  Support: ["FAQ", "Shipping Policy", "Return Policy", "Track Order", "Contact Us"],
};

export function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      {/* Newsletter */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-white text-xl font-bold">Stay in the loop</h3>
              <p className="text-gray-400 text-sm mt-1">Get exclusive deals, new arrivals & style inspiration.</p>
            </div>
            <form className="flex gap-2 w-full md:max-w-sm" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              <button type="submit" className="bg-violet-600 hover:bg-violet-500 text-white px-5 py-3 rounded-xl text-sm font-semibold transition whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
                </svg>
              </div>
              <span className="text-white font-bold text-lg">Luxe<span className="text-violet-400">Shop</span></span>
            </div>
            <p className="text-sm leading-relaxed">Premium shopping experience for the modern lifestyle. Quality products, exceptional service.</p>
            <div className="flex gap-3">
              {["twitter", "instagram", "facebook", "youtube"].map(s => (
                <button key={s} className="w-9 h-9 bg-gray-800 hover:bg-violet-600 rounded-lg flex items-center justify-center transition-colors">
                  <span className="text-xs text-gray-400 hover:text-white capitalize">{s[0].toUpperCase()}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-white font-semibold text-sm mb-4">{heading}</h4>
              <ul className="space-y-2.5">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-sm hover:text-violet-400 transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-gray-500">© 2025 LuxeShop. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(t => (
              <a key={t} href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">{t}</a>
            ))}
          </div>
          {/* Payment icons */}
          <div className="flex items-center gap-2">
            {["VISA", "MC", "AMEX", "PayPal"].map(p => (
              <span key={p} className="px-2 py-1 bg-gray-800 text-gray-400 text-xs rounded font-mono">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
