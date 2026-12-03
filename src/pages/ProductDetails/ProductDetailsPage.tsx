import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  MessageSquare,
  ShieldCheck,
  Truck,
  ArrowLeft,
  Check,
} from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { ProductGallery } from '../../components/ProductGallery/ProductGallery';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { formatPrice } from '../../utils/format';

export const ProductDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist, addRecentlyViewed, recentlyViewed } =
    useStore();

  const product = PRODUCTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      addRecentlyViewed(product.id);
    }
  }, [product, addRecentlyViewed]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-3xl text-[#252D29] mb-3">Timepiece Not Found</h1>
        <p className="text-sm text-[#737A75] mb-6">
          The requested reference could not be located in our current catalogue.
        </p>
        <Link
          to="/collections"
          className="inline-flex items-center gap-2 bg-[#252D29] text-white text-xs uppercase tracking-[0.14em] px-6 py-3"
        >
          Return to Collections
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);

  const handleBuyNow = () => {
    addToCart(product.id, 1);
    navigate('/checkout');
  };

  const relatedProducts = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.watchType === product.watchType || p.gender === product.gender)
  ).slice(0, 4);

  const recentProducts = recentlyViewed
    .filter((id) => id !== product.id)
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 4);

  const specRows = [
    { label: 'Brand', value: product.specifications.brand },
    { label: 'Model', value: product.specifications.model },
    { label: 'Gender / Category', value: product.specifications.category },
    { label: 'Movement', value: product.specifications.movement },
    { label: 'Case Material', value: product.specifications.caseMaterial },
    { label: 'Case Diameter', value: product.specifications.caseDiameter },
    { label: 'Case Thickness', value: product.specifications.caseThickness },
    { label: 'Dial Colour', value: product.specifications.dialColour },
    { label: 'Strap / Bracelet', value: product.specifications.strapMaterial },
    { label: 'Glass / Crystal', value: product.specifications.crystal },
    { label: 'Water Resistance', value: product.specifications.waterResistance },
    ...(product.specifications.powerReserve
      ? [{ label: 'Power Reserve', value: product.specifications.powerReserve }]
      : []),
    { label: 'Warranty', value: product.specifications.warranty },
  ];

  return (
    <div className="bg-[#F7F6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-xs text-[#737A75]">
          <Link
            to="/collections"
            className="inline-flex items-center gap-1.5 hover:text-[#252D29] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Collections
          </Link>
          <span>/</span>
          <span className="text-[#252D29]">{product.name}</span>
        </div>

        {/* Main Two-Column Product Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-7">
            <ProductGallery images={product.images.gallery} productName={product.name} />
          </div>

          {/* Right: Info & Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#7E8C7B] font-medium">
                  {product.brand} &middot; Ref. {product.reference}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider px-2.5 py-1 bg-[#E7ECE6] text-[#252D29]">
                  <Check className="w-3 h-3 text-[#7E8C7B]" />
                  {product.availability}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl text-[#252D29] leading-tight">
                {product.name}
              </h1>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-2xl font-medium text-[#252D29]">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-[#737A75] line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>

              <p className="mt-5 text-sm sm:text-base text-[#737A75] leading-relaxed">
                {product.shortDescription}
              </p>
            </div>

            <div className="py-4 border-t border-b border-[#E5E3DC] space-y-2 text-xs">
              <div className="flex justify-between gap-4">
                <span className="text-[#737A75]">Colour &amp; Material</span>
                <span className="text-[#252D29] font-medium text-right">
                  {product.colourAndMaterial}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#737A75]">Movement</span>
                <span className="text-[#252D29] font-medium text-right">
                  {product.specifications.movement}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#737A75]">Case Diameter</span>
                <span className="text-[#252D29] font-medium text-right">
                  {product.specifications.caseDiameter}
                </span>
              </div>
            </div>

            {/* Purchasing Actions */}
            <div className="space-y-3">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => addToCart(product.id, 1)}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] py-4 px-6 hover:bg-[#38433d] transition-colors"
                >
                  <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
                  Add to Bag
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  className={`px-4 border transition-colors flex items-center justify-center ${
                    wishlisted
                      ? 'bg-[#E7ECE6] border-[#7E8C7B] text-[#252D29]'
                      : 'bg-[#FFFFFF] border-[#E5E3DC] text-[#252D29] hover:border-[#252D29]'
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 stroke-[1.5] ${
                      wishlisted ? 'fill-[#7E8C7B] text-[#7E8C7B]' : ''
                    }`}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full border border-[#252D29] bg-[#FFFFFF] text-[#252D29] text-xs uppercase tracking-[0.16em] py-3.5 hover:bg-[#E7ECE6]/50 transition-colors"
              >
                Buy Now
              </button>

              <Link
                to={`/inquiry?watch=${encodeURIComponent(`${product.name} (${product.reference})`)}`}
                className="w-full inline-flex items-center justify-center gap-2 border border-[#E5E3DC] bg-[#F7F6F2] text-[#252D29] text-xs uppercase tracking-[0.16em] py-3.5 hover:border-[#252D29] transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 stroke-[1.5]" />
                Send Inquiry About This Watch
              </Link>
            </div>

            {/* Warranty & Delivery Quick Notes */}
            <div className="bg-[#FFFFFF] border border-[#E5E3DC] p-5 space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#7E8C7B] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#252D29]">Warranty &amp; Registration</p>
                  <p className="text-[#737A75] mt-0.5">{product.warrantyInfo}</p>
                  <Link
                    to="/warranty"
                    className="inline-block mt-1 text-[#252D29] underline hover:text-[#7E8C7B]"
                  >
                    Register Warranty Online
                  </Link>
                </div>
              </div>
              <div className="flex items-start gap-3 pt-3 border-t border-[#E5E3DC]">
                <Truck className="w-4 h-4 text-[#7E8C7B] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#252D29]">Insured Delivery</p>
                  <p className="text-[#737A75] mt-0.5">{product.deliveryInfo}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Below-the-fold: Description + Technical Specifications */}
        <section className="mt-16 sm:mt-20 pt-12 border-t border-[#E5E3DC] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#7E8C7B] mb-2">
                Overview
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#252D29]">
                About This Timepiece
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#737A75] leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="pt-6 border-t border-[#E5E3DC] space-y-3 text-sm text-[#737A75]">
              <h3 className="font-serif text-xl text-[#252D29]">Shipping &amp; Returns</h3>
              <p>{product.deliveryInfo}</p>
              <p>
                See our{' '}
                <Link to="/shipping-policy" className="text-[#252D29] underline">
                  Shipping Policy
                </Link>{' '}
                and{' '}
                <Link to="/returns-policy" className="text-[#252D29] underline">
                  Returns Policy
                </Link>{' '}
                for configurable terms.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#7E8C7B] mb-2">
              Horological Data
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#252D29] mb-6">
              Technical Specifications
            </h2>
            <div className="bg-[#FFFFFF] border border-[#E5E3DC] divide-y divide-[#E5E3DC]">
              {specRows.map((row) => (
                <div
                  key={row.label}
                  className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                >
                  <span className="text-[#737A75]">{row.label}</span>
                  <span className="text-[#252D29] font-medium">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Watches */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 sm:mt-20 pt-12 border-t border-[#E5E3DC]">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#252D29] mb-8">
              Related Timepieces
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* Recently Viewed */}
        {recentProducts.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#E5E3DC]">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#252D29] mb-8">
              Recently Viewed
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
