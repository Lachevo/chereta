"use client";

import { useState } from "react";
import Link from "next/link";
import { categories } from "@/data/categories";
import { User } from "@supabase/supabase-js";
import { signout } from "@/app/login/actions";

export default function Navbar({ user }: { user: User | null }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <>
      {/* Top Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50" style={{ background: "linear-gradient(90deg, #111827 0%, #0F3DB8 100%)" }}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
          <div className="flex items-center justify-between h-[72px] lg:h-[80px]">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
              <div className="w-10 h-10 rounded-lg bg-accent-yellow flex items-center justify-center shadow-lg group-hover:shadow-yellow-500/30 transition-shadow">
                <span className="text-black font-bold text-xl">ቸ</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white leading-none">Chereta</span>
                <span className="text-[10px] text-blue-300 leading-none mt-0.5 hidden sm:block">AUCTION MARKETPLACE</span>
              </div>
            </Link>

            {/* Search Bar — Desktop */}
            <div className="hidden lg:flex flex-1 max-w-[640px] mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search vehicles, electronics, fashion and more..."
                  className="w-full h-[48px] bg-white rounded-lg px-5 pr-12 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-yellow transition-all"
                />
                <button className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 bg-primary-blue rounded-md flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <svg className="w-4.5 h-4.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Right buttons — Desktop */}
            <div className="hidden lg:flex items-center gap-4 flex-shrink-0">
              <Link
                href="/sell"
                className="px-6 py-2.5 bg-accent-yellow text-black font-semibold text-sm rounded-lg hover:bg-yellow-400 transition-all btn-hover shadow-lg shadow-yellow-500/20"
              >
                Sell Now
              </Link>

              {user ? (
                <div className="relative" onMouseEnter={() => setProfileOpen(true)} onMouseLeave={() => setProfileOpen(false)}>
                  <button className="flex items-center gap-2 text-white hover:text-accent-yellow transition-colors pl-2 py-2">
                    <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">
                      {user.email?.charAt(0).toUpperCase()}
                    </div>
                  </button>
                  {profileOpen && (
                    <div className="absolute top-full right-0 mt-1 w-48 bg-white rounded-xl shadow-2xl py-2 animate-fade-in-up">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-sm font-medium text-gray-900 truncate">{user.email}</p>
                      </div>
                      <button onClick={() => signout()} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  className="px-5 py-2.5 bg-white/10 text-white font-semibold text-sm rounded-lg hover:bg-white/20 transition-all"
                >
                  Sign In
                </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 text-white hover:text-accent-yellow transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Secondary Navigation — Desktop */}
        <div className="hidden lg:block secondary-nav border-t border-white/5">
          <div className="max-w-[1440px] mx-auto px-8">
            <div className="flex items-center h-[52px] gap-1">
              {/* Categories dropdown */}
              <div className="relative" onMouseEnter={() => setCatOpen(true)} onMouseLeave={() => setCatOpen(false)}>
                <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:text-white rounded-lg hover:bg-white/[0.06] transition-all">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                  </svg>
                  All Categories
                  <svg className={`w-3.5 h-3.5 transition-transform ${catOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {catOpen && (
                  <div className="absolute top-full left-0 mt-1 w-80 bg-charcoal border border-white/10 rounded-xl p-2 shadow-2xl shadow-black/50 animate-fade-in-up z-50" style={{ animationDuration: "0.15s" }}>
                    <div className="grid grid-cols-2 gap-0.5">
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/categories/${cat.slug}`}
                          className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/[0.06] transition-all"
                          onClick={() => setCatOpen(false)}
                        >
                          <span className="text-base">{cat.icon}</span>
                          <span>{cat.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="w-px h-6 bg-white/10 mx-1" />

              {["Vehicles", "Electronics", "Fashion", "Home & Garden", "Sports", "Art & Collectibles"].map((item) => {
                const cat = categories.find((c) => c.name.startsWith(item.split(" ")[0]));
                const href = cat ? `/categories/${cat.slug}` : "/search";
                return (
                  <Link
                    key={item}
                    href={href}
                    className="px-3.5 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/[0.06] transition-all whitespace-nowrap"
                  >
                    {item}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-charcoal border-t border-white/5 animate-fade-in-up" style={{ animationDuration: "0.15s" }}>
            <div className="p-4 space-y-2">
              {/* Mobile search */}
              <div className="relative mb-3">
                <input type="text" placeholder="Search..." className="w-full h-11 bg-white/10 rounded-lg px-4 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-yellow" />
              </div>
              
              {user ? (
                <div className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-lg mb-2">
                   <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm text-white">
                      {user.email?.charAt(0).toUpperCase()}
                    </div>
                    <div className="text-sm text-white truncate flex-1">{user.email}</div>
                    <button onClick={() => signout()} className="text-xs text-red-400 font-semibold px-2 py-1 rounded bg-red-500/10">Sign Out</button>
                </div>
              ) : (
                <Link href="/login" className="block text-center px-4 py-3 bg-white/10 text-white font-semibold rounded-lg" onClick={() => setMobileOpen(false)}>Sign In / Create Account</Link>
              )}

              <Link href="/" className="block px-4 py-3 text-gray-300 hover:text-white rounded-lg hover:bg-white/5" onClick={() => setMobileOpen(false)}>Home</Link>
              <Link href="/search" className="block px-4 py-3 text-gray-300 hover:text-white rounded-lg hover:bg-white/5" onClick={() => setMobileOpen(false)}>Browse All</Link>
              <Link href="/sell" className="block px-4 py-3 text-gray-300 hover:text-white rounded-lg hover:bg-white/5" onClick={() => setMobileOpen(false)}>Sell</Link>
              
              <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mt-2 border-t border-white/5 pt-4">Categories</div>
              {categories.map((cat) => (
                <Link key={cat.id} href={`/categories/${cat.slug}`} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5" onClick={() => setMobileOpen(false)}>
                  <span>{cat.icon}</span>{cat.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
