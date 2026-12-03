import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye } from 'lucide-react';
import { WatchProduct } from '../../types';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/format';

interface ProductCardProps {
  product: WatchProduct;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleWishlist, isInWishlist, setQuickViewProduct } = useStore();
  const wishlisted = isInWishlist(product.id);

  return (
    <article className="group flex flex-col bg-[#FFFFFF] border border-[#E5E3DC] transition-colors duration-300 hover:border-[#7E8C7B]/60">
      {/* Pure White Image Frame */}
      <div className="relative aspect-square bg-[#FFFFFF] overflow-hidden p-6 flex items-center justify-center">
        {product.badge && (
          <span
            className={`absolute top-3 left-3 z-10 text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 ${
              product.badge === 'New Arrival'
                ? 'bg-[#E7ECE6] text-[#252D29]'
                : product.badge === 'Best Seller'
                ? 'bg-[#252D29] text-[#F7F6F2]'
                : 'bg-[#C6A46A]/20 text-[#252D29]'
            }`}
          >
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className="absolute top-3 right-3 z-10 p-2 bg-[#FFFFFF]/90 text-[#737A75] hover:text-[#252D29] transition-colors"
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        >
          <Heart
            className={`w-4 h-4 stroke-[1.5] ${
              wishlisted ? 'fill-[#7E8C7B] text-[#7E8C7B]' : ''
            }`}
          />
        </button>

        <Link
          to={`/product/${product.slug}`}
          className="w-full h-full flex items-center justify-center"
        >
          <img
            src={product.images.main}
            alt={`${product.name} — ${product.reference}`}
            loading="lazy"
            className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        {/* Quick View Bar */}
        <button
          type="button"
          onClick={() => setQuickViewProduct(product)}
          className="absolute bottom-3 left-3 right-3 bg-[#F7F6F2]/95 border border-[#E5E3DC] py-2 text-[11px] uppercase tracking-[0.14em] text-[#252D29] flex items-center justify-center gap-1.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 hover:bg-[#E7ECE6]"
        >
          <Eye className="w-3.5 h-3.5 stroke-[1.5]" />
          Quick View
        </button>
      </div>

      {/* Product Metadata */}
      <div className="p-4 sm:p-5 border-t border-[#E5E3DC] flex-1 flex flex-col justify-between bg-[#FFFFFF]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#737A75]">
            {product.brand} &middot; {product.reference}
          </p>
          <Link
            to={`/product/${product.slug}`}
            className="block mt-1.5 font-serif text-lg text-[#252D29] hover:text-[#7E8C7B] transition-colors leading-snug"
          >
            {product.name}
          </Link>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-medium text-[#252D29]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#737A75] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <Link
            to={`/product/${product.slug}`}
            className="text-[11px] uppercase tracking-[0.14em] text-[#252D29] hover:text-[#7E8C7B] border-b border-[#252D29]/40 hover:border-[#7E8C7B] pb-0.5 transition-colors"
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
};
