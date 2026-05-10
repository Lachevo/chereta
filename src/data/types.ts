export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
  itemCount: number;
  color: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  images: string[];
  categoryId: string;
  categorySlug: string;
  condition: "new" | "like-new" | "good" | "fair" | "for-parts";
  startingPrice: number;
  currentBid: number;
  bidCount: number;
  seller: {
    name: string;
    rating: number;
    totalSales: number;
  };
  endTime: string; // ISO date string
  featured: boolean;
  location: string;
}

export interface Bid {
  id: string;
  productId: string;
  bidderName: string;
  amount: number;
  timestamp: string; // ISO date string
}

export type SortOption = "ending-soon" | "price-low" | "price-high" | "newest" | "most-bids";

export type ConditionFilter = Product["condition"] | "all";
