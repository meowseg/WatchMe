import React from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/products';
import { BOUTIQUE_CONFIG } from '../../data/config';
import { formatPrice } from '../../utils/format';

export const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, setIsCartOpen, updateCartQuantity, removeFromCart } = useStore();

  if (!isCartOpen) return null;

  const cartDetails = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = cartDetails.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shipping =
    subtotal === 0
      ? 0
      : subtotal >= BOUTIQUE_CONFIG.shipping.freeShippingThreshold
      ? 0
      : BOUTIQUE_CONFIG.shipping.standardShippingFee;
  const total = subtotal + shipping;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#252D29]/40 backdrop-blur-[2px]"
        onClick={() => setIsCartOpen(false)}
      />
      <aside
        className="relative w-full max-w-md bg-[#F7F6F2] h-full shadow-2xl flex flex-col justify-between animate-fade-in"
        aria-label="Shopping bag"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E5E3DC] bg-[#FFFFFF] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#252D29] stroke-[1.5]" />
            <h2 className="font-serif text-xl text-[#252D29]">Shopping Bag</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 text-[#737A75] hover:text-[#252D29] transition-colors"
            aria-label="Close shopping bag"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {cartDetails.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-full bg-[#E7ECE6] flex items-center justify-center mb-4">
                <ShoppingBag className="w-5 h-5 text-[#7E8C7B] stroke-[1.5]" />
              </div>
              <p className="font-serif text-xl text-[#252D29] mb-2">
                Your shopping bag is empty
              </p>
              <p className="text-sm text-[#737A75] max-w-xs mb-6">
                Explore our curated collection of classic, chronograph, and automatic timepieces.
              </p>
              <Link
                to="/collections"
                onClick={() => setIsCartOpen(false)}
                className="inline-flex items-center gap-2 bg-[#252D29] text-white text-xs uppercase tracking-[0.14em] px-6 py-3 hover:bg-[#38433d] transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="space-y-5">
              {cartDetails.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex gap-4 pb-5 border-b border-[#E5E3DC]"
                >
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={() => setIsCartOpen(false)}
                    className="w-20 h-24 bg-[#FFFFFF] border border-[#E5E3DC] shrink-0 flex items-center justify-center p-2"
                  >
                    <img
                      src={product.images.main}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="font-serif text-base text-[#252D29] hover:text-[#7E8C7B] transition-colors leading-snug"
                        >
                          {product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          className="text-[#737A75] hover:text-[#252D29] p-1"
                          aria-label={`Remove ${product.name}`}
                        >
                          <Trash2 className="w-4 h-4 stroke-[1.5]" />
                        </button>
                      </div>
                      <p className="text-xs text-[#737A75] mt-0.5">
                        Ref. {product.reference}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#E5E3DC] bg-[#FFFFFF]">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(product.id, quantity - 1)}
                          className="p-1.5 text-[#252D29] hover:bg-[#E7ECE6] transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-xs font-medium text-[#252D29]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(product.id, quantity + 1)}
                          className="p-1.5 text-[#252D29] hover:bg-[#E7ECE6] transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-medium text-[#252D29]">
                        {formatPrice(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cartDetails.length > 0 && (
          <div className="p-6 bg-[#FFFFFF] border-t border-[#E5E3DC] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#737A75]">
                <span>Subtotal</span>
                <span className="text-[#252D29]">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#737A75]">
                <span>Insured Shipping Estimate</span>
                <span className="text-[#252D29]">
                  {shipping === 0 ? 'Complimentary' : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-base font-medium text-[#252D29] pt-2 border-t border-[#E5E3DC]">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <Link
                to="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#252D29] text-white text-xs uppercase tracking-[0.14em] py-3.5 hover:bg-[#38433d] transition-colors"
              >
                Proceed to Checkout <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/cart"
                onClick={() => setIsCartOpen(false)}
                className="w-full inline-flex items-center justify-center border border-[#252D29] text-[#252D29] text-xs uppercase tracking-[0.14em] py-3 hover:bg-[#F7F6F2] transition-colors"
              >
                View Full Bag
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
