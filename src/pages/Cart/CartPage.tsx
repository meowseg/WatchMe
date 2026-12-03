import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/products';
import { BOUTIQUE_CONFIG } from '../../data/config';
import { formatPrice } from '../../utils/format';

export const CartPage: React.FC = () => {
  const { cart, updateCartQuantity, removeFromCart } = useStore();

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
    <div className="bg-[#F7F6F2] min-h-[70vh] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#7E8C7B] mb-2">
            Your Selection
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#252D29]">Shopping Bag</h1>
        </div>

        {cartDetails.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#E5E3DC] p-12 sm:p-16 text-center max-w-xl mx-auto">
            <div className="w-14 h-14 rounded-full bg-[#E7ECE6] flex items-center justify-center mx-auto mb-5">
              <ShoppingBag className="w-6 h-6 text-[#7E8C7B] stroke-[1.5]" />
            </div>
            <h2 className="font-serif text-2xl text-[#252D29] mb-2">
              Your shopping bag is currently empty
            </h2>
            <p className="text-sm text-[#737A75] mb-8">
              Discover our curated collection of classic, chronograph, and automatic watches.
            </p>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] px-7 py-3.5 hover:bg-[#38433d] transition-colors"
            >
              Continue Shopping <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Cart Items */}
            <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#E5E3DC] divide-y divide-[#E5E3DC]">
              {cartDetails.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5"
                >
                  <Link
                    to={`/product/${product.slug}`}
                    className="w-24 h-28 bg-[#FFFFFF] border border-[#E5E3DC] p-2 shrink-0 flex items-center justify-center"
                  >
                    <img
                      src={product.images.main}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#737A75]">
                      {product.brand} &middot; Ref. {product.reference}
                    </p>
                    <Link
                      to={`/product/${product.slug}`}
                      className="font-serif text-xl text-[#252D29] hover:text-[#7E8C7B] transition-colors"
                    >
                      {product.name}
                    </Link>
                    <p className="text-sm text-[#737A75] mt-1">
                      Unit Price: {formatPrice(product.price)}
                    </p>
                  </div>

                  <div className="flex items-center gap-6 self-end sm:self-center">
                    <div className="inline-flex items-center border border-[#E5E3DC] bg-[#F7F6F2]">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(product.id, quantity - 1)}
                        className="p-2 text-[#252D29] hover:bg-[#E7ECE6] transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 text-sm font-medium text-[#252D29]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(product.id, quantity + 1)}
                        className="p-2 text-[#252D29] hover:bg-[#E7ECE6] transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right min-w-[85px]">
                      <p className="text-base font-medium text-[#252D29]">
                        {formatPrice(product.price * quantity)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      className="p-2 text-[#737A75] hover:text-[#252D29] transition-colors"
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 className="w-4 h-4 stroke-[1.5]" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <aside className="lg:col-span-4 bg-[#FFFFFF] border border-[#E5E3DC] p-6 sm:p-8 space-y-5">
              <h2 className="font-serif text-2xl text-[#252D29] pb-3 border-b border-[#E5E3DC]">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-[#737A75]">
                  <span>Subtotal</span>
                  <span className="text-[#252D29]">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#737A75]">
                  <span>Shipping Estimate</span>
                  <span className="text-[#252D29]">
                    {shipping === 0 ? 'Complimentary' : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-medium text-[#252D29] pt-3 border-t border-[#E5E3DC]">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <Link
                  to="/checkout"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] py-4 hover:bg-[#38433d] transition-colors"
                >
                  Proceed to Checkout <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/collections"
                  className="w-full inline-flex items-center justify-center gap-2 border border-[#252D29] text-[#252D29] text-xs uppercase tracking-[0.16em] py-3.5 hover:bg-[#F7F6F2] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
