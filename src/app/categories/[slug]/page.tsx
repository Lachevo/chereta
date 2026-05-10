import ProductCard from "@/components/ProductCard";
import FilterSidebar from "@/components/FilterSidebar";
import { getCategoryBySlug } from "@/data/categories";
import { getProducts } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const resolvedParams = await params;
  const category = getCategoryBySlug(resolvedParams.slug);

  if (!category) {
    notFound();
  }

  const allProducts = await getProducts();
  const categoryProducts = allProducts.filter((p) => p.categorySlug === category.slug);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 lg:py-12">
      {/* Category Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 bg-surface p-8 rounded-2xl border border-border shadow-sm">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-xl bg-white border border-border flex items-center justify-center text-4xl shadow-sm">
            {category.icon}
          </div>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Link href="/search" className="text-sm text-text-muted hover:text-primary-blue transition-colors">Categories</Link>
              <span className="text-text-muted">/</span>
              <span className="text-sm font-medium text-primary-blue">{category.name}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">{category.name}</h1>
            <p className="text-text-muted max-w-2xl text-lg">{category.description}</p>
          </div>
        </div>
        <div className="hidden md:block text-right">
          <div className="text-3xl font-bold text-foreground">{categoryProducts.length}</div>
          <div className="text-sm text-text-muted font-medium uppercase tracking-wider">Active Auctions</div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
        <aside className="w-full lg:w-72 flex-shrink-0">
          <FilterSidebar />
        </aside>

        <main className="flex-1">
          {categoryProducts.length === 0 ? (
            <div className="py-24 text-center bg-surface border border-border rounded-xl">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-4 border border-border">
                <span className="text-2xl">{category.icon}</span>
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">No items in {category.name}</h3>
              <p className="text-text-muted mb-6">Be the first to list an item in this category!</p>
              <Link
                href="/sell"
                className="inline-block px-6 py-2.5 bg-primary-blue text-white font-medium rounded hover:bg-blue-600 transition-colors"
              >
                Sell an Item
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {categoryProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
