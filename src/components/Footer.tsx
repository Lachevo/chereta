import Link from "next/link";
import { categories } from "@/data/categories";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="font-semibold text-lg tracking-tight">Chereta</span>
            </Link>
            <p className="text-sm text-text-muted">
              The professional auction platform for buyers and sellers.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-4">Platform</h4>
            <ul className="space-y-3">
              <li><Link href="/search" className="text-sm text-text-muted hover:text-foreground transition-colors">Browse</Link></li>
              <li><Link href="/sell" className="text-sm text-text-muted hover:text-foreground transition-colors">Sell</Link></li>
              <li><Link href="/" className="text-sm text-text-muted hover:text-foreground transition-colors">Pricing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-4">Categories</h4>
            <ul className="space-y-3">
              {categories.slice(0, 4).map((cat) => (
                <li key={cat.id}>
                  <Link href={`/categories/${cat.slug}`} className="text-sm text-text-muted hover:text-foreground transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-4">Company</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-sm text-text-muted hover:text-foreground transition-colors">About</Link></li>
              <li><Link href="/" className="text-sm text-text-muted hover:text-foreground transition-colors">Terms</Link></li>
              <li><Link href="/" className="text-sm text-text-muted hover:text-foreground transition-colors">Privacy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-muted">
            &copy; {new Date().getFullYear()} Chereta Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
