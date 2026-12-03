import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Award,
  FileCheck,
  Lock,
  MessageSquare,
  Compass,
  Star,
} from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { COLLECTIONS } from '../../data/collections';
import { TESTIMONIALS } from '../../data/testimonials';
import { BOUTIQUE_CONFIG } from '../../data/config';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { formatPrice } from '../../utils/format';

interface HeroSlide {
  id: string;
  tabLabel: string;
  category: string;
  title: string;
  subtitle: string;
  image: string;
  ctaLabel: string;
  ctaTo: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'watchme-intro',
    tabLabel: "01 · WatchMe",
    category: 'WATCHME FLAGSHIP SHOP',
    title: 'Redefining Time in Modern Style.',
    subtitle:
      'A curated collection of mechanical, automatic, and classic timepieces crafted for enduring presence.',
    image: '/images/watch-9.png',
    ctaLabel: 'Explore Collection',
    ctaTo: '/collections',
  },
  {
    id: 'womens-collection',
    tabLabel: "02 · Women's",
    category: "WOMEN'S COLLECTION",
    title: 'Refined Silhouettes. Everyday Grace.',
    subtitle:
      'Sculptural square cases, clean dials, and delicate proportions designed for modern wardrobes.',
    image: '/images/modern-cartier-2.jpg',
    ctaLabel: "Shop Women's Watches",
    ctaTo: "/collections?gender=Women%27s",
  },
  {
    id: 'mens-collection',
    tabLabel: "03 · Men's",
    category: "MEN'S COLLECTION",
    title: 'Tailored Presence. Effortless Precision.',
    subtitle:
      'Chronographs and dress watches designed to sit naturally beneath a tailored cuff.',
    image: '/images/model-man-3.jpg',
    ctaLabel: "Shop Men's Watches",
    ctaTo: "/collections?gender=Men%27s",
  },
  {
    id: 'masterpiece',
    tabLabel: '04 · Masterpieces',
    category: 'MASTERPIECE COLLECTION',
    title: 'Mechanical Mastery in Every Detail.',
    subtitle:
      'Explore integrated steel automatics, openworked calibres, and signature chronographs.',
    image: '/images/modern-dj-1.jpg',
    ctaLabel: 'View Masterpieces',
    ctaTo: '/collections?type=Automatic',
  },
];

const TRUST_ICONS: Record<string, React.FC<{ className?: string }>> = {
  ShieldCheck,
  Award,
  FileCheck,
  Lock,
  MessageSquare,
  Compass,
};

