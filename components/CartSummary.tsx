"use client";

import { useCart } from "@/context/CartContext";
import { ShoppingCart, ArrowRight } from "lucide-react";

export default function CartSummary() {
  const { totalPrice, totalItems, clearCart } = useCart();

  const shipping = totalPrice >= 50 ? 0 : 5.99;
  const tax = totalPrice * 0.08;
  const grandTotal = totalPrice + shipping + tax;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
      <h2 className="text-lg font-bold text-gray-900 mb-5">Order Summary</h2>

      <div className="space-y-3 text-sm mb-5">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})</span>
          <span className="font-semibold text-gray-900">${totalPrice.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          {shipping === 0 ? (
            <span className="font-semibold text-emerald-600">FREE</span>
          ) : (
            <span className="font-semibold text-gray-900">${shipping.toFixed(2)}</span>
          )}
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Estimated Tax</span>
          <span className="font-semibold text-gray-900">${tax.toFixed(2)}</span>
        </div>

        {shipping > 0 && (
          <div className="bg-orange-50 border border-orange-100 rounded-xl p-3 text-xs text-orange-700">
            Add <strong>${(50 - totalPrice).toFixed(2)}</strong> more to get free shipping!
          </div>
        )}

        <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-base text-gray-900">
          <span>Total</span>
          <span>${grandTotal.toFixed(2)}</span>
        </div>
      </div>

      <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-lg hover:shadow-orange-200 active:scale-95 mb-3">
        Proceed to Checkout
        <ArrowRight className="w-4 h-4" />
      </button>

      <button
        onClick={clearCart}
        className="w-full text-sm text-gray-400 hover:text-red-500 transition-colors py-2"
      >
        Clear Cart
      </button>

      <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
        {["Free returns within 30 days", "Secure SSL checkout", "24/7 customer support"].map((item) => (
          <div key={item} className="flex items-center gap-2 text-xs text-gray-500">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
