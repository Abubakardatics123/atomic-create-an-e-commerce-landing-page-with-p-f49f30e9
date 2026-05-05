"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function PromoBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-orange-500 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-center gap-3 text-sm font-medium">
        <span className="hidden sm:inline">🎉</span>
        <p className="text-center">
          <span className="font-bold">SUMMER SALE</span> — Up to{" "}
          <span className="underline underline-offset-2">40% off</span> sitewide.
          Use code{" "}
          <span className="bg-white/20 rounded px-1.5 py-0.5 font-mono font-bold tracking-wide">
            LUMIO40
          </span>{" "}
          at checkout.
        </p>
        <button
          onClick={() => setVisible(false)}
          aria-label="Dismiss promotional banner"
          className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-white/20 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
