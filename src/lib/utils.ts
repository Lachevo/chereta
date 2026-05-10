export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "ETB",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getTimeRemaining(endTime: string) {
  const total = new Date(endTime).getTime() - Date.now();
  if (total <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0, expired: true };

  return {
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / (1000 * 60)) % 60),
    seconds: Math.floor((total / 1000) % 60),
    total,
    expired: false,
  };
}

// Minimal colors for urgency. Just relying on stark contrast.
export function getUrgencyLevel(endTime: string): "normal" | "warning" | "critical" {
  const remaining = getTimeRemaining(endTime);
  if (remaining.total < 1000 * 60 * 60) return "critical"; // < 1 hour
  if (remaining.total < 1000 * 60 * 60 * 24) return "warning"; // < 1 day
  return "normal";
}

export function formatTimeAgo(timestamp: string): string {
  const seconds = Math.floor((Date.now() - new Date(timestamp).getTime()) / 1000);
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function generateBidId(): string {
  return `bid-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function getConditionLabel(condition: string): string {
  const labels: Record<string, string> = {
    new: "New",
    "like-new": "Like New",
    good: "Good",
    fair: "Fair",
    "for-parts": "For Parts",
  };
  return labels[condition] || condition;
}

// Removed colored condition labels. We use neutral styling now.
export function getConditionColor(condition: string): string {
  return "text-text-muted";
}
