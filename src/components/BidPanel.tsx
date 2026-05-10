"use client";

import { useState } from "react";
import { Product } from "@/data/types";
import { formatCurrency, generateBidId } from "@/lib/utils";
import CountdownTimer from "./CountdownTimer";

interface BidPanelProps {
  product: Product;
}

export default function BidPanel({ product }: BidPanelProps) {
  const minBid = product.currentBid + Math.max(100, Math.round(product.currentBid * 0.02));
  const [bidAmount, setBidAmount] = useState<number>(minBid);
  const [bidPlaced, setBidPlaced] = useState(false);
  
  const increments = [
    Math.round(product.currentBid * 0.02),
    Math.round(product.currentBid * 0.05),
    Math.round(product.currentBid * 0.10),
  ].map(v => Math.max(v, 100));

  const handlePlaceBid = (e: React.FormEvent) => {
    e.preventDefault();
    setBidPlaced(true);
    console.log("Bid placed:", { id: generateBidId(), amount: bidAmount, productId: product.id });
    setTimeout(() => setBidPlaced(false), 3000);
  };

  return (
    <div className="border border-border rounded-lg bg-background p-6">
      <div className="mb-8">
        <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Time Remaining</h3>
        <CountdownTimer endTime={product.endTime} size="lg" />
      </div>

      <div className="mb-8 pb-8 border-b border-border">
        <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Current Bid</h3>
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-semibold">{formatCurrency(product.currentBid)}</span>
          <span className="text-sm text-text-muted">{product.bidCount} bids</span>
        </div>
      </div>

      <form onSubmit={handlePlaceBid}>
        <div className="mb-6">
          <label htmlFor="bidAmount" className="block text-sm font-medium mb-2">Your Maximum Bid</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">ETB</span>
            <input
              id="bidAmount"
              type="number"
              value={bidAmount}
              onChange={(e) => setBidAmount(Number(e.target.value))}
              min={minBid}
              step={100}
              required
              className="w-full bg-surface border border-border rounded-md pl-12 pr-4 py-3 font-medium focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors"
            />
          </div>
          <p className="text-xs text-text-muted mt-2">Enter {formatCurrency(minBid)} or more.</p>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-8">
          {increments.map((inc, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setBidAmount(product.currentBid + inc)}
              className="py-2 border border-border bg-surface rounded-md text-sm font-medium hover:bg-border/50 transition-colors"
            >
              +{formatCurrency(inc)}
            </button>
          ))}
        </div>

        <button
          type="submit"
          disabled={bidAmount < minBid || bidPlaced}
          className="w-full py-3 bg-primary text-primary-foreground rounded-md font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {bidPlaced ? "Bid Placed" : "Place Bid"}
        </button>
        <p className="text-xs text-text-muted text-center mt-4">
          By placing a bid, you commit to buy this item if you win.
        </p>
      </form>
    </div>
  );
}
