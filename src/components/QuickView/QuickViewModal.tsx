import React from 'react';
import { Link } from 'react-router-dom';
import { X, Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/format';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isInWishlist } =
    useStore();

  if (!quickViewProduct) return null;

  const wishlisted = isInWishlist(quickViewProduct.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${quickViewProduct.name}`}
    >
      <div
        className="fixed inset-0 bg-[#252D29]/45 backdrop-blur-[2px]"
        onClick={() => setQuickViewProduct(null)}
      />
      <div className="relative bg-[#F7F6F2] border border-[#E5E3DC] w-full max-w-3xl shadow-2xl overflow-hidden animate-fade-in">
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-10 p-2 bg-[#FFFFFF]/90 text-[#252D29] hover:text-[#7E8C7B] border border-[#E5E3DC] transition-colors"
          aria-label="Close quick view"
        >
          <X className="w-4 h-4 stroke-[1.5]" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="bg-[#FFFFFF] p-8 flex items-center justify-center aspect-square border-b md:border-b-0 md:border-r border-[#E5E3DC]">
            <img
              src={quickViewProduct.images.main}
              alt={quickViewProduct.name}
              className="w-full h-full object-contain max-h-80"
            />
          </div>

          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#7E8C7B] font-medium">
                  {quickViewProduct.brand} &middot; Ref. {quickViewProduct.reference}
                </span>
                <span className="text-[11px] uppercase tracking-wider px-2 py-0.5 bg-[#E7ECE6] text-[#252D29]">
                  {quickViewProduct.availability}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl text-[#252D29] leading-tight">
                {quickViewProduct.name}
              </h3>

              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-lg font-medium text-[#252D29]">
                  {formatPrice(quickViewProduct.price)}
                </span>
                {quickViewProduct.originalPrice && (
                  <span className="text-sm text-[#737A75] line-through">
                    {formatPrice(quickViewProduct.originalPrice)}
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm text-[#737A75] leading-relaxed">
                {quickViewProduct.shortDescription}
              </p>

              <dl className="mt-5 pt-4 border-t border-[#E5E3DC] grid grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-[#737A75]">Movement</dt>
                  <dd className="text-[#252D29] font-medium mt-0.5">
                    {quickViewProduct.specifications.movement}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#737A75]">Case Diameter</dt>
                  <dd className="text-[#252D29] font-medium mt-0.5">
                    {quickViewProduct.specifications.caseDiameter}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 space-y-2.5">
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickViewProduct.id, 1);
                    setQuickViewProduct(null);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#252D29] text-white text-xs uppercase tracking-[0.14em] py-3.5 px-4 hover:bg-[#38433d] transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Add to Bag
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  className={`px-3.5 border transition-colors flex items-center justify-center ${
                    wishlisted
                      ? 'border-[#7E8C7B] bg-[#E7ECE6] text-[#252D29]'
                      : 'border-[#E5E3DC] bg-[#FFFFFF] text-[#252D29] hover:border-[#252D29]'
                  }`}
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-[#7E8C7B] text-[#7E8C7B]' : ''}`} />
                </button>
              </div>

              <Link
                to={`/product/${quickViewProduct.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="w-full inline-flex items-center justify-center gap-2 border border-[#252D29] text-[#252D29] text-xs uppercase tracking-[0.14em] py-3 hover:bg-[#FFFFFF] transition-colors"
              >
                View Full Details <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
