import { createClient } from "@/lib/supabase/server";
import { Product } from "@/data/types";

function mapProduct(row: any): Product {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    startingPrice: Number(row.starting_price),
    currentBid: Number(row.current_bid),
    bidCount: row.bid_count,
    endTime: row.end_time,
    seller: {
      id: row.seller_id,
      name: row.profiles?.full_name || "Unknown Seller",
      rating: Number(row.profiles?.rating) || 5.0,
    },
    images: row.images || [],
    categorySlug: row.category_slug,
    condition: row.condition,
    location: row.location,
    featured: row.featured,
    createdAt: row.created_at,
  };
}

export async function getProducts(): Promise<Product[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, profiles(full_name, rating)")
    .order("end_time", { ascending: true });

  if (error || !data) {
    console.error("Error fetching products:", error);
    return [];
  }
  return data.map(mapProduct);
}

export async function getProductById(id: string): Promise<Product | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*, profiles(full_name, rating)")
    .eq("id", id)
    .single();

  if (error || !data) return null;
  return mapProduct(data);
}
