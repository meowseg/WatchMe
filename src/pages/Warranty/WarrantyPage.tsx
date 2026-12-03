import React, { useState } from 'react';
import { ShieldCheck, Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];

export const WarrantyPage: React.FC = () => {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    brand: '',
    model: '',
    serialNumber: '',
    purchaseDate: '',
    purchaseLocation: '',
    invoiceNumber: '',
    notes: '',
    consent: false,
  });
  const [invoiceFile, setInvoiceFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const brands = Array.from(new Set(PRODUCTS.map((p) => p.brand)));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setInvoiceFile(null);
      return;
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        invoiceFile: 'Please upload a PDF, JPG, PNG, or WEBP file.',
      }));
      setInvoiceFile(null);
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        invoiceFile: 'File size must not exceed 5 MB.',
      }));
      setInvoiceFile(null);
      return;
    }
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.invoiceFile;
      return copy;
    });
    setInvoiceFile(file);
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = 'Customer full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) next.phone = 'Phone number is required.';
    if (!form.brand.trim()) next.brand = 'Watch brand is required.';
    if (!form.model.trim()) next.model = 'Watch model is required.';
    if (!form.serialNumber.trim()) next.serialNumber = 'Model / serial number is required.';
    if (!form.purchaseDate) next.purchaseDate = 'Date of purchase is required.';
    if (!form.purchaseLocation.trim()) next.purchaseLocation = 'Purchase location is required.';
    if (!form.invoiceNumber.trim()) next.invoiceNumber = 'Invoice number is required.';
    if (!invoiceFile) next.invoiceFile = 'Please upload your purchase invoice.';
    if (!form.consent) next.consent = 'Please confirm the privacy consent to continue.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F7F6F2] py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#7E8C7B] mb-2">
            After-Sales Care
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#252D29]">
            Warranty Registration
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#737A75] max-w-xl mx-auto">
            Submit your timepiece and purchase details below. Your submission will be prepared for our store warranty records.
          </p>
        </div>

        {submitted ? (
          <div className="bg-[#FFFFFF] border border-[#E5E3DC] p-8 sm:p-12 text-center animate-fade-in">
            <div className="w-12 h-12 rounded-full bg-[#E7ECE6] flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-6 h-6 text-[#7E8C7B]" />
            </div>
            <h2 className="font-serif text-3xl text-[#252D29] mb-3">
              Registration Details Received (Demo)
            </h2>
            <p className="text-sm text-[#737A75] max-w-md mx-auto leading-relaxed mb-6">
              Thank you, <strong className="text-[#252D29]">{form.fullName}</strong>. Your warranty registration payload for{' '}
              <strong className="text-[#252D29]">
                {form.brand} {form.model}
              </strong>{' '}
              (Serial: {form.serialNumber}) has been validated. Official warranty activation occurs once a backend service is connected.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setInvoiceFile(null);
              }}
              className="bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] px-7 py-3.5 hover:bg-[#38433d] transition-colors"
            >
              Submit Another Timepiece
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-[#FFFFFF] border border-[#E5E3DC] p-6 sm:p-10 space-y-6"
            noValidate
          >
            <div className="bg-[#E7ECE6]/70 border border-[#7E8C7B]/30 p-4 flex items-start gap-3 text-xs text-[#252D29]">
              <AlertCircle className="w-4 h-4 text-[#7E8C7B] shrink-0 mt-0.5" />
              <span>
                Static Preview Notice: This form validates all required fields and invoice attachments locally and is ready for CRM/API integration. Official warranty records are confirmed by our store once connected.
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                  Customer Full Name *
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
                  Watch Brand *
                </label>
                <input
                  type="text"
                  list="watch-brands"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  placeholder="Select or type brand"
                  className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                />
                <datalist id="watch-brands">
                  {brands.map((b) => (
                    <option key={b} value={b} />
                  ))}
                </datalist>
                {errors.brand && <p className="text-xs text-rose-700 mt-1">{errors.brand}</p>}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                  Watch Model *
                </label>
                <input
                  type="text"
                  value={form.model}
                  onChange={(e) => setForm({ ...form, model: e.target.value })}
                  className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                />
                {errors.model && <p className="text-xs text-rose-700 mt-1">{errors.model}</p>}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                  Model / Serial Number *
                </label>
                <input
                  type="text"
                  value={form.serialNumber}
                  onChange={(e) => setForm({ ...form, serialNumber: e.target.value })}
                  className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                />
                {errors.serialNumber && (
                  <p className="text-xs text-rose-700 mt-1">{errors.serialNumber}</p>
                )}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                  Date of Purchase *
                </label>
                <input
                  type="date"
                  value={form.purchaseDate}
                  onChange={(e) => setForm({ ...form, purchaseDate: e.target.value })}
                  className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                />
                {errors.purchaseDate && (
                  <p className="text-xs text-rose-700 mt-1">{errors.purchaseDate}</p>
                )}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                  Purchase Location *
                </label>
                <input
                  type="text"
                  value={form.purchaseLocation}
                  onChange={(e) => setForm({ ...form, purchaseLocation: e.target.value })}
                  placeholder="Store / Online / City"
                  className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                />
                {errors.purchaseLocation && (
                  <p className="text-xs text-rose-700 mt-1">{errors.purchaseLocation}</p>
                )}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                  Invoice Number *
                </label>
                <input
                  type="text"
                  value={form.invoiceNumber}
                  onChange={(e) => setForm({ ...form, invoiceNumber: e.target.value })}
                  className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                />
                {errors.invoiceNumber && (
                  <p className="text-xs text-rose-700 mt-1">{errors.invoiceNumber}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                  Upload Purchase Invoice (PDF, JPG, PNG — max 5 MB) *
                </label>
                <label className="flex flex-col items-center justify-center border border-dashed border-[#7E8C7B] bg-[#F7F6F2] p-6 cursor-pointer hover:bg-[#E7ECE6]/40 transition-colors">
                  <Upload className="w-5 h-5 text-[#7E8C7B] mb-2" />
                  <span className="text-sm text-[#252D29]">
                    {invoiceFile ? invoiceFile.name : 'Click to select invoice document'}
                  </span>
                  <span className="text-xs text-[#737A75] mt-1">
                    {invoiceFile
                      ? `${(invoiceFile.size / 1024).toFixed(0)} KB`
                      : 'Accepted formats: PDF, JPG, PNG, WEBP'}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,.webp"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
                {errors.invoiceFile && (
                  <p className="text-xs text-rose-700 mt-1">{errors.invoiceFile}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                  Additional Information (Optional)
                </label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="flex items-start gap-3 cursor-pointer text-xs text-[#737A75]">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                    className="mt-0.5 accent-[#252D29]"
                  />
                  <span>
                    I consent to WatchMe processing the above details for warranty registration and after-sales support in accordance with the Privacy Policy. *
                  </span>
                </label>
                {errors.consent && <p className="text-xs text-rose-700 mt-1">{errors.consent}</p>}
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] py-4 hover:bg-[#38433d] transition-colors"
            >
              <ShieldCheck className="w-4 h-4 stroke-[1.5]" />
              Submit Registration
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
