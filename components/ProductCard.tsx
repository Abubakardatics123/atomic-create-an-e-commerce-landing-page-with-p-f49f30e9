"use client";

import { useState } from "react";
import { ShoppingCart, Star, Check } from "lucide-react";
import { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={
              "w-3.5 h-3.5 " +
              (star <= Math.round(rating)
                ? "fill-amber-400 text-amber-400"
                : "fill-gray-200 text-gray-200")
            }
          />
        ))}
      </div>
      <span className="text-xs text-gray-500 font-medium">
        {rating} ({count.toLocaleString()})
      </span>
    </div>
  );
}

const badgeStyles: Record<string, string> = {
  sale: "bg-orange-500 text-white",
  new: "bg-emerald-500 text-white",
  hot: "bg-red-500 text-white",
};

const badgeLabels: Record<string, string> = {
  sale: "SALE",
  new: "NEW",
  hot: "HOT",
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem, items } = useCart();
  const [added, setAdded] = useState(false);

  const inCart = items.some((i) => i.id === product.id);
  const discount =
    product.originalPrice
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  const handleAddToCart = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  let btnClass =
    "w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ";
  if (added) {
    btnClass += "bg-emerald-500 text-white";
  } else if (inCart) {
    btnClass +=
      "bg-orange-50 text-orange-600 border border-orange-200 hover:bg-orange-500 hover:text-white hover:border-orange-500";
  } else {
    btnClass +=
      "bg-orange-500 text-white hover:bg-orange-600 hover:shadow-md active:scale-95";
  }

  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gray-200/60 transition-all duration-300 hover:-translate-y-1 flex flex-col">
      <div className="relative overflow-hidden bg-gray-50 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.badge && (
          <span
            className={
              "absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full " +
              badgeStyles[product.badge]
            }
          >
            {badgeLabels[product.badge]}
          </span>
        )}
        {discount && (
          <span className="absolute top-3 right-3 bg-gray-900 text-white text-xs font-bold px-2 py-1 rounded-full">
            -{discount}%
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1 gap-3">
        <div className="flex-1 space-y-1.5">
          <p className="text-xs font-semibold text-orange-500 uppercase tracking-wider">
            {product.category}
          </p>
          <h3 className="text-sm font-semibold text-gray-900 leading-snug line-clamp-2 group-hover:text-orange-500 transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        <StarRating rating={product.rating} count={product.reviewCount} />

        <div className="flex items-center gap-2">
          <span className="text-lg font-extrabold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          aria-label={"Add " + product.name + " to cart"}
          className={btnClass}
        >
          {added ? (
            <>
              <Check className="w-4 h-4" />
              Added!
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4" />
              {inCart ? "Add Again" : "Add to Cart"}
            </>
          )}
        </button>
      </div>
    </article>
  );
}
