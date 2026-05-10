import ProductCard from "@/components/ProductCard";
import FilterSidebar from "@/components/FilterSidebar";
import SearchBar from "@/components/SearchBar";
import { getProducts } from "@/lib/data";
import Link from "next/link";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const resolvedSearchParams = await searchParams;
  const query = typeof resolvedSearchParams.q === "string" ? resolvedSearchParams.q : "";
  
  // Fetch real products from Supabase
  let allProducts = await getProducts();
  
  // Filter locally for now (in production, you'd pass this query to Supabase)
  if (query) {
    allProducts = allProducts.filter(
      (p) =>
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 lg:py-12">
      <div className="mb-8 lg:mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
          {query ? `Search Results for "${query}"` : "Browse Auctions"}
        </h1>
        <div className="flex gap-4 items-center bg-surface p-4 rounded-xl border border-border shadow-sm max-w-3xl">
          <SearchBar initialQuery={query} />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
        <aside className="w-full lg:w-72 flex-shrink-0">
          <FilterSidebar />
        </aside>

        <main className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-text-muted">{allProducts.length} items found</p>
            <div className="flex items-center gap-2">
              <label className="text-sm text-text-muted">Sort by:</label>
              <select className="bg-background border border-border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue">
                <option>Ending Soonest</option>
                <option>Newly Listed</option>
                <option>Lowest Price</option>
                <option>Highest Price</option>
              </select>
            </div>
          </div>

          {allProducts.length === 0 ? (
            <div className="py-20 text-center bg-surface border border-border rounded-xl shadow-sm">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-4 border border-border">
                <svg className="w-8 h-8 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">No items found</h3>
              <p className="text-text-muted mb-6">Try adjusting your filters or search query.</p>
              <Link href="/search" className="text-primary-blue hover:text-blue-600 font-medium transition-colors">
                Clear all filters
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {allProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
