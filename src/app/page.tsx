import HeroSection from "@/components/HeroSection";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import { categories } from "@/data/categories";
import { getFeaturedProducts, products } from "@/data/products";
import Link from "next/link";

export default function Home() {
  const featured = getFeaturedProducts();
  const endingSoon = [...products]
    .sort((a, b) => new Date(a.endTime).getTime() - new Date(b.endTime).getTime())
    .slice(0, 4);

  return (
    <div className="flex flex-col pb-20">
      <HeroSection />

      <section className="max-w-6xl mx-auto px-6 pt-24 w-full">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-semibold tracking-tight">Featured</h2>
          <Link href="/search" className="text-sm font-medium text-text-muted hover:text-foreground transition-colors">
            View all &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pt-24 w-full">
        <div className="mb-8">
          <h2 className="text-xl font-semibold tracking-tight">Categories</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pt-24 w-full">
        <div className="mb-8">
          <h2 className="text-xl font-semibold tracking-tight">Ending Soon</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {endingSoon.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
