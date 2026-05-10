import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase/server";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chereta — Ethiopia's Online Auction Marketplace",
  description:
    "Bid on vehicles, electronics, fashion, and more. Chereta is Ethiopia's leading auction platform where sellers list and buyers compete for the best deals.",
  keywords: ["auction", "Ethiopia", "marketplace", "bidding", "buy", "sell", "chereta"],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {/* Pass the user object to Navbar */}
        <Navbar user={user} />
        {/* pt accounts for top nav (80px) + secondary nav (52px) */}
        <main className="flex-1 pt-[80px] lg:pt-[132px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
