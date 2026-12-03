import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle2, Send } from 'lucide-react';
import { BOUTIQUE_CONFIG } from '../../data/config';

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Valid email address is required.';
    }
    if (!form.subject.trim()) next.subject = 'Subject is required.';
    if (!form.message.trim()) next.message = 'Message is required.';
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#7E8C7B] mb-2">
            Get in Touch
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#252D29]">
            Contact Our Watch Shop
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#737A75]">
            Visit us in person or write to our concierge team for private appointments, sizing assistance, and general inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Details + Map Placeholder */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#E5E3DC] p-6 sm:p-8 space-y-5">
              <h2 className="font-serif text-2xl text-[#252D29]">
                {BOUTIQUE_CONFIG.contact.storeName}
              </h2>

              <div className="space-y-4 text-sm text-[#737A75]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#7E8C7B] shrink-0 mt-1" />
                  <div>
                    <p className="text-[#252D29] font-medium">Address</p>
                    <p>{BOUTIQUE_CONFIG.contact.addressLine1}</p>
                    <p>{BOUTIQUE_CONFIG.contact.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#7E8C7B] shrink-0 mt-1" />
                  <div>
                    <p className="text-[#252D29] font-medium">Telephone</p>
                    <a
                      href={BOUTIQUE_CONFIG.contact.phoneHref}
                      className="hover:text-[#252D29] underline"
                    >
                      {BOUTIQUE_CONFIG.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#7E8C7B] shrink-0 mt-1" />
                  <div>
                    <p className="text-[#252D29] font-medium">Email</p>
                    <a
                      href={BOUTIQUE_CONFIG.contact.emailHref}
                      className="hover:text-[#252D29] underline break-all"
                    >
                      {BOUTIQUE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#7E8C7B] shrink-0 mt-1" />
                  <div>
                    <p className="text-[#252D29] font-medium">Opening Hours</p>
                    {BOUTIQUE_CONFIG.contact.hours.map((h) => (
                      <p key={h.days} className="text-xs mt-1">
                        <span className="text-[#252D29]">{h.days}:</span> {h.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Integration Placeholder */}
            <div className="bg-[#FFFFFF] border border-[#E5E3DC] p-6 text-center aspect-[16/10] flex flex-col items-center justify-center">
              <MapPin className="w-6 h-6 text-[#7E8C7B] mb-2" />
              <p className="font-serif text-lg text-[#252D29]">Google Maps Integration</p>
              <p className="text-xs text-[#737A75] mt-1 max-w-xs">
                Configurable map embed placeholder for {BOUTIQUE_CONFIG.contact.addressLine1}, {BOUTIQUE_CONFIG.contact.addressLine2}.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5E3DC] p-6 sm:p-10">
            {submitted ? (
              <div className="py-12 text-center animate-fade-in">
                <div className="w-12 h-12 rounded-full bg-[#E7ECE6] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6 text-[#7E8C7B]" />
                </div>
                <h2 className="font-serif text-3xl text-[#252D29] mb-2">
                  Message Prepared (Demo)
                </h2>
                <p className="text-sm text-[#737A75] max-w-md mx-auto mb-6">
                  Thank you, {form.fullName}. Your message has been validated and is ready to be routed once an email/CRM backend is connected.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] px-6 py-3"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <h2 className="font-serif text-2xl text-[#252D29] pb-3 border-b border-[#E5E3DC]">
                  Send a Message
                </h2>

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
                    {errors.fullName && (
                      <p className="text-xs text-rose-700 mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                      Email *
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
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                      Subject *
                    </label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                    />
                    {errors.subject && (
                      <p className="text-xs text-rose-700 mt-1">{errors.subject}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-[0.12em] text-[#737A75] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-[#F7F6F2] border border-[#E5E3DC] px-3.5 py-2.5 text-sm text-[#252D29] focus:outline-none focus:border-[#252D29]"
                    />
                    {errors.message && (
                      <p className="text-xs text-rose-700 mt-1">{errors.message}</p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] py-4 hover:bg-[#38433d] transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
