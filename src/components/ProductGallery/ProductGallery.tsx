import React, { useState, useRef, useEffect } from 'react';
import { ZoomIn, ZoomOut, ChevronLeft, ChevronRight, X } from 'lucide-react';

interface GalleryImage {
  url: string;
  label: string;
}

interface ProductGalleryProps {
  images: GalleryImage[];
  productName: string;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({
  images,
  productName,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxZoom, setLightboxZoom] = useState(1);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
  }, [productName]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
    setLightboxZoom(1);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
    setLightboxZoom(1);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  const handleWheelZoom = (e: React.WheelEvent) => {
    e.preventDefault();
    setLightboxZoom((z) => {
      const next = e.deltaY < 0 ? z + 0.25 : z - 0.25;
      return Math.min(2.5, Math.max(1, next));
    });
  };

  const current = images[activeIndex] || images[0];

  return (
    <div className="space-y-4">
      {/* Main Image Stage — clean, centered, no aggressive hover zoom or view tags */}
      <div
        className="relative aspect-square bg-[#FFFFFF] border border-[#E5E3DC] overflow-hidden cursor-pointer select-none flex items-center justify-center"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onClick={() => {
          setLightboxZoom(1);
          setLightboxOpen(true);
        }}
      >
        <img
          src={current.url}
          alt={`${productName} — ${current.label}`}
          className="w-full h-full object-contain p-8 transition-transform duration-300 ease-out"
        />

        {/* Subtle Lightbox Trigger Icon */}
        <span
          className="absolute bottom-3 right-3 bg-[#F7F6F2]/90 border border-[#E5E3DC] p-2 text-[#252D29] pointer-events-none"
          aria-hidden="true"
        >
          <ZoomIn className="w-4 h-4 stroke-[1.5]" />
        </span>

        {/* Mobile arrows */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous image"
              className="lg:hidden absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-[#FFFFFF]/90 border border-[#E5E3DC] text-[#252D29]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next image"
              className="lg:hidden absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#FFFFFF]/90 border border-[#E5E3DC] text-[#252D29]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-2.5">
          {images.map((img, idx) => (
            <button
              key={img.url + idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${img.label}`}
              className={`aspect-square bg-[#FFFFFF] border p-1.5 transition-colors ${
                idx === activeIndex
                  ? 'border-[#252D29]'
                  : 'border-[#E5E3DC] hover:border-[#7E8C7B]'
              }`}
            >
              <img
                src={img.url}
                alt={`${productName} thumbnail — ${img.label}`}
                className="w-full h-full object-contain"
              />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#252D29]/95 flex flex-col justify-between p-4 sm:p-8 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen timepiece gallery"
          onWheel={handleWheelZoom}
        >
          <div className="flex items-center justify-between text-[#F7F6F2]">
            <div className="text-xs uppercase tracking-[0.14em] text-[#F7F6F2]/80">
              {productName} ({activeIndex + 1}/{images.length})
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLightboxZoom((z) => Math.max(1, z - 0.35))}
                className="p-2 border border-[#F7F6F2]/25 hover:bg-[#F7F6F2]/10 transition-colors"
                aria-label="Zoom out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxZoom((z) => Math.min(2.5, z + 0.35))}
                className="p-2 border border-[#F7F6F2]/25 hover:bg-[#F7F6F2]/10 transition-colors"
                aria-label="Zoom in"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="p-2 border border-[#F7F6F2]/25 hover:bg-[#F7F6F2]/10 transition-colors ml-2"
                aria-label="Close lightbox"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="relative flex-1 flex items-center justify-center overflow-hidden my-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-2 sm:left-4 z-10 p-3 bg-[#252D29]/70 border border-[#F7F6F2]/25 text-[#F7F6F2] hover:bg-[#F7F6F2]/15"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="bg-[#FFFFFF] p-6 sm:p-10 max-w-2xl w-full max-h-[75vh] aspect-square flex items-center justify-center overflow-hidden">
              <img
                src={current.url}
                alt={`${productName} — ${current.label}`}
                className="w-full h-full object-contain transition-transform duration-200"
                style={{ transform: `scale(${lightboxZoom})` }}
              />
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-2 sm:right-4 z-10 p-3 bg-[#252D29]/70 border border-[#F7F6F2]/25 text-[#F7F6F2] hover:bg-[#F7F6F2]/15"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="flex justify-center gap-2 overflow-x-auto pb-1">
            {images.map((img, idx) => (
              <button
                key={img.url + idx}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setLightboxZoom(1);
                }}
                className={`w-14 h-14 bg-[#FFFFFF] p-1 border transition-opacity ${
                  idx === activeIndex
                    ? 'border-[#C6A46A] opacity-100'
                    : 'border-transparent opacity-50 hover:opacity-80'
                }`}
              >
                <img src={img.url} alt="" className="w-full h-full object-contain" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
