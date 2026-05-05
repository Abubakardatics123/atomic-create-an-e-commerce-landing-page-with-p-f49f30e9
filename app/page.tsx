import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import Newsletter from "@/components/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductGrid />

      {/* Features strip */}
      <section className="bg-white border-y border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { emoji: "🚚", title: "Free Shipping", desc: "On orders over $50" },
              { emoji: "↩️", title: "Easy Returns", desc: "30-day hassle-free returns" },
              { emoji: "🔒", title: "Secure Payment", desc: "256-bit SSL encryption" },
              { emoji: "🎧", title: "24/7 Support", desc: "Always here to help" },
            ].map((feature) => (
              <div key={feature.title} className="flex flex-col items-center gap-2 p-4">
                <span className="text-3xl">{feature.emoji}</span>
                <h3 className="font-bold text-gray-900 text-sm">{feature.title}</h3>
                <p className="text-xs text-gray-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
