import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="bg-primary-navy py-16 sm:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl animate-fade-in">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
            Find the Best Deals at <span className="text-accent-yellow">Auction Prices</span>
          </h1>
          <p className="text-lg text-blue-100 mb-8 leading-relaxed">
            Ethiopia&apos;s clean, transparent marketplace. Bid on vehicles, electronics, and more with total confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/search"
              className="px-8 py-3.5 bg-accent-yellow text-primary-navy font-bold rounded shadow-lg hover:bg-yellow-400 transition-colors text-center"
            >
              Browse Inventory
            </Link>
            <Link
              href="/sell"
              className="px-8 py-3.5 bg-white/10 text-white font-bold rounded hover:bg-white/20 transition-colors text-center"
            >
              Start Selling
            </Link>
          </div>
          
          <div className="mt-12 flex items-center gap-8 text-white">
            <div>
              <div className="text-2xl font-bold">2.8k+</div>
              <div className="text-sm text-blue-200">Live Auctions</div>
            </div>
            <div>
              <div className="text-2xl font-bold">12k+</div>
              <div className="text-sm text-blue-200">Active Buyers</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Simple geometric accent instead of heavy graphics */}
      <div className="absolute right-0 top-0 h-full w-1/3 bg-primary-blue opacity-50 transform skew-x-[-15deg] translate-x-10 hidden lg:block" />
    </section>
  );
}
