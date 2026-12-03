import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BOUTIQUE_CONFIG } from '../../data/config';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#F7F6F2]">
      {/* 1. About the Brand */}
      <section className="bg-[#FFFFFF] border-b border-[#E5E3DC] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#7E8C7B] mb-3">
              About {BOUTIQUE_CONFIG.brandName}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#252D29] leading-[1.1]">
              A Contemporary Watch Shop Built on Quiet Permanence.
            </h1>
            <p className="mt-6 text-sm sm:text-base text-[#737A75] leading-relaxed">
              Placeholder brand introduction: WatchMe is an independent watch shop dedicated to presenting mechanical, automatic, and classic timepieces in a calm, editorial environment. Replace this copy with your store&apos;s founding narrative and heritage details.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] bg-[#F7F6F2] border border-[#E5E3DC] overflow-hidden">
              <img
                src="/images/watch-3.jpg"
                alt="Mechanical timepiece on natural surface"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Story & 3. Our Philosophy */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] bg-[#FFFFFF] border border-[#E5E3DC] overflow-hidden">
              <img
                src="/images/wrist-1.jpg"
                alt="Editorial wrist portrait"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#7E8C7B] mb-2">
                Our Story
              </p>
              <h2 className="font-serif text-3xl text-[#252D29]">
                Born from a Physical Retail Tradition
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#737A75] leading-relaxed">
                Editable placeholder: Established to bridge the warmth of an in-person watch salon with the clarity of modern digital discovery, WatchMe curates watches chosen for proportion, legibility, and enduring character rather than fleeting trends.
              </p>
            </div>

            <div className="pt-8 border-t border-[#E5E3DC]">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#7E8C7B] mb-2">
                Our Philosophy
              </p>
              <h2 className="font-serif text-3xl text-[#252D29]">
                Restraint, Proportion, Honesty
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#737A75] leading-relaxed">
                We favour clean dials, honest casework, and movements that reward daily wear. Every timepiece in our catalogue is presented with transparent specifications and unedited studio angles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Commitment to Quality & 5. Approach to Customer Service */}
      <section className="bg-[#FFFFFF] border-t border-b border-[#E5E3DC] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <div className="p-8 bg-[#F7F6F2] border border-[#E5E3DC]">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#7E8C7B] mb-2">
              01 &middot; Standards
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#252D29]">
              Our Commitment to Quality
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#737A75] leading-relaxed">
              Placeholder quality statement: Before any watch enters our showcase, it undergoes visual and functional checks. Update this section with your store&apos;s specific inspection protocols and authorized partner details once finalized.
            </p>
          </div>

          <div className="p-8 bg-[#F7F6F2] border border-[#E5E3DC]">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#7E8C7B] mb-2">
              02 &middot; Hospitality
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#252D29]">
              Our Approach to Client Service
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#737A75] leading-relaxed">
              Choosing a watch is personal. Whether you visit our showroom or write to us online, our advisors offer patient guidance on case sizing, strap options, and ongoing care—including simple online warranty registration.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Physical Presence & 7. CTA */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#7E8C7B]">
              Our Physical Presence
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#252D29]">
              Visit {BOUTIQUE_CONFIG.contact.storeName}
            </h2>
            <p className="text-sm sm:text-base text-[#737A75] leading-relaxed">
              {BOUTIQUE_CONFIG.contact.addressLine1}, {BOUTIQUE_CONFIG.contact.addressLine2}
            </p>
            <div className="text-xs text-[#737A75] space-y-1">
              {BOUTIQUE_CONFIG.contact.hours.map((h) => (
                <p key={h.days}>
                  <strong className="text-[#252D29] font-medium">{h.days}:</strong> {h.time}
                </p>
              ))}
            </div>
            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] px-7 py-3.5 hover:bg-[#38433d] transition-colors"
              >
                Explore Our Collection <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-[#252D29] text-[#252D29] text-xs uppercase tracking-[0.16em] px-7 py-3.5 hover:bg-[#FFFFFF] transition-colors"
              >
                Contact Store
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] bg-[#FFFFFF] border border-[#E5E3DC] overflow-hidden">
              <img
                src="/images/movement-1.jpg"
                alt="Horological craftsmanship at WatchMe"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
