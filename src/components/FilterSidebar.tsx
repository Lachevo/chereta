"use client";

import { useState } from "react";
import { categories } from "@/data/categories";
import { ConditionFilter, SortOption } from "@/data/types";
import { getConditionLabel } from "@/lib/utils";

interface FilterSidebarProps {
  selectedCategory?: string;
  onCategoryChange?: (slug: string | undefined) => void;
  selectedCondition?: ConditionFilter;
  onConditionChange?: (condition: ConditionFilter) => void;
  sortBy?: SortOption;
  onSortChange?: (sort: SortOption) => void;
  priceRange?: [number, number];
  onPriceRangeChange?: (range: [number, number]) => void;
}

const conditions: ConditionFilter[] = ["all", "new", "like-new", "good", "fair", "for-parts"];
const sortOptions: { value: SortOption; label: string }[] = [
  { value: "ending-soon", label: "Ending Soon" },
  { value: "newest", label: "Newest First" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "most-bids", label: "Most Bids" },
];

export default function FilterSidebar({
  selectedCategory,
  onCategoryChange = () => {},
  selectedCondition = "all",
  onConditionChange = () => {},
  sortBy = "ending-soon",
  onSortChange = () => {},
  priceRange = [0, 1000000],
  onPriceRangeChange = () => {},
}: FilterSidebarProps) {
  const [showAllCats, setShowAllCats] = useState(false);
  const displayCats = showAllCats ? categories : categories.slice(0, 4);

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-sm font-medium mb-3">Sort</h3>
        <select
          aria-label="Sort auctions"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      <div>
        <h3 className="text-sm font-medium mb-3">Category</h3>
        <div className="space-y-1">
          <button
            onClick={() => onCategoryChange(undefined)}
            className={`block w-full text-left px-2 py-1.5 rounded text-sm ${!selectedCategory ? "bg-surface font-medium text-foreground" : "text-text-muted hover:text-foreground"}`}
          >
            All Categories
          </button>
          {displayCats.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.slug)}
              className={`block w-full text-left px-2 py-1.5 rounded text-sm ${selectedCategory === cat.slug ? "bg-surface font-medium text-foreground" : "text-text-muted hover:text-foreground"}`}
            >
              {cat.name}
            </button>
          ))}
          {!showAllCats && categories.length > 4 && (
            <button
              onClick={() => setShowAllCats(true)}
              className="block w-full text-left px-2 py-1.5 mt-1 text-sm text-text-muted underline underline-offset-2 hover:text-foreground"
            >
              Show all
            </button>
          )}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium mb-3">Condition</h3>
        <div className="space-y-1">
          {conditions.map((cond) => (
            <button
              key={cond}
              onClick={() => onConditionChange(cond)}
              className={`block w-full text-left px-2 py-1.5 rounded text-sm ${selectedCondition === cond ? "bg-surface font-medium text-foreground" : "text-text-muted hover:text-foreground"}`}
            >
              {cond === "all" ? "All Conditions" : getConditionLabel(cond)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium mb-3">Price (ETB)</h3>
        <div className="flex items-center gap-2">
          <input
            aria-label="Minimum price"
            type="number"
            placeholder="Min"
            value={priceRange[0] || ""}
            onChange={(e) => onPriceRangeChange([Number(e.target.value), priceRange[1]])}
            className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors"
          />
          <span className="text-text-muted">-</span>
          <input
            aria-label="Maximum price"
            type="number"
            placeholder="Max"
            value={priceRange[1] || ""}
            onChange={(e) => onPriceRangeChange([priceRange[0], Number(e.target.value)])}
            className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors"
          />
        </div>
      </div>
    </div>
  );
}
