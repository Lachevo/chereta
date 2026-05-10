import HeroSection from "@/components/HeroSection";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import { categories } from "@/data/categories";
import { getProducts } from "@/lib/data";
import Link from "next/link";

export default async function Home() {
  // Fetch real data from Supabase
  const products = await getProducts();
  const featured = products.filter(p => p.featured);
  const endingSoon = [...products]
    .sort((a, b) => new Date(a.endTime).getTime() - new Date(b.endTime).getTime())
    .slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <HeroSection />

      {/* Spacer for the overlapping info cards */}
      <div className="hidden lg:block h-32" />

      {/* Featured Auctions */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 py-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Featured Auctions</h2>
            <p className="text-text-muted">Hand-picked items with the hottest bidding action</p>
          </div>
          <Link href="/search" className="text-sm text-primary-blue hover:text-blue-600 transition-colors hidden sm:flex items-center gap-1 font-medium">
            View all
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        
        {featured.length === 0 ? (
           <div className="text-center py-12 bg-surface rounded-xl border border-border">
             <p className="text-text-muted">No featured items available. (Did you run the seed_products.sql script?)</p>
           </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 stagger-children">
            {featured.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Categories */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 py-20 border-t border-border">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-2">Browse by Category</h2>
          <p className="text-text-muted">Find exactly what you&apos;re looking for</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 stagger-children">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Ending Soon */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 py-20 border-t border-border">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">
              ⏰ Ending Soon
            </h2>
            <p className="text-text-muted">Last chance to place your bids</p>
          </div>
        </div>
        {endingSoon.length === 0 ? (
           <div className="text-center py-12 bg-surface rounded-xl border border-border">
             <p className="text-text-muted">No items are ending soon.</p>
           </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 stagger-children">
            {endingSoon.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* How It Works — mobile version (desktop cards are in hero) */}
      <section className="lg:hidden py-20 border-t border-border bg-surface">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-2">How It Works</h2>
            <p className="text-text-muted">Getting started is simple</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 stagger-children">
            {[
              { step: "1", title: "Find Your Item", desc: "Browse thousands of auctions across 12 categories.", icon: "🔍" },
              { step: "2", title: "Place Your Bid", desc: "Set your price and compete with other buyers.", icon: "💰" },
              { step: "3", title: "Win & Collect", desc: "Highest bidder wins. Connect with the seller.", icon: "🏆" },
            ].map((item) => (
              <div key={item.step} className="text-center p-8 rounded-2xl border border-border bg-background shadow-sm">
                <div className="w-14 h-14 rounded-full bg-accent-yellow flex items-center justify-center mx-auto mb-4">
                  <span className="text-black font-bold text-xl">{item.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-border">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="rounded-3xl overflow-hidden relative" style={{ background: "linear-gradient(135deg, #0033CC 0%, #001B7A 100%)" }}>
            <div className="relative z-10 p-12 sm:p-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Start Selling?
              </h2>
              <p className="text-blue-200/80 mb-8 max-w-lg mx-auto">
                List your items in minutes and reach thousands of potential buyers across Ethiopia.
              </p>
              <Link
                href="/sell"
                className="inline-flex items-center gap-3 px-10 py-4 bg-accent-yellow text-primary-navy font-bold text-lg rounded hover:bg-yellow-400 transition-all shadow-lg"
              >
                Start Selling Now
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
