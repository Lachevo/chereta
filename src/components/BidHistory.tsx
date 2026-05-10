import { Bid } from "@/data/types";
import { formatCurrency, formatTimeAgo } from "@/lib/utils";

export default function BidHistory({ bids }: { bids: Bid[] }) {
  return (
    <div className="border border-border rounded-lg bg-background overflow-hidden">
      <div className="p-4 border-b border-border bg-surface">
        <h3 className="text-sm font-medium">Bid History ({bids.length})</h3>
      </div>
      
      {bids.length === 0 ? (
        <div className="p-6 text-center text-sm text-text-muted">
          No bids yet.
        </div>
      ) : (
        <ul className="divide-y divide-border max-h-[320px] overflow-y-auto no-scrollbar">
          {bids.map((bid, idx) => (
            <li key={bid.id} className="flex items-center justify-between px-4 py-3 text-sm hover:bg-surface/50 transition-colors">
              <div className="flex flex-col">
                <span className="font-medium flex items-center gap-2">
                  {bid.bidderName}
                  {idx === 0 && <span className="text-[10px] uppercase tracking-wider text-text-muted bg-surface border border-border px-1.5 py-0.5 rounded-sm">Highest</span>}
                </span>
                <span className="text-xs text-text-muted mt-0.5">{formatTimeAgo(bid.timestamp)}</span>
              </div>
              <span className="font-medium tabular-nums">{formatCurrency(bid.amount)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
