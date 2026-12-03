import React from 'react';
import { Link } from 'react-router-dom';
import { FAQ_CATEGORIES } from '../../data/faqs';
import { Accordion } from '../../components/Accordion/Accordion';

export const FAQPage: React.FC = () => {
  return (
    <div className="bg-[#F7F6F2] py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#7E8C7B] mb-2">
            Client Assistance
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#252D29]">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#737A75] max-w-xl mx-auto">
            Answers to common questions regarding our collections, specifications, warranty registration, and configurable store policies.
          </p>
        </div>

        <div className="space-y-12">
          {FAQ_CATEGORIES.map((category) => (
            <section key={category.id}>
              <h2 className="text-xs uppercase tracking-[0.18em] text-[#7E8C7B] font-medium mb-4">
                {category.title}
              </h2>
              <Accordion items={category.items} />
            </section>
          ))}
        </div>

        <div className="mt-14 bg-[#FFFFFF] border border-[#E5E3DC] p-8 text-center">
          <h3 className="font-serif text-2xl text-[#252D29]">Still Have Questions?</h3>
          <p className="text-sm text-[#737A75] mt-2 mb-6">
            Our watch advisors are happy to assist with specific references or inquiries.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/inquiry"
              className="bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] px-6 py-3"
            >
              Product Inquiry
            </Link>
            <Link
              to="/contact"
              className="border border-[#252D29] text-[#252D29] text-xs uppercase tracking-[0.16em] px-6 py-3"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
