"use client";

import { useState } from "react";
import Link from "next/link";
import { categories } from "@/data/categories";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top Header - Blue */}
      <nav className="bg-primary-blue text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-8 h-8 rounded bg-accent-yellow flex items-center justify-center text-primary-navy font-bold text-lg">
                ቸ
              </div>
              <span className="font-bold text-xl tracking-tight">Chereta</span>
            </Link>

            {/* Desktop Search */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8 relative">
              <input
                type="text"
                placeholder="Search for items..."
                className="w-full h-10 pl-4 pr-12 rounded bg-white text-foreground focus:ring-2 focus:ring-accent-yellow border-none"
              />
              <button className="absolute right-0 top-0 h-10 w-12 bg-accent-yellow text-primary-navy rounded-r flex items-center justify-center hover:bg-yellow-400 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              <Link href="/sell" className="text-sm font-medium hover:text-accent-yellow transition-colors">
                Sell an Item
              </Link>
              <Link href="/search" className="px-4 py-2 bg-accent-yellow text-primary-navy text-sm font-semibold rounded hover:bg-yellow-400 transition-colors">
                Browse Auctions
              </Link>
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Secondary Nav - Light Gray */}
      <div className="hidden md:block bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-12 gap-6 text-sm">
            <span className="font-semibold text-foreground flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
              </svg>
              All Categories
            </span>
            {categories.slice(0, 6).map((cat) => (
              <Link key={cat.id} href={`/categories/${cat.slug}`} className="text-text-muted hover:text-primary-blue transition-colors">
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-border">
          <div className="p-4 space-y-4">
            <input type="text" placeholder="Search..." className="w-full h-10 px-3 border border-border rounded" />
            <div className="flex flex-col space-y-2">
              <Link href="/search" className="p-2 text-foreground font-medium">Browse All</Link>
              <Link href="/sell" className="p-2 text-foreground font-medium">Sell Item</Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
