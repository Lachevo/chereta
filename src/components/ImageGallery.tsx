"use client";

import { useState } from "react";

export default function ImageGallery({ images, title }: { images: string[]; title: string }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div className="space-y-4">
      {/* Main Image Viewport */}
      <div className="relative aspect-[4/3] bg-surface border border-border rounded-lg overflow-hidden flex items-center justify-center">
        <svg className="w-16 h-16 text-border" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>

        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur-sm border border-border px-2 py-1 rounded-sm text-[10px] font-medium tracking-wider uppercase text-text-muted">
            {selectedIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
          {images.map((_, idx) => (
            <button
              key={idx}
              aria-label={`View image ${idx + 1}`}
              onClick={() => setSelectedIndex(idx)}
              className={`relative flex-shrink-0 w-20 aspect-square bg-surface border rounded-md flex items-center justify-center transition-colors ${idx === selectedIndex ? "border-primary" : "border-border hover:border-text-muted"}`}
            >
              <svg className="w-6 h-6 text-border" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
