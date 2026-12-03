import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Send } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

const INQUIRY_TYPES = [
  'Product Availability',
  'Price Enquiry',
  'Watch Specifications',
  'Warranty',
  'General Enquiry',
  'Other',
];

export const InquiryPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialWatch = searchParams.get('watch') || '';

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    inquiryType: 'Product Availability',
    interestedWatch: initialWatch,
    contactMethod: 'Email',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialWatch) {
      setForm((prev) => ({ ...prev, interestedWatch: initialWatch }));
    }
  }, [initialWatch]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Valid email address is required.';
    }
    if (!form.phone.trim()) next.phone = 'Phone number is required.';
    if (!form.message.trim()) next.message = 'Please enter your inquiry message.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F7F6F2] py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#7E8C7B] mb-2">
            Store Concierge
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#252D29]">
            Product Inquiry
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#737A75] max-w-xl mx-auto">
            Request availability, sizing guidance, or detailed specifications for any timepiece in our collection.
          </p>
        </div>

        {submitted ? (
          <div className="bg-[#FFFFFF] border border-[#E5E3DC] p-8 sm:p-12 text-center animate-fade-in">
            <div className="w-12 h-12 rounded-full bg-[#E7ECE6] flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-6 h-6 text-[#7E8C7B]" />
            </div>
            <h2 className="font-serif text-3xl text-[#252D29] mb-3">
              Inquiry Prepared (Demo)
            </h2>
            <p className="text-sm text-[#737A75] max-w-md mx-auto leading-relaxed mb-6">
              Thank you, <strong className="text-[#252D29]">{form.fullName}</strong>. Your inquiry regarding{' '}
              <strong className="text-[#252D29]">
                {form.interestedWatch || form.inquiryType}
              </strong>{' '}
              has been validated. Connect a CRM or email handler to dispatch live inquiries to the store team.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] px-7 py-3.5"
            >
              Send Another Inquiry
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-[#FFFFFF] border border-[#E5E3DC] p-6 sm:p-10 space-y-5"
            noValidate
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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

              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                  Inquiry Type
                </label>
                <select
                  value={form.inquiryType}
                  onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                  className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                >
                  {INQUIRY_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                  Preferred Contact Method
                </label>
                <select
                  value={form.contactMethod}
                  onChange={(e) => setForm({ ...form, contactMethod: e.target.value })}
                  className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                >
                  <option value="Email">Email</option>
                  <option value="Phone">Phone</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                  Interested Watch / Model
                </label>
                <input
                  type="text"
                  list="inquiry-watch-list"
                  value={form.interestedWatch}
                  onChange={(e) => setForm({ ...form, interestedWatch: e.target.value })}
                  placeholder="Select or enter a timepiece name or reference"
                  className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                />
                <datalist id="inquiry-watch-list">
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={`${p.name} (${p.reference})`} />
                  ))}
                </datalist>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share your questions regarding availability, wrist sizing, or specifications..."
                  className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                />
                {errors.message && <p className="text-xs text-rose-700 mt-1">{errors.message}</p>}
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] py-4 hover:bg-[#38433d] transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              Submit Inquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
