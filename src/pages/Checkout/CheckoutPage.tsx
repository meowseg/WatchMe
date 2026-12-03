import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, CreditCard, Landmark, AlertCircle, ArrowLeft } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/products';
import { BOUTIQUE_CONFIG } from '../../data/config';
import { formatPrice } from '../../utils/format';

export const CheckoutPage: React.FC = () => {
  const { cart, clearCart } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
    paymentMethod: 'card',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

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

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Valid email address is required.';
    }
    if (!form.phone.trim()) next.phone = 'Phone number is required.';
    if (!form.address.trim()) next.address = 'Street address is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.state.trim()) next.state = 'State / Region is required.';
    if (!form.postalCode.trim()) next.postalCode = 'Postal code is required.';
    if (!form.country.trim()) next.country = 'Country is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const demoOrderId = `WM-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
    const snapshot = {
      orderId: demoOrderId,
      customer: form,
      items: cartDetails.map((i) => ({
        name: i.product.name,
        reference: i.product.reference,
        quantity: i.quantity,
        price: i.product.price,
      })),
      subtotal,
      shipping,
      total,
      createdAt: new Date().toISOString(),
    };
    clearCart();
    navigate('/order-confirmation', { state: snapshot });
  };

  if (cartDetails.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl text-[#252D29] mb-3">Your Bag Is Empty</h1>
        <p className="text-sm text-[#737A75] mb-6">
          Add a timepiece to your bag before proceeding to checkout.
        </p>
        <Link
          to="/collections"
          className="inline-flex items-center gap-2 bg-[#252D29] text-white text-xs uppercase tracking-[0.14em] px-6 py-3"
        >
          Browse Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F6F2] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            to="/cart"
            className="inline-flex items-center gap-1.5 text-xs text-[#737A75] hover:text-[#252D29] mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Return to Bag
          </Link>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#252D29]">Checkout</h1>
        </div>

        {/* Clear Demo Notice */}
        <div className="mb-8 bg-[#E7ECE6] border border-[#7E8C7B]/40 p-4 flex items-start gap-3 text-xs sm:text-sm text-[#252D29]">
          <AlertCircle className="w-4 h-4 text-[#7E8C7B] shrink-0 mt-0.5" />
          <div>
            <strong>Demo Checkout Preview:</strong> This static storefront demonstrates the full checkout interface and validation flow. No real payment is charged and no live transaction is transmitted until a payment gateway is connected.
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Form */}
          <div className="lg:col-span-7 space-y-8">
            {/* Customer Information */}
            <section className="bg-[#FFFFFF] border border-[#E5E3DC] p-6 sm:p-8 space-y-5">
              <h2 className="font-serif text-2xl text-[#252D29] pb-3 border-b border-[#E5E3DC]">
                Customer Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                  />
                  {errors.fullName && <p className="text-xs text-rose-700 mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                  />
                  {errors.email && <p className="text-xs text-rose-700 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                  />
                  {errors.phone && <p className="text-xs text-rose-700 mt-1">{errors.phone}</p>}
                </div>
              </div>
            </section>

            {/* Shipping Address */}
            <section className="bg-[#FFFFFF] border border-[#E5E3DC] p-6 sm:p-8 space-y-5">
              <h2 className="font-serif text-2xl text-[#252D29] pb-3 border-b border-[#E5E3DC]">
                Shipping Address
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                  />
                  {errors.address && <p className="text-xs text-rose-700 mt-1">{errors.address}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                    City *
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                  />
                  {errors.city && <p className="text-xs text-rose-700 mt-1">{errors.city}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                    State / Province *
                  </label>
                  <input
                    type="text"
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                  />
                  {errors.state && <p className="text-xs text-rose-700 mt-1">{errors.state}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                    Postal Code *
                  </label>
                  <input
                    type="text"
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                    className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                  />
                  {errors.postalCode && <p className="text-xs text-rose-700 mt-1">{errors.postalCode}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                    Country *
                  </label>
                  <input
                    type="text"
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                  />
                  {errors.country && <p className="text-xs text-rose-700 mt-1">{errors.country}</p>}
                </div>
              </div>
            </section>

            {/* Payment Method (Demo Interface) */}
            <section className="bg-[#FFFFFF] border border-[#E5E3DC] p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-[#E5E3DC]">
                <h2 className="font-serif text-2xl text-[#252D29]">Payment Method</h2>
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#737A75]">
                  <Lock className="w-3.5 h-3.5" /> Integration Ready
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, paymentMethod: 'card' })}
                  className={`p-4 border text-left flex items-center gap-3 transition-colors ${
                    form.paymentMethod === 'card'
                      ? 'border-[#252D29] bg-[#E7ECE6]/50'
                      : 'border-[#E5E3DC] bg-[#F7F6F2]'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-[#252D29]" />
                  <div>
                    <p className="text-sm font-medium text-[#252D29]">Credit / Debit Card</p>
                    <p className="text-xs text-[#737A75]">Demo placeholder</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setForm({ ...form, paymentMethod: 'wire' })}
                  className={`p-4 border text-left flex items-center gap-3 transition-colors ${
                    form.paymentMethod === 'wire'
                      ? 'border-[#252D29] bg-[#E7ECE6]/50'
                      : 'border-[#E5E3DC] bg-[#F7F6F2]'
                  }`}
                >
                  <Landmark className="w-4 h-4 text-[#252D29]" />
                  <div>
                    <p className="text-sm font-medium text-[#252D29]">Store Bank Wire</p>
                    <p className="text-xs text-[#737A75]">Demo placeholder</p>
                  </div>
                </button>
              </div>
            </section>
          </div>

          {/* Right Order Summary */}
          <aside className="lg:col-span-5 bg-[#FFFFFF] border border-[#E5E3DC] p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-2xl text-[#252D29] pb-3 border-b border-[#E5E3DC]">
              Order Summary
            </h2>

            <ul className="space-y-4">
              {cartDetails.map(({ product, quantity }) => (
                <li key={product.id} className="flex items-center gap-4 text-sm">
                  <div className="w-16 h-16 bg-[#FFFFFF] border border-[#E5E3DC] p-1.5 shrink-0 flex items-center justify-center">
                    <img
                      src={product.images.main}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-serif text-base text-[#252D29] truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#737A75]">
                      Ref. {product.reference} &middot; Qty {quantity}
                    </p>
                  </div>
                  <span className="font-medium text-[#252D29]">
                    {formatPrice(product.price * quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#E5E3DC] space-y-2.5 text-sm">
              <div className="flex justify-between text-[#737A75]">
                <span>Subtotal</span>
                <span className="text-[#252D29]">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#737A75]">
                <span>Insured Shipping</span>
                <span className="text-[#252D29]">
                  {shipping === 0 ? 'Complimentary' : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-base font-medium text-[#252D29] pt-3 border-t border-[#E5E3DC]">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] py-4 hover:bg-[#38433d] transition-colors"
            >
              Place Demo Order
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
};
