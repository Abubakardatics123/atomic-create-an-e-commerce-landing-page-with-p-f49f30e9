"use client";

import { categories } from "@/lib/data";

interface CategoryFilterProps {
  active: string;
  onChange: (cat: string) => void;
}

export default function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2">
      {categories.map((cat) => {
        const isActive = active === cat;
        const baseClass = "flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200";
        const activeClass = "bg-orange-500 text-white shadow-md shadow-orange-200";
        const inactiveClass = "bg-white text-gray-600 border border-gray-200 hover:border-orange-300 hover:text-orange-500";
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            aria-pressed={isActive}
            className={baseClass + " " + (isActive ? activeClass : inactiveClass)}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
