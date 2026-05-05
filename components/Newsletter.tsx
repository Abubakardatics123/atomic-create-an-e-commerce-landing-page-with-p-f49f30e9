"use client";

import { useState } from "react";
import { Mail, Check } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section id="deals" className="py-20 bg-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-orange-500/20 rounded-2xl mb-6">
          <Mail className="w-7 h-7 text-orange-400" />
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
          Get Exclusive Deals
        </h2>
        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
          Subscribe to our newsletter and be the first to know about flash sales,
          new arrivals, and members-only discounts. No spam, ever.
        </p>

        {submitted ? (
          <div className="flex items-center justify-center gap-3 bg-emerald-500/20 border border-emerald-500/40 rounded-2xl px-6 py-5">
            <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Check className="w-4 h-4 text-white" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-emerald-400">You are subscribed!</p>
              <p className="text-sm text-gray-400">Check your inbox for a welcome gift.</p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              aria-label="Email address for newsletter"
              className="flex-1 bg-white/10 border border-white/20 rounded-xl px-5 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:bg-white/15 transition-all"
            />
            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/30 whitespace-nowrap active:scale-95"
            >
              Subscribe Free
            </button>
          </form>
        )}

        <p className="text-xs text-gray-600 mt-4">
          Join 50,000+ shoppers. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
