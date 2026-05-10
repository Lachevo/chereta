import { getProductById } from "@/lib/data";
import { notFound } from "next/navigation";
import ImageGallery from "@/components/ImageGallery";
import BidPanel from "@/components/BidPanel";
import BidHistory from "@/components/BidHistory";
import CountdownTimer from "@/components/CountdownTimer";
import { getConditionLabel, getConditionColor } from "@/lib/utils";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params;
  const product = await getProductById(resolvedParams.id);

  if (!product) {
    notFound();
  }

  // Ensure there's always at least one image to prevent gallery crashing
  const safeImages = product.images && product.images.length > 0 
    ? product.images 
    : ["https://images.unsplash.com/photo-1560393464-5c69a73c5770?auto=format&fit=crop&q=80"];

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 lg:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Left Column - Images & Details */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-8">
          <ImageGallery images={safeImages} />

          <div className="bg-surface rounded-2xl border border-border p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Description</h2>
            <div className="prose prose-sm sm:prose-base prose-gray max-w-none">
              <p className="text-text-muted leading-relaxed whitespace-pre-line">{product.description}</p>
            </div>

            <hr className="my-8 border-border" />

            <h2 className="text-2xl font-bold text-foreground mb-4">Item Specifics</h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              <div className="flex justify-between sm:block py-3 sm:py-0 border-b border-border sm:border-0">
                <dt className="text-sm font-medium text-text-muted mb-1">Condition</dt>
                <dd className={`text-sm font-semibold ${getConditionColor(product.condition)}`}>
                  {getConditionLabel(product.condition)}
                </dd>
              </div>
              <div className="flex justify-between sm:block py-3 sm:py-0 border-b border-border sm:border-0">
                <dt className="text-sm font-medium text-text-muted mb-1">Category</dt>
                <dd className="text-sm font-medium text-foreground capitalize">{product.categorySlug.replace('-', ' ')}</dd>
              </div>
              <div className="flex justify-between sm:block py-3 sm:py-0 border-b border-border sm:border-0">
                <dt className="text-sm font-medium text-text-muted mb-1">Item ID</dt>
                <dd className="text-sm font-medium text-foreground uppercase">{product.id.split('-')[0]}</dd>
              </div>
              <div className="flex justify-between sm:block py-3 sm:py-0 border-b border-border sm:border-0">
                <dt className="text-sm font-medium text-text-muted mb-1">Listed On</dt>
                <dd className="text-sm font-medium text-foreground">{new Date(product.createdAt).toLocaleDateString()}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right Column - Bidding & Info */}
        <div className="lg:col-span-5 xl:col-span-4">
          <div className="sticky top-24 space-y-6">
            
            <div className="bg-surface rounded-2xl border border-border p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <span className={`px-2.5 py-1 text-xs font-semibold rounded-md bg-white border border-border ${getConditionColor(product.condition)}`}>
                  {getConditionLabel(product.condition)}
                </span>
                {product.featured && (
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-accent-yellow text-primary-navy">
                    Featured
                  </span>
                )}
              </div>
              
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 leading-tight">
                {product.title}
              </h1>

              <div className="flex items-center gap-2 text-sm text-text-muted mb-6 bg-white px-3 py-2 rounded-lg border border-border w-fit">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {product.location}
              </div>

              <div className="mb-6 pb-6 border-b border-border flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-text-muted mb-1">Time Remaining</p>
                  <CountdownTimer endTime={product.endTime} size="lg" />
                </div>
              </div>

              <BidPanel product={product} />
            </div>

            <div className="bg-surface rounded-2xl border border-border p-6 shadow-sm">
              <h3 className="text-lg font-bold text-foreground mb-4">Seller Information</h3>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white border border-border flex items-center justify-center text-primary-blue font-bold text-lg">
                  {product.seller.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{product.seller.name}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <svg className="w-4 h-4 text-accent-yellow" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm font-medium text-foreground">{product.seller.rating}</span>
                    <span className="text-sm text-text-muted ml-1">(12 reviews)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface rounded-2xl border border-border p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-foreground">Bid History</h3>
                <span className="text-sm text-text-muted">{product.bidCount} bids total</span>
              </div>
              <BidHistory bids={[
                { id: "1", amount: product.currentBid, bidderName: "Anon***5", timestamp: new Date(Date.now() - 3600000).toISOString() },
                { id: "2", amount: product.currentBid - 500, bidderName: "User***9", timestamp: new Date(Date.now() - 7200000).toISOString() },
              ]} />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
