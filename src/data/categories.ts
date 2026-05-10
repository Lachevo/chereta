import { Category } from "./types";

export const categories: Category[] = [
  {
    id: "cat-1",
    name: "Vehicles",
    slug: "vehicles",
    icon: "car",
    description: "Cars, trucks, motorcycles, buses, and other vehicles",
    itemCount: 156,
    color: "#000000",
  },
  {
    id: "cat-2",
    name: "Electronics",
    slug: "electronics",
    icon: "smartphone",
    description: "Phones, laptops, TVs, cameras, and gadgets",
    itemCount: 243,
    color: "#000000",
  },
  {
    id: "cat-3",
    name: "Home & Garden",
    slug: "home-garden",
    icon: "home",
    description: "Furniture, appliances, decor, and garden equipment",
    itemCount: 189,
    color: "#000000",
  },
  {
    id: "cat-4",
    name: "Fashion",
    slug: "fashion",
    icon: "shirt",
    description: "Clothing, shoes, accessories, and designer wear",
    itemCount: 312,
    color: "#000000",
  },
  {
    id: "cat-5",
    name: "Sports & Outdoors",
    slug: "sports-outdoors",
    icon: "activity",
    description: "Equipment, bikes, camping gear, and fitness",
    itemCount: 97,
    color: "#000000",
  },
  {
    id: "cat-6",
    name: "Art & Collectibles",
    slug: "art-collectibles",
    icon: "image",
    description: "Paintings, antiques, coins, and rare collectibles",
    itemCount: 134,
    color: "#000000",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