export const HomePage: React.FC = () => {
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroTextVisible, setHeroTextVisible] = useState(true);
  const [heroPaused, setHeroPaused] = useState(false);

  const [showcaseIndex, setShowcaseIndex] = useState(0);
  const reelRef = useRef<HTMLDivElement | null>(null);
  const [reelPaused, setReelPaused] = useState(false);

  const goToHeroSlide = useCallback((idx: number) => {
    setHeroTextVisible(false);
    setTimeout(() => {
      setHeroIndex(idx);
      setHeroTextVisible(true);
    }, 260);
  }, []);

  useEffect(() => {
    if (heroPaused) return;

    const fadeOutTimer = setTimeout(() => {
      setHeroTextVisible(false);
    }, 3600);

    const advanceTimer = setTimeout(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      setHeroTextVisible(true);
    }, 4300);

    return () => {
      clearTimeout(fadeOutTimer);
      clearTimeout(advanceTimer);
    };
  }, [heroIndex, heroPaused]);

  useEffect(() => {
    const el = reelRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId: number;
    const step = () => {
      if (!reelPaused && el) {
        el.scrollLeft += 0.75;
        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft = 0;
        }
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [reelPaused]);

  const scrollReel = (direction: 'left' | 'right') => {
    const el = reelRef.current;
    if (!el) return;
    const amount = direction === 'left' ? -380 : 380;
    el.scrollBy({ left: amount, behavior: 'smooth' });
  };

  const activeHero = HERO_SLIDES[heroIndex];
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const showcaseWatches = PRODUCTS.slice(0, 4);
  const activeShowcase = showcaseWatches[showcaseIndex];
  const reelWatches = [...PRODUCTS, ...PRODUCTS];

  return (
    <div>
      {/* SECTION 1 — GRAND FULL-SCREEN INTERACTIVE HERO */}
      <section
        className="relative bg-[#1B211E] text-[#F7F6F2] overflow-hidden"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
      >
        <div className="relative min-h-[calc(100dvh-96px)] lg:min-h-[calc(100dvh-112px)] flex items-center">
          {HERO_SLIDES.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.title}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-1000 ease-out ${
                idx === heroIndex ? 'opacity-65 scale-100' : 'opacity-0 scale-105 pointer-events-none'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B211E] via-[#1B211E]/55 to-[#1B211E]/30 lg:bg-gradient-to-r lg:from-[#1B211E]/90 lg:via-[#1B211E]/55 lg:to-transparent" />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div
              className={`max-w-xl transition-all duration-700 ease-out ${
                heroTextVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 -translate-y-3 pointer-events-none'
              }`}
            >
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6A46A] font-semibold mb-4">
                {activeHero.category}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] tracking-tight text-[#F7F6F2]">
                {activeHero.title}
              </h1>
              <p className="mt-5 text-sm sm:text-base text-[#F7F6F2]/85 leading-relaxed max-w-md">
                {activeHero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to={activeHero.ctaTo}
                  className="inline-flex items-center gap-2.5 bg-[#F7F6F2] text-[#252D29] text-xs uppercase tracking-[0.16em] px-7 py-3.5 hover:bg-[#E7ECE6] transition-colors font-semibold"
                >
                  {activeHero.ctaLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 border border-[#F7F6F2]/55 text-[#F7F6F2] text-xs uppercase tracking-[0.16em] px-7 py-3.5 hover:border-[#F7F6F2] hover:bg-[#F7F6F2]/10 transition-colors"
                >
                  Our Story
                </Link>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              goToHeroSlide((heroIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
            }
            aria-label="Previous hero slide"
            className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center bg-[#252D29]/60 border border-[#F7F6F2]/25 text-[#F7F6F2] hover:bg-[#F7F6F2] hover:text-[#252D29] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => goToHeroSlide((heroIndex + 1) % HERO_SLIDES.length)}
            aria-label="Next hero slide"
            className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center bg-[#252D29]/60 border border-[#F7F6F2]/25 text-[#F7F6F2] hover:bg-[#F7F6F2] hover:text-[#252D29] transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Clean Interactive Slide Selector Bar */}
          <div className="absolute bottom-0 inset-x-0 z-20 border-t border-[#F7F6F2]/15 bg-[#1B211E]/75 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 sm:gap-8 overflow-x-auto">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToHeroSlide(idx)}
                  className={`py-3.5 px-2.5 text-[11px] uppercase tracking-[0.14em] whitespace-nowrap border-b-2 transition-colors ${
                    idx === heroIndex
                      ? 'border-[#C6A46A] text-[#F7F6F2] font-semibold'
                      : 'border-transparent text-[#F7F6F2]/60 hover:text-[#F7F6F2]'
                  }`}
                >
                  {slide.tabLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — TRENDING AUTOMATICS SPLIT SHOWCASE */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col items-center text-center lg:items-start lg:text-left">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#7E8C7B] font-semibold mb-2">
                Trending Now
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#252D29] mb-6">
                Signature Automatics
              </h2>

              <div className="relative w-full bg-[#FFFFFF] border border-[#E5E3DC] p-6 sm:p-8 flex items-center justify-center aspect-square max-h-[360px]">
                <button
                  type="button"
                  onClick={() =>
                    setShowcaseIndex(
                      (prev) => (prev - 1 + showcaseWatches.length) % showcaseWatches.length
                    )
                  }
                  aria-label="Previous featured watch"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-[#F7F6F2] border border-[#E5E3DC] text-[#252D29] hover:bg-[#E7ECE6] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <Link
                  to={`/product/${activeShowcase.slug}`}
                  className="w-full h-full flex items-center justify-center"
                >
                  <img
                    src={activeShowcase.images.main}
                    alt={activeShowcase.name}
                    className="w-full h-full object-contain max-h-68 transition-transform duration-300 hover:scale-[1.03]"
                  />
                </Link>

                <button
                  type="button"
                  onClick={() =>
                    setShowcaseIndex((prev) => (prev + 1) % showcaseWatches.length)
                  }
                  aria-label="Next featured watch"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-[#F7F6F2] border border-[#E5E3DC] text-[#252D29] hover:bg-[#E7ECE6] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-5 w-full">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#737A75]">
                  {activeShowcase.brand} &middot; Ref. {activeShowcase.reference}
                </p>
                <h3 className="font-serif text-2xl text-[#252D29] mt-1">
                  {activeShowcase.name}
                </h3>
                <p className="text-sm text-[#737A75] mt-2 leading-relaxed">
                  {activeShowcase.shortDescription}
                </p>
                <div className="mt-5 flex items-center justify-center lg:justify-between gap-4">
                  <span className="text-lg font-semibold text-[#252D29]">
                    {formatPrice(activeShowcase.price)}
                  </span>
                  <Link
                    to={`/product/${activeShowcase.slug}`}
                    className="inline-flex items-center gap-2 bg-[#252D29] text-white text-xs uppercase tracking-[0.14em] px-6 py-3 hover:bg-[#38433d] transition-colors"
                  >
                    Explore Watch <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[4/5] sm:aspect-[16/12] bg-[#252D29] overflow-hidden border border-[#E5E3DC]">
                <img
                  src="/images/model-man-3.jpg"
                  alt="Model wearing luxury chronograph watch"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B211E]/80 via-transparent to-[#1B211E]/20" />
                <div className="absolute bottom-6 left-6 right-6 text-[#F7F6F2]">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A46A] font-semibold mb-1.5">
                    WatchMe Collection
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl leading-tight">
                    Automatics with Attitude.
                  </h3>
                  <p className="text-sm text-[#F7F6F2]/80 mt-2 max-w-md">
                    Built for those who move effortlessly between tailored evenings and everyday precision.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — SHOP BY COLLECTION */}
      <section className="py-16 sm:py-20 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#7E8C7B] font-semibold mb-2">
                Curated Categories
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#252D29]">
                Shop by Collection
              </h2>
            </div>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#252D29] hover:text-[#7E8C7B] border-b border-[#252D29] pb-1 self-start sm:self-auto font-medium"
            >
              View All Timepieces <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COLLECTIONS.map((col) => {
              const query = col.filterParam.gender
                ? `?gender=${encodeURIComponent(col.filterParam.gender)}`
                : col.filterParam.watchType
                ? `?type=${encodeURIComponent(col.filterParam.watchType)}`
                : '';

              return (
                <Link
                  key={col.id}
                  to={`/collections${query}`}
                  className="group relative overflow-hidden bg-[#252D29] border border-[#E5E3DC] block aspect-[4/5]"
                >
                  <img
                    src={col.image}
                    alt={col.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B211E]/90 via-[#1B211E]/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-[#F7F6F2] flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#C6A46A] font-semibold">
                        {col.subtitle}
                      </p>
                      <h3 className="font-serif text-2xl sm:text-3xl mt-1">{col.title}</h3>
                      <p className="text-xs text-[#F7F6F2]/80 mt-1.5 line-clamp-2">
                        {col.description}
                      </p>
                    </div>
                    <span className="w-10 h-10 border border-[#F7F6F2]/50 bg-[#252D29]/40 flex items-center justify-center shrink-0 group-hover:bg-[#F7F6F2] group-hover:text-[#252D29] transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4 — NEW ARRIVALS */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF] border-t border-b border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#7E8C7B] font-semibold mb-2">
                Just Arrived
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#252D29]">
                New Arrivals
              </h2>
            </div>
            <Link
              to="/collections?sort=newest"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#252D29] hover:text-[#7E8C7B] border-b border-[#252D29] pb-1 self-start sm:self-auto font-medium"
            >
              Explore New Arrivals <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — MOVEMENT IN TIME */}
      <section className="py-16 sm:py-20 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#7E8C7B] font-semibold mb-2">
              Explore By Calibre
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#252D29]">
              Movement in Time
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <Link
              to="/collections?type=Automatic"
              className="lg:col-span-6 bg-[#FFFFFF] border border-[#E5E3DC] p-8 flex flex-col items-center justify-between text-center group hover:border-[#7E8C7B] transition-colors"
            >
              <div className="w-full max-w-sm aspect-square flex items-center justify-center p-4">
                <img
                  src="/images/modern-skel-1.jpg"
                  alt="Automatic skeleton movement"
                  loading="lazy"
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4">
                <h3 className="text-lg uppercase tracking-[0.22em] font-semibold text-[#252D29]">
                  Automatic
                </h3>
                <p className="text-xs text-[#737A75] mt-1">
                  Self-winding mechanical calibres
                </p>
              </div>
            </Link>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Link
                to="/collections?type=Classic"
                className="bg-[#FFFFFF] border border-[#E5E3DC] p-6 flex flex-col items-center justify-between text-center group hover:border-[#7E8C7B] transition-colors"
              >
                <div className="w-40 h-40 flex items-center justify-center">
                  <img
                    src="/images/movement-1.jpg"
                    alt="Mechanical calibre"
                    loading="lazy"
                    className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="mt-4 text-sm uppercase tracking-[0.2em] font-semibold text-[#252D29]">
                  Mechanical
                </h3>
              </Link>

              <Link
                to="/collections?type=Chronograph"
                className="bg-[#FFFFFF] border border-[#E5E3DC] p-6 flex flex-col items-center justify-between text-center group hover:border-[#7E8C7B] transition-colors"
              >
                <div className="w-40 h-40 flex items-center justify-center">
                  <img
                    src="/images/modern-tag-1.jpg"
                    alt="Chronograph watch"
                    loading="lazy"
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="mt-4 text-sm uppercase tracking-[0.2em] font-semibold text-[#252D29]">
                  Chronograph
                </h3>
              </Link>

              <Link
                to="/collections?type=Everyday"
                className="bg-[#FFFFFF] border border-[#E5E3DC] p-6 flex flex-col items-center justify-between text-center group hover:border-[#7E8C7B] transition-colors"
              >
                <div className="w-40 h-40 flex items-center justify-center">
                  <img
                    src="/images/modern-patek-1.jpg"
                    alt="Integrated steel automatic"
                    loading="lazy"
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="mt-4 text-sm uppercase tracking-[0.2em] font-semibold text-[#252D29]">
                  Everyday Steel
                </h3>
              </Link>

              <Link
                to="/collections?gender=Women%27s"
                className="bg-[#FFFFFF] border border-[#E5E3DC] p-6 flex flex-col items-center justify-between text-center group hover:border-[#7E8C7B] transition-colors"
              >
                <div className="w-40 h-40 flex items-center justify-center">
                  <img
                    src="/images/modern-cartier-2.jpg"
                    alt="Women's classic watch"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="mt-4 text-sm uppercase tracking-[0.2em] font-semibold text-[#252D29]">
                  Women&apos;s Classic
                </h3>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — BRAND STORY (PROPER ONE-SCREEN ALIGNED WATCH VIEW) */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF] border-t border-b border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] max-h-[420px] w-full bg-[#1B211E] border border-[#E5E3DC] overflow-hidden">
                <img
                  src="/images/modern-tag-1.jpg"
                  alt="WatchMe black chronograph dial"
                  loading="lazy"
                  className="w-full h-full object-contain p-6"
                />
              </div>
            </div>
            <div className="lg:col-span-6 lg:pl-4 max-w-xl">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#7E8C7B] font-semibold mb-3">
                The WatchMe Philosophy
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#252D29] leading-[1.12]">
                More Than a Timepiece.
                <br />A Mark of Character.
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#737A75] leading-relaxed">
                At WatchMe, we believe a fine watch is never merely an instrument for measuring hours. It is a quiet companion shaped by proportion, tactile finishing, and mechanical honesty.
              </p>
              <p className="mt-3 text-sm sm:text-base text-[#737A75] leading-relaxed">
                Our watch shop brings together independent watchmakers and enduring silhouettes in an unhurried setting—online and in person—so every selection feels deliberate and personal.
              </p>
              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2.5 bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] px-7 py-3.5 hover:bg-[#38433d] transition-colors"
                >
                  Our Story <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — WHY SHOP WITH US */}
      <section className="py-16 sm:py-20 bg-[#F7F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#7E8C7B] font-semibold mb-2">
              The WatchMe Standard
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#252D29]">
              Why Shop With Us
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {BOUTIQUE_CONFIG.trustPillars.map((pillar) => {
              const Icon = TRUST_ICONS[pillar.icon] || ShieldCheck;
              return (
                <div
                  key={pillar.id}
                  className="p-6 sm:p-7 bg-[#FFFFFF] border border-[#E5E3DC] flex flex-col items-start"
                >
                  <div className="w-10 h-10 bg-[#E7ECE6] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#252D29] stroke-[1.5]" />
                  </div>
                  <h3 className="font-serif text-xl text-[#252D29]">{pillar.title}</h3>
                  <p className="mt-2 text-sm text-[#737A75] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8 — CUSTOMER REVIEWS (SAMPLE CONTENT) */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF] border-t border-b border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#7E8C7B] font-semibold mb-2">
              Client Perspectives
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#252D29]">
              Words from Collectors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="bg-[#F7F6F2] border border-[#E5E3DC] p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-[#C6A46A] text-[#C6A46A]"
                      />
                    ))}
                  </div>
                  <p className="font-serif text-lg text-[#252D29] leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 pt-4 border-t border-[#E5E3DC] text-xs">
                  <p className="font-semibold text-[#252D29]">{item.customerName}</p>
                  <p className="text-[#737A75] mt-0.5">
                    {item.location} &middot; {item.productPurchased}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 — LIFESTYLE CAMPAIGN */}
      <section className="relative bg-[#1B211E] text-[#F7F6F2] overflow-hidden">
        <div className="relative min-h-[380px] sm:min-h-[440px] flex items-center">
          <img
            src="/images/movement-1.jpg"
            alt="Every moment deserves its time"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-[#1B211E]/65" />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6A46A] font-semibold mb-3">
              WatchMe Shop
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#F7F6F2] leading-tight">
              Every Moment Deserves Its Time.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#F7F6F2]/85 max-w-lg mx-auto">
              Book a private consultation or request guidance on any timepiece in our shop.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/inquiry"
                className="inline-flex items-center gap-2 bg-[#F7F6F2] text-[#252D29] text-xs uppercase tracking-[0.16em] px-7 py-3.5 hover:bg-[#E7ECE6] transition-colors font-semibold"
              >
                Send an Inquiry <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/warranty"
                className="inline-flex items-center gap-2 border border-[#F7F6F2]/60 text-[#F7F6F2] text-xs uppercase tracking-[0.16em] px-7 py-3.5 hover:border-[#F7F6F2] transition-colors"
              >
                Register Warranty
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — HORIZONTAL WATCH REEL (WHAT'S YOUR PICK?) */}
      <section className="py-16 sm:py-20 bg-[#F7F6F2] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#7E8C7B] font-semibold mb-2">
              Pick Your Style Now
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#252D29]">
              What&apos;s Your Pick?
            </h2>
          </div>
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] px-7 py-3.5 hover:bg-[#38433d] transition-colors self-start sm:self-auto font-semibold"
          >
            Shop Now <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div
          className="relative w-full"
          onMouseEnter={() => setReelPaused(true)}
          onMouseLeave={() => setReelPaused(false)}
        >
          {/* Left & Right Margin Arrows */}
          <button
            type="button"
            onClick={() => scrollReel('left')}
            aria-label="Scroll watches left"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center bg-[#FFFFFF]/95 border border-[#E5E3DC] text-[#252D29] shadow-sm hover:bg-[#252D29] hover:text-[#F7F6F2] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => scrollReel('right')}
            aria-label="Scroll watches right"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center bg-[#FFFFFF]/95 border border-[#E5E3DC] text-[#252D29] shadow-sm hover:bg-[#252D29] hover:text-[#F7F6F2] transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div
            ref={reelRef}
            className="flex gap-5 px-4 sm:px-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {reelWatches.map((watch, idx) => (
              <Link
                key={`${watch.id}-${idx}`}
                to={`/product/${watch.slug}`}
                className="w-72 sm:w-80 lg:w-96 shrink-0 bg-[#FFFFFF] border border-[#E5E3DC] group hover:border-[#252D29] transition-colors overflow-hidden"
              >
                <div className="aspect-square bg-[#FFFFFF] flex items-center justify-center p-4 overflow-hidden">
                  <img
                    src={watch.images.main}
                    alt={watch.name}
                    loading="lazy"
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
