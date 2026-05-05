import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-36">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 rounded-full px-4 py-1.5 text-orange-400 text-sm font-medium">
              <Star className="w-3.5 h-3.5 fill-orange-400" />
              Rated #1 Online Store 2024
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              Shop Smarter,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                Live Better
              </span>
            </h1>

            <p className="text-lg text-gray-300 max-w-lg leading-relaxed">
              Discover thousands of curated products across electronics, fashion,
              home, and more — all at prices that make sense. Free shipping on
              orders over $50.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/#products"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/30 hover:-translate-y-0.5 active:translate-y-0"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/#deals"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-full border border-white/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                View Deals
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 pt-2">
              {[
                { value: "50K+", label: "Happy Customers" },
                { value: "4.9★", label: "Average Rating" },
                { value: "Free", label: "Returns & Exchanges" },
              ].map((badge) => (
                <div key={badge.label} className="text-center">
                  <div className="text-xl font-bold text-orange-400">
                    {badge.value}
                  </div>
                  <div className="text-xs text-gray-400 mt-0.5">{badge.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right image */}
          <div className="relative hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
              <img
                src="/images/modern-ecommerce-lifestyle-products.jpg"
                alt="Featured products collection"
                className="w-full h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent" />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 animate-float">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-2xl">
                🛍️
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium">Just ordered</p>
                <p className="text-sm font-bold text-gray-900">
                  Wireless Headphones
                </p>
                <p className="text-xs text-orange-500 font-semibold">$79.99</p>
              </div>
            </div>

            {/* Sale badge */}
            <div className="absolute -top-4 -right-4 bg-orange-500 text-white rounded-full w-20 h-20 flex flex-col items-center justify-center shadow-lg shadow-orange-500/40 rotate-12">
              <span className="text-xs font-medium">UP TO</span>
              <span className="text-2xl font-extrabold leading-none">40%</span>
              <span className="text-xs font-medium">OFF</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
