import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductById, generateBidHistory, products } from "@/data/products";
import { getCategoryBySlug } from "@/data/categories";
import { formatCurrency, getConditionLabel } from "@/lib/utils";
import ImageGallery from "@/components/ImageGallery";
import BidPanel from "@/components/BidPanel";
import BidHistory from "@/components/BidHistory";
import ProductCard from "@/components/ProductCard";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) notFound();

  const category = getCategoryBySlug(product.categorySlug);
  const bids = generateBidHistory(product.id);
  const related = products.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <nav className="flex items-center gap-2 text-sm text-text-muted mb-8">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span>/</span>
        {category && (
          <>
            <Link href={`/categories/${category.slug}`} className="hover:text-foreground">{category.name}</Link>
            <span>/</span>
          </>
        )}
        <span className="text-foreground font-medium truncate max-w-xs">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-12">
          <ImageGallery images={product.images} title={product.title} />

          <section>
            <h1 className="text-3xl font-bold tracking-tight mb-4">{product.title}</h1>
            
            <div className="flex flex-wrap items-center gap-4 text-sm mb-8 pb-8 border-b border-border">
              <span className="font-medium px-2 py-1 bg-surface border border-border rounded-md">
                {getConditionLabel(product.condition)}
              </span>
              <span className="text-text-muted flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {product.location}
              </span>
            </div>

            <div className="prose prose-sm dark:prose-invert max-w-none">
              <h2 className="text-lg font-semibold mb-4">About this item</h2>
              <p className="text-text-muted leading-relaxed whitespace-pre-wrap">{product.description}</p>
            </div>

            <div className="mt-12 pt-8 border-t border-border">
              <h2 className="text-lg font-semibold mb-6">Seller Details</h2>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-surface border border-border flex items-center justify-center font-medium">
                  {product.seller.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium">{product.seller.name}</p>
                  <p className="text-sm text-text-muted">{product.seller.rating} / 5.0 rating &middot; {product.seller.totalSales} sales</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="sticky top-24 space-y-6">
            <BidPanel product={product} />
            <BidHistory bids={bids} />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24 pt-12 border-t border-border">
          <h2 className="text-xl font-semibold tracking-tight mb-8">Related Items</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
