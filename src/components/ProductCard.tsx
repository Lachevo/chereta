import Link from "next/link";
import { Product } from "@/data/types";
import { formatCurrency, getConditionLabel } from "@/lib/utils";
import CountdownTimer from "./CountdownTimer";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="flex flex-col group border border-border rounded-lg overflow-hidden bg-background hover:border-primary transition-colors"
    >
      <div className="relative aspect-[4/3] bg-surface border-b border-border flex items-center justify-center overflow-hidden">
        {product.images && product.images.length > 0 ? (
          <img 
            src={product.images[0]} 
            alt={product.title}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <svg className="w-8 h-8 text-border" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        )}
        <div className="absolute top-3 left-3 flex gap-2">
          {product.featured && (
            <span className="px-2 py-1 bg-primary text-primary-foreground text-[10px] font-semibold tracking-wider uppercase rounded-sm">
              Featured
            </span>
          )}
        </div>
        <div className="absolute bottom-3 left-3 bg-background/90 backdrop-blur-sm border border-border px-2 py-1 rounded-sm">
          <CountdownTimer endTime={product.endTime} size="sm" />
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-medium px-1.5 py-0.5 bg-surface border border-border rounded-sm text-text-muted">
            {getConditionLabel(product.condition)}
          </span>
          <span className="text-xs text-text-muted">{product.location}</span>
        </div>

        <h3 className="font-medium text-foreground mb-4 line-clamp-2 group-hover:underline underline-offset-2">
          {product.title}
        </h3>

        <div className="mt-auto flex items-end justify-between">
          <div>
            <p className="text-[10px] font-medium text-text-muted uppercase tracking-wider mb-0.5">Current Bid</p>
            <p className="font-semibold text-foreground">{formatCurrency(product.currentBid)}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-medium text-text-muted uppercase tracking-wider mb-0.5">{product.bidCount} bids</p>
            <span className="text-sm font-medium text-primary group-hover:underline underline-offset-2">
              Bid Now &rarr;
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
