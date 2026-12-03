import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, Menu, X, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { BOUTIQUE_CONFIG } from '../../data/config';
import { BrandLogo } from '../BrandLogo/BrandLogo';

export const Navbar: React.FC = () => {
  const { cartCount, wishlist, setIsCartOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    setSearchOpen(false);
    setMobileMenuOpen(false);
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    setSearchQuery('');
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/collections', label: 'Collections' },
    { to: '/collections?gender=Men%27s', label: "Men's Watches" },
    { to: '/collections?gender=Women%27s', label: "Women's Watches" },
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Announcement Bar */}
      <div className="bg-[#252D29] text-[#F7F6F2] text-[11px] sm:text-xs tracking-[0.12em] uppercase py-2 px-4 text-center">
        <p className="max-w-7xl mx-auto truncate">
          {BOUTIQUE_CONFIG.announcement}
        </p>
      </div>

      {/* Main Navigation */}
      <div
        className={`bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E5E3DC] transition-shadow duration-300 ${
          scrolled ? 'shadow-sm' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4">
          {/* Mobile Menu Trigger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 -ml-2 text-[#252D29] hover:text-[#7E8C7B] transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Brand Logo + Wordmark */}
          <Link to="/" className="shrink-0">
            <BrandLogo variant="dark" size="md" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-xs tracking-[0.1em] uppercase font-medium transition-colors duration-200 whitespace-nowrap ${
                    isActive && !link.to.includes('?')
                      ? 'text-[#252D29] border-b-2 border-[#252D29] pb-1'
                      : 'text-[#737A75] hover:text-[#252D29] pb-1'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Utility Icons */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="p-2 text-[#252D29] hover:text-[#7E8C7B] transition-colors"
              aria-label="Search timepieces"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.75]" />
            </button>

            <Link
              to="/wishlist"
              className="relative p-2 text-[#252D29] hover:text-[#7E8C7B] transition-colors"
              aria-label={`Wishlist (${wishlist.length} items)`}
            >
              <Heart className="w-[18px] h-[18px] stroke-[1.75]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#7E8C7B] text-white text-[10px] font-semibold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 -mr-2 text-[#252D29] hover:text-[#7E8C7B] transition-colors"
              aria-label={`Shopping bag (${cartCount} items)`}
            >
              <ShoppingBag className="w-[18px] h-[18px] stroke-[1.75]" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#252D29] text-white text-[10px] font-semibold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#E5E3DC] bg-[#F7F6F2] px-4 sm:px-6 lg:px-8 py-3 animate-fade-in">
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-3xl mx-auto flex items-center gap-3"
            >
              <Search className="w-4 h-4 text-[#737A75] shrink-0" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by model, reference, movement, or dial colour..."
                autoFocus
                className="w-full bg-transparent text-sm text-[#252D29] placeholder:text-[#737A75] focus:outline-none py-1.5"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#252D29] hover:text-[#7E8C7B] font-semibold px-2 py-1"
              >
                Search <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 text-[#737A75] hover:text-[#252D29]"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Slide-out Navigation Panel */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#252D29]/45 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-full max-w-xs bg-[#F7F6F2] h-full shadow-xl flex flex-col justify-between p-6 overflow-y-auto animate-fade-in">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#E5E3DC]">
                <BrandLogo variant="dark" size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 -mr-2 text-[#252D29]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-3.5" aria-label="Mobile navigation">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-medium tracking-[0.08em] uppercase text-[#252D29] hover:text-[#7E8C7B] py-2 border-b border-[#E5E3DC]/60"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-8 flex flex-col gap-3">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#737A75] font-semibold">
                  Store Services
                </p>
                <Link
                  to="/warranty"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm text-[#252D29] hover:text-[#7E8C7B] py-1"
                >
                  Warranty Registration
                </Link>
                <Link
                  to="/inquiry"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm text-[#252D29] hover:text-[#7E8C7B] py-1"
                >
                  Product Inquiry
                </Link>
                <Link
                  to="/faq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm text-[#252D29] hover:text-[#7E8C7B] py-1"
                >
                  Frequently Asked Questions
                </Link>
                <Link
                  to="/cart"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm text-[#252D29] hover:text-[#7E8C7B] py-1"
                >
                  Shopping Bag ({cartCount})
                </Link>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E5E3DC] text-xs text-[#737A75] space-y-1">
              <p className="font-semibold text-[#252D29]">{BOUTIQUE_CONFIG.contact.storeName}</p>
              <p>{BOUTIQUE_CONFIG.contact.addressLine1}</p>
              <p>{BOUTIQUE_CONFIG.contact.phone}</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
