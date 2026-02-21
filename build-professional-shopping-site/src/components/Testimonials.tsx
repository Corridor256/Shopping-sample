const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Fashion Blogger",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    text: "LuxeShop has completely transformed how I shop online. The quality of every product I've received has been exceptional. Fast shipping and beautiful packaging!",
  },
  {
    name: "Marcus Chen",
    role: "Tech Enthusiast",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    text: "I ordered the AirPods Pro Max and a smartwatch. Both arrived within 2 days and exceeded my expectations. The customer service team was incredibly helpful too.",
  },
  {
    name: "Emma Williams",
    role: "Interior Designer",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    text: "The home & living section is my go-to for curating my space. Everything is thoughtfully selected and the descriptions are spot-on. Highly recommend!",
  },
];

export function Testimonials() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-violet-600 text-sm font-semibold tracking-widest uppercase">Testimonials</span>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-2">What our customers say</h2>
          <p className="text-gray-400 mt-2 text-sm">Trusted by over 50,000 happy shoppers worldwide</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-gray-50 rounded-3xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-6">"{t.text}"</p>

              <div className="flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-10 flex flex-wrap justify-center items-center gap-8">
          {[
            { label: "50,000+", desc: "Happy Customers" },
            { label: "4.9/5", desc: "Average Rating" },
            { label: "99%", desc: "Satisfaction Rate" },
            { label: "24/7", desc: "Customer Support" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-2xl font-extrabold text-gray-900">{stat.label}</p>
              <p className="text-gray-400 text-sm">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
