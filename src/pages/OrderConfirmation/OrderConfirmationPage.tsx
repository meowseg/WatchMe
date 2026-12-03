import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { formatPrice } from '../../utils/format';

interface OrderSnapshot {
  orderId: string;
  customer: {
    fullName: string;
    email: string;
    address: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  items: {
    name: string;
    reference: string;
    quantity: number;
    price: number;
  }[];
  subtotal: number;
  shipping: number;
  total: number;
}

export const OrderConfirmationPage: React.FC = () => {
  const location = useLocation();
  const state = location.state as OrderSnapshot | null;

  return (
    <div className="bg-[#F7F6F2] py-16 sm:py-24 min-h-[75vh]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="bg-[#FFFFFF] border border-[#E5E3DC] p-8 sm:p-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-[#E7ECE6] flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-[#7E8C7B]" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#7E8C7B]">
                Demo Order Recorded
              </p>
              <h1 className="font-serif text-3xl text-[#252D29]">
                Thank You{state ? `, ${state.customer.fullName}` : ''}
              </h1>
            </div>
          </div>

          <p className="text-sm text-[#737A75] leading-relaxed mb-6">
            This is a static storefront demonstration. No real payment was processed and no live shipment has been scheduled. When connected to a live backend, an order confirmation email would be dispatched here.
          </p>

          {state && (
            <div className="border-t border-b border-[#E5E3DC] py-6 my-6 space-y-5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#737A75]">Demo Reference</span>
                <span className="font-medium text-[#252D29]">{state.orderId}</span>
              </div>

              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.14em] text-[#737A75]">Items</p>
                {state.items.map((item) => (
                  <div key={item.reference} className="flex justify-between text-[#252D29]">
                    <span>
                      {item.name} ({item.reference}) &times; {item.quantity}
                    </span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between font-medium text-[#252D29] pt-3 border-t border-[#E5E3DC]">
                <span>Demo Total</span>
                <span>{formatPrice(state.total)}</span>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] px-6 py-3.5 hover:bg-[#38433d] transition-colors"
            >
              Continue Exploring <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/warranty"
              className="inline-flex items-center gap-2 border border-[#252D29] text-[#252D29] text-xs uppercase tracking-[0.16em] px-6 py-3.5 hover:bg-[#F7F6F2] transition-colors"
            >
              Warranty Registration
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
