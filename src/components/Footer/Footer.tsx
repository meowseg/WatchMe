import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BOUTIQUE_CONFIG } from '../../data/config';
import { BrandLogo } from '../BrandLogo/BrandLogo';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed || !emailRegex.test(trimmed)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setMessage('Thank you. Your address has been noted for store dispatches (demo mode).');
    setEmail('');
  };

  return (
    <footer className="bg-[#252D29] text-[#F7F6F2] border-t border-[#252D29]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#F7F6F2]/12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo variant="light" size="md" />
            </Link>
            <p className="text-sm text-[#F7F6F2]/75 leading-relaxed max-w-sm">
              An independent watch shop dedicated to modern curation, transparent horology, and unhurried personal service.
            </p>

            <div className="pt-2">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#C6A46A] font-semibold mb-3">
                Private Dispatches
              </p>
              <form onSubmit={handleSubscribe} className="flex items-stretch max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Email address"
                  aria-label="Newsletter email address"
                  className="w-full bg-[#F7F6F2]/8 border border-[#F7F6F2]/20 px-3.5 py-2.5 text-sm text-[#F7F6F2] placeholder:text-[#F7F6F2]/45 focus:outline-none focus:border-[#C6A46A]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="px-4 bg-[#C6A46A] text-[#252D29] hover:bg-[#d4b680] transition-colors flex items-center justify-center"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
              {status === 'error' && (
                <p className="mt-2 text-xs text-rose-300">{message}</p>
              )}
              {status === 'success' && (
                <p className="mt-2 text-xs text-[#E7ECE6] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#7E8C7B]" />
                  {message}
                </p>
              )}
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#C6A46A] font-sans font-semibold">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F6F2]/75">
              <li><Link to="/" className="hover:text-[#F7F6F2] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#F7F6F2] transition-colors">About Us</Link></li>
              <li><Link to="/inquiry" className="hover:text-[#F7F6F2] transition-colors">Product Inquiry</Link></li>
              <li><Link to="/warranty" className="hover:text-[#F7F6F2] transition-colors">Warranty Registration</Link></li>
              <li><Link to="/faq" className="hover:text-[#F7F6F2] transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Shop by Category */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#C6A46A] font-sans font-semibold">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F6F2]/75">
              <li><Link to="/collections?gender=Men%27s" className="hover:text-[#F7F6F2] transition-colors">Men&apos;s Watches</Link></li>
              <li><Link to="/collections?gender=Women%27s" className="hover:text-[#F7F6F2] transition-colors">Women&apos;s Watches</Link></li>
              <li><Link to="/collections?type=Classic" className="hover:text-[#F7F6F2] transition-colors">Classic Watches</Link></li>
              <li><Link to="/collections?type=Chronograph" className="hover:text-[#F7F6F2] transition-colors">Chronograph</Link></li>
              <li><Link to="/collections?type=Automatic" className="hover:text-[#F7F6F2] transition-colors">Automatic</Link></li>
              <li><Link to="/collections?type=Everyday" className="hover:text-[#F7F6F2] transition-colors">Everyday</Link></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#C6A46A] font-sans font-semibold">
              Client Care
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F6F2]/75">
              <li><Link to="/shipping-policy" className="hover:text-[#F7F6F2] transition-colors">Shipping Policy</Link></li>
              <li><Link to="/returns-policy" className="hover:text-[#F7F6F2] transition-colors">Returns &amp; Refunds</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-[#F7F6F2] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-[#F7F6F2] transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link to="/contact" className="hover:text-[#F7F6F2] transition-colors">Contact Store</Link></li>
            </ul>
          </div>

          {/* Store Address & Hours */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.16em] text-[#C6A46A] font-sans font-semibold">
              Our Store
            </h3>
            <div className="space-y-3 text-sm text-[#F7F6F2]/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#7E8C7B] shrink-0 mt-0.5" />
                <span>
                  {BOUTIQUE_CONFIG.contact.addressLine1}
                  <br />
                  {BOUTIQUE_CONFIG.contact.addressLine2}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#7E8C7B] shrink-0" />
                <a href={BOUTIQUE_CONFIG.contact.phoneHref} className="hover:text-[#F7F6F2]">
                  {BOUTIQUE_CONFIG.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#7E8C7B] shrink-0" />
                <a
                  href={BOUTIQUE_CONFIG.contact.emailHref}
                  className="hover:text-[#F7F6F2] break-all"
                >
                  {BOUTIQUE_CONFIG.contact.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#7E8C7B] shrink-0 mt-0.5" />
                <div className="text-xs space-y-0.5">
                  {BOUTIQUE_CONFIG.contact.hours.map((h) => (
                    <p key={h.days}>
                      <span className="text-[#F7F6F2]/90">{h.days}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F6F2]/55">
          <p>
            &copy; {new Date().getFullYear()} {BOUTIQUE_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#instagram" onClick={(e) => e.preventDefault()} className="hover:text-[#F7F6F2] transition-colors">
              Instagram
            </a>
            <a href="#pinterest" onClick={(e) => e.preventDefault()} className="hover:text-[#F7F6F2] transition-colors">
              Pinterest
            </a>
            <a href="#journal" onClick={(e) => e.preventDefault()} className="hover:text-[#F7F6F2] transition-colors">
              Journal
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
