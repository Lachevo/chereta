import { Product, Bid } from "./types";

function futureDate(days: number, hours: number = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(d.getHours() + hours);
  return d.toISOString();
}

function pastDate(minutes: number): string {
  const d = new Date();
  d.setMinutes(d.getMinutes() - minutes);
  return d.toISOString();
}

export const products: Product[] = [
  {
    id: "prod-1",
    title: "2022 Toyota Land Cruiser V8",
    description: "Well-maintained Toyota Land Cruiser V8 with low mileage. Full service history, leather interior, sunroof, 4WD.",
    images: ["/products/landcruiser-1.jpg"],
    categoryId: "cat-1", categorySlug: "vehicles", condition: "like-new",
    startingPrice: 4500000, currentBid: 5200000, bidCount: 23,
    seller: { name: "Abebe Motors", rating: 4.8, totalSales: 47 },
    endTime: futureDate(2, 5), featured: true, location: "Addis Ababa",
  },
  {
    id: "prod-2",
    title: "2019 Bajaj Boxer 150 Motorcycle",
    description: "Reliable Bajaj Boxer 150cc motorcycle. Great fuel economy, recent service. Ideal for city commuting.",
    images: ["/products/bajaj-1.jpg"],
    categoryId: "cat-1", categorySlug: "vehicles", condition: "good",
    startingPrice: 45000, currentBid: 52000, bidCount: 8,
    seller: { name: "Dawit G.", rating: 4.5, totalSales: 12 },
    endTime: futureDate(1, 3), featured: false, location: "Hawassa",
  },
  {
    id: "prod-3",
    title: "2020 Hyundai Tucson SUV",
    description: "Hyundai Tucson in excellent condition. Automatic transmission, reverse camera, Bluetooth.",
    images: ["/products/tucson-1.jpg"],
    categoryId: "cat-1", categorySlug: "vehicles", condition: "like-new",
    startingPrice: 2800000, currentBid: 3100000, bidCount: 15,
    seller: { name: "Selam Cars", rating: 4.9, totalSales: 89 },
    endTime: futureDate(3), featured: true, location: "Addis Ababa",
  },
  {
    id: "prod-4",
    title: 'Samsung 65" QLED 4K Smart TV',
    description: "Samsung QLED 65-inch 4K UHD Smart TV. Quantum dot technology, HDR10+, built-in apps.",
    images: ["/products/samsung-tv-1.jpg"],
    categoryId: "cat-2", categorySlug: "electronics", condition: "like-new",
    startingPrice: 85000, currentBid: 97000, bidCount: 19,
    seller: { name: "TechZone ET", rating: 4.7, totalSales: 156 },
    endTime: futureDate(0, 8), featured: true, location: "Addis Ababa",
  },
  {
    id: "prod-5",
    title: 'MacBook Pro 14" M3 Pro 2024',
    description: "Apple MacBook Pro 14-inch with M3 Pro chip, 18GB RAM, 512GB SSD. Space Black. Under warranty.",
    images: ["/products/macbook-1.jpg"],
    categoryId: "cat-2", categorySlug: "electronics", condition: "like-new",
    startingPrice: 180000, currentBid: 210000, bidCount: 31,
    seller: { name: "Apple Reseller ET", rating: 4.9, totalSales: 234 },
    endTime: futureDate(1, 12), featured: true, location: "Addis Ababa",
  },
  {
    id: "prod-6",
    title: "iPhone 15 Pro Max 256GB",
    description: "iPhone 15 Pro Max in Natural Titanium. 256GB storage, excellent battery health (96%).",
    images: ["/products/iphone-1.jpg"],
    categoryId: "cat-2", categorySlug: "electronics", condition: "good",
    startingPrice: 75000, currentBid: 89000, bidCount: 27,
    seller: { name: "Kidist M.", rating: 4.6, totalSales: 34 },
    endTime: futureDate(0, 4), featured: false, location: "Bahir Dar",
  },
  {
    id: "prod-7",
    title: "Sony PlayStation 5 Bundle",
    description: "PS5 Disc Edition with 2 controllers, 5 games. HDMI 2.1 cable included.",
    images: ["/products/ps5-1.jpg"],
    categoryId: "cat-10", categorySlug: "gaming", condition: "good",
    startingPrice: 45000, currentBid: 55000, bidCount: 14,
    seller: { name: "GameHub ET", rating: 4.4, totalSales: 67 },
    endTime: futureDate(2), featured: true, location: "Addis Ababa",
  },
  {
    id: "prod-8",
    title: "Italian Leather Sofa Set (3+2+1)",
    description: "Premium Italian leather sofa set with 3-seater, 2-seater, and armchair. Solid wood frame.",
    images: ["/products/sofa-1.jpg"],
    categoryId: "cat-3", categorySlug: "home-garden", condition: "like-new",
    startingPrice: 120000, currentBid: 145000, bidCount: 11,
    seller: { name: "Luxury Homes ET", rating: 4.8, totalSales: 23 },
    endTime: futureDate(4), featured: false, location: "Addis Ababa",
  },
  {
    id: "prod-9",
    title: "Samsung French Door Refrigerator",
    description: "Samsung 28 cu.ft. French Door refrigerator with ice maker. Stainless steel, energy efficient.",
    images: ["/products/fridge-1.jpg"],
    categoryId: "cat-3", categorySlug: "home-garden", condition: "good",
    startingPrice: 65000, currentBid: 72000, bidCount: 7,
    seller: { name: "Solomon T.", rating: 4.3, totalSales: 8 },
    endTime: futureDate(3, 6), featured: false, location: "Adama",
  },
  {
    id: "prod-10",
    title: "Handwoven Ethiopian Habesha Kemis",
    description: "Set of 3 authentic hand-woven Habesha Kemis dresses with tibeb embroidery. Traditional Dorze craftsmanship.",
    images: ["/products/habesha-1.jpg"],
    categoryId: "cat-4", categorySlug: "fashion", condition: "new",
    startingPrice: 15000, currentBid: 22000, bidCount: 18,
    seller: { name: "Dorze Textiles", rating: 4.9, totalSales: 145 },
    endTime: futureDate(5), featured: true, location: "Addis Ababa",
  },
  {
    id: "prod-11",
    title: "Nike Air Jordan 1 Retro High OG",
    description: "Brand new Air Jordan 1 Retro High OG Chicago. Size 43 EU. Deadstock with original box.",
    images: ["/products/jordan-1.jpg"],
    categoryId: "cat-4", categorySlug: "fashion", condition: "new",
    startingPrice: 18000, currentBid: 25000, bidCount: 22,
    seller: { name: "SneakerHead ET", rating: 4.7, totalSales: 78 },
    endTime: futureDate(1, 8), featured: false, location: "Addis Ababa",
  },
  {
    id: "prod-12",
    title: "Original Ethiopian Orthodox Icon Painting",
    description: "Hand-painted Ethiopian Orthodox icon on wood panel. Depicts Saint George. Gold leaf details.",
    images: ["/products/icon-1.jpg"],
    categoryId: "cat-6", categorySlug: "art-collectibles", condition: "good",
    startingPrice: 35000, currentBid: 48000, bidCount: 9,
    seller: { name: "Meskel Art Gallery", rating: 4.8, totalSales: 34 },
    endTime: futureDate(6), featured: true, location: "Lalibela",
  },
  {
    id: "prod-13",
    title: "Rolex Submariner Date 41mm",
    description: "Rolex Submariner Date ref. 126610LN. Black dial, Oystersteel. Complete set with box and papers.",
    images: ["/products/rolex-1.jpg"],
    categoryId: "cat-9", categorySlug: "jewelry-watches", condition: "like-new",
    startingPrice: 850000, currentBid: 920000, bidCount: 12,
    seller: { name: "Time Piece ET", rating: 5.0, totalSales: 19 },
    endTime: futureDate(1, 16), featured: true, location: "Addis Ababa",
  },
  {
    id: "prod-14",
    title: "24K Gold Ethiopian Cross Necklace",
    description: "Handcrafted 24K gold Ethiopian cross pendant. Traditional Axumite design. Weight: 28g.",
    images: ["/products/gold-cross-1.jpg"],
    categoryId: "cat-9", categorySlug: "jewelry-watches", condition: "new",
    startingPrice: 120000, currentBid: 155000, bidCount: 16,
    seller: { name: "Axum Gold", rating: 4.9, totalSales: 56 },
    endTime: futureDate(2, 10), featured: false, location: "Axum",
  },
  {
    id: "prod-15",
    title: "Giant Defy Advanced Pro Road Bike",
    description: "Giant Defy Advanced Pro carbon road bike. Shimano Ultegra, hydraulic disc brakes. Less than 2000km.",
    images: ["/products/bike-1.jpg"],
    categoryId: "cat-5", categorySlug: "sports-outdoors", condition: "like-new",
    startingPrice: 95000, currentBid: 112000, bidCount: 6,
    seller: { name: "CycleHub ET", rating: 4.6, totalSales: 21 },
    endTime: futureDate(4, 12), featured: false, location: "Addis Ababa",
  },
  {
    id: "prod-16",
    title: "CAT 320D Excavator 2018",
    description: "Caterpillar 320D hydraulic excavator. 5,200 hours. Well-maintained with service records.",
    images: ["/products/excavator-1.jpg"],
    categoryId: "cat-7", categorySlug: "industrial", condition: "good",
    startingPrice: 3200000, currentBid: 3500000, bidCount: 5,
    seller: { name: "Heavy Equip ET", rating: 4.5, totalSales: 15 },
    endTime: futureDate(7), featured: false, location: "Dire Dawa",
  },
  {
    id: "prod-17",
    title: "Rare First Edition - Fikir Eske Mekabir",
    description: "First edition print of Haddis Alemayehu's masterpiece. Published 1968. A collector's item.",
    images: ["/products/book-1.jpg"],
    categoryId: "cat-8", categorySlug: "books-media", condition: "fair",
    startingPrice: 8000, currentBid: 15000, bidCount: 13,
    seller: { name: "Rare Books ET", rating: 4.7, totalSales: 42 },
    endTime: futureDate(3, 18), featured: false, location: "Addis Ababa",
  },
  {
    id: "prod-18",
    title: "Complete Baby Nursery Set",
    description: "Full nursery set: crib, changing table, wardrobe, and rocking chair. Solid wood, white finish.",
    images: ["/products/nursery-1.jpg"],
    categoryId: "cat-11", categorySlug: "baby-kids", condition: "like-new",
    startingPrice: 35000, currentBid: 42000, bidCount: 9,
    seller: { name: "Hanna B.", rating: 4.8, totalSales: 7 },
    endTime: futureDate(2, 14), featured: false, location: "Addis Ababa",
  },
  {
    id: "prod-19",
    title: "Toyota Hilux 2GD Engine Complete",
    description: "Complete 2GD-FTV 2.4L diesel engine from 2021 Toyota Hilux. 45,000km. Includes turbo and ECU.",
    images: ["/products/engine-1.jpg"],
    categoryId: "cat-12", categorySlug: "auto-parts", condition: "good",
    startingPrice: 180000, currentBid: 210000, bidCount: 7,
    seller: { name: "ET Auto Parts", rating: 4.4, totalSales: 89 },
    endTime: futureDate(5, 6), featured: false, location: "Addis Ababa",
  },
  {
    id: "prod-20",
    title: "DJI Mavic 3 Pro Drone Kit",
    description: "DJI Mavic 3 Pro with Fly More Combo. Triple camera, 43-min flight time. 3 batteries included.",
    images: ["/products/drone-1.jpg"],
    categoryId: "cat-2", categorySlug: "electronics", condition: "like-new",
    startingPrice: 120000, currentBid: 145000, bidCount: 11,
    seller: { name: "DroneET", rating: 4.6, totalSales: 18 },
    endTime: futureDate(1, 6), featured: true, location: "Addis Ababa",
  },
  {
    id: "prod-21",
    title: "Custom Gaming PC - RTX 4080",
    description: "High-end custom gaming PC: i9-14900K, RTX 4080 Super, 64GB DDR5, 2TB NVMe. RGB liquid cooled.",
    images: ["/products/gaming-pc-1.jpg"],
    categoryId: "cat-10", categorySlug: "gaming", condition: "like-new",
    startingPrice: 280000, currentBid: 320000, bidCount: 16,
    seller: { name: "PC Master ET", rating: 4.7, totalSales: 43 },
    endTime: futureDate(1, 2), featured: true, location: "Addis Ababa",
  },
  {
    id: "prod-22",
    title: "Louis Vuitton Neverfull MM Tote",
    description: "Authentic LV Neverfull MM in Monogram canvas. Comes with pochette, dust bag, and receipt.",
    images: ["/products/lv-1.jpg"],
    categoryId: "cat-4", categorySlug: "fashion", condition: "like-new",
    startingPrice: 95000, currentBid: 118000, bidCount: 20,
    seller: { name: "Luxury Finds ET", rating: 4.9, totalSales: 67 },
    endTime: futureDate(0, 12), featured: true, location: "Addis Ababa",
  },
];

export function generateBidHistory(productId: string): Bid[] {
  const product = products.find((p) => p.id === productId);
  if (!product) return [];
  const bidders = ["Tewodros A.", "Sara M.", "Yohannes K.", "Meron T.", "Bereket H.",
    "Tigist W.", "Daniel F.", "Hiwot S.", "Getachew L.", "Alem B."];
  const bids: Bid[] = [];
  const count = Math.min(product.bidCount, 10);
  const step = (product.currentBid - product.startingPrice) / count;
  for (let i = 0; i < count; i++) {
    bids.push({
      id: `bid-${productId}-${i}`, productId,
      bidderName: bidders[i % bidders.length],
      amount: Math.round(product.startingPrice + step * (i + 1)),
      timestamp: pastDate((count - i) * 47),
    });
  }
  return bids.reverse();
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
export function getProductsByCategory(slug: string): Product[] {
  return products.filter((p) => p.categorySlug === slug);
}
export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return products.filter((p) =>
    p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
  );
}
