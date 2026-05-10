"use client";

import { use, useState, useMemo } from "react";
import { getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { ConditionFilter, SortOption } from "@/data/types";
import ProductCard from "@/components/ProductCard";
import FilterSidebar from "@/components/FilterSidebar";
import Link from "next/link";

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const category = getCategoryBySlug(slug);
  const allProducts = getProductsByCategory(slug);

  const [condition, setCondition] = useState<ConditionFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("ending-soon");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 0]);

  const filtered = useMemo(() => {
    let result = [...allProducts];
    if (condition !== "all") {
      result = result.filter((p) => p.condition === condition);
    }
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
  }, [allProducts, condition, sortBy, priceRange]);

  if (!category) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-32 text-center">
        <h1 className="text-2xl font-semibold mb-4">Category Not Found</h1>
        <Link href="/" className="text-sm font-medium text-text-muted hover:text-foreground">← Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <nav className="flex items-center gap-2 text-sm text-text-muted mb-8">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span>/</span>
        <span className="text-foreground font-medium">{category.name}</span>
      </nav>

      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-4">{category.name}</h1>
        <p className="text-text-muted max-w-2xl">{category.description}</p>
      </div>

      <div className="flex flex-col md:flex-row gap-12 border-t border-border pt-8">
        <aside className="w-full md:w-64 flex-shrink-0">
          <FilterSidebar
            selectedCategory={slug}
            onCategoryChange={() => {}}
            selectedCondition={condition}
            onConditionChange={setCondition}
            sortBy={sortBy}
            onSortChange={setSortBy}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
          />
        </aside>

        <div className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-sm font-medium">{filtered.length} items</h2>
          </div>
          
          {filtered.length === 0 ? (
            <div className="py-24 text-center border border-border rounded-lg bg-surface">
              <p className="text-text-muted mb-4">No items match your filters.</p>
              <button onClick={() => { setCondition("all"); setPriceRange([0, 0]); }} className="text-sm font-medium hover:underline underline-offset-2">
                Clear filters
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
