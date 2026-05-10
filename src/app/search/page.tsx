"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { products } from "@/data/products";
import { ConditionFilter, SortOption } from "@/data/types";
import ProductCard from "@/components/ProductCard";
import FilterSidebar from "@/components/FilterSidebar";

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const [condition, setCondition] = useState<ConditionFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("ending-soon");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 0]);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);

  const filtered = useMemo(() => {
    let result = [...products];
    if (query) {
      const q = query.toLowerCase();
      result = result.filter(
        (p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.categorySlug.includes(q)
      );
    }
    if (selectedCategory) result = result.filter((p) => p.categorySlug === selectedCategory);
    if (condition !== "all") result = result.filter((p) => p.condition === condition);
    if (priceRange[0] > 0) result = result.filter((p) => p.currentBid >= priceRange[0]);
    if (priceRange[1] > 0) result = result.filter((p) => p.currentBid <= priceRange[1]);
    
    switch (sortBy) {
      case "ending-soon": result.sort((a, b) => new Date(a.endTime).getTime() - new Date(b.endTime).getTime()); break;
      case "price-low": result.sort((a, b) => a.currentBid - b.currentBid); break;
      case "price-high": result.sort((a, b) => b.currentBid - a.currentBid); break;
      case "most-bids": result.sort((a, b) => b.bidCount - a.bidCount); break;
      case "newest": result.reverse(); break;
    }
    return result;
  }, [query, selectedCategory, condition, sortBy, priceRange]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          {query ? `Results for "${query}"` : "Browse Auctions"}
        </h1>
        <p className="text-text-muted">{filtered.length} items found</p>
      </div>

      <div className="flex flex-col md:flex-row gap-12 border-t border-border pt-8">
        <aside className="w-full md:w-64 flex-shrink-0">
          <FilterSidebar
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedCondition={condition}
            onConditionChange={setCondition}
            sortBy={sortBy}
            onSortChange={setSortBy}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
          />
        </aside>

        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="py-24 text-center border border-border rounded-lg bg-surface">
              <p className="text-text-muted mb-4">No items match your search.</p>
              <button onClick={() => { setCondition("all"); setPriceRange([0, 0]); setSelectedCategory(undefined); }} className="text-sm font-medium hover:underline underline-offset-2">
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-10 bg-surface rounded-md w-1/3" />
          <div className="h-4 bg-surface rounded-md w-24" />
          <div className="border-t border-border pt-8 grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="h-64 bg-surface rounded-md" />
            <div className="md:col-span-3 grid grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => <div key={i} className="h-64 bg-surface rounded-lg" />)}
            </div>
          </div>
        </div>
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}
