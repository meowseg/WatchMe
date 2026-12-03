import React from 'react';
import { Link } from 'react-router-dom';
import { BOUTIQUE_CONFIG } from '../../data/config';

export type PolicyKey = 'privacy' | 'terms' | 'shipping' | 'returns';

const POLICY_CONTENT: Record<
  PolicyKey,
  {
    eyebrow: string;
    title: string;
    intro: string;
    sections: { heading: string; body: string }[];
  }
> = {
  privacy: {
    eyebrow: 'Legal & Privacy',
    title: 'Privacy Policy',
    intro:
      'Configurable placeholder policy: Outline how WatchMe collects, stores, and protects client information submitted through inquiries, warranty registrations, and orders.',
    sections: [
      {
        heading: '1. Information Collected',
        body: 'When you submit an inquiry, register a warranty, or complete a checkout form, we collect only the contact and timepiece details necessary to fulfill your request.',
      },
      {
        heading: '2. Local Storage & Preferences',
        body: 'This static storefront uses browser localStorage solely to preserve your shopping bag, wishlist, and recently viewed timepieces.',
      },
      {
        heading: '3. Client Rights & Contact',
        body: `Questions regarding client privacy may be directed to ${BOUTIQUE_CONFIG.contact.email}. Replace this placeholder text with your jurisdiction-specific legal policy before launch.`,
      },
    ],
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms & Conditions',
    intro:
      'Configurable placeholder terms governing browsing, product inquiries, demo purchases, and boutique services on WatchMe.',
    sections: [
      {
        heading: '1. Product Presentation & Availability',
        body: 'All timepiece specifications, pricing, and availability statuses displayed on this website are subject to boutique confirmation.',
      },
      {
        heading: '2. Pricing & Orders',
        body: 'In this static version, checkout operates as a preview interface. Live payment terms, taxes, and binding order acceptance terms should be configured upon payment gateway integration.',
      },
      {
        heading: '3. Intellectual Property',
        body: 'All store layout, editorial copy, and brand marks are reserved for WatchMe.',
      },
    ],
  },
  shipping: {
    eyebrow: 'Client Care',
    title: 'Shipping Policy',
    intro:
      'Configurable placeholder shipping policy detailing dispatch timelines, insured courier handling, and regional delivery options.',
    sections: [
      {
        heading: '1. Dispatch & Handling',
        body: BOUTIQUE_CONFIG.shipping.deliveryEstimate,
      },
      {
        heading: '2. Insured Transit',
        body: 'All timepieces are prepared in protective presentation packaging. Signature-required insured delivery options can be configured per region.',
      },
      {
        heading: '3. In-Store Collection',
        body: `In-person collection at ${BOUTIQUE_CONFIG.contact.storeName} can be arranged by appointment via our Contact page.`,
      },
    ],
  },
  returns: {
    eyebrow: 'Client Care',
    title: 'Returns & Refund Policy',
    intro:
      'Configurable placeholder return and refund terms. Update these clauses with your store’s exact return window and inspection requirements.',
    sections: [
      {
        heading: '1. Return Eligibility',
        body: BOUTIQUE_CONFIG.shipping.returnSummary,
      },
      {
        heading: '2. Condition Requirements',
        body: 'Returned watches must be unworn, unaltered, and accompanied by all original boxes, booklets, tags, and protective films.',
      },
      {
        heading: '3. Initiating a Return',
        body: `To request a return authorization, please contact our team at ${BOUTIQUE_CONFIG.contact.email} or ${BOUTIQUE_CONFIG.contact.phone}.`,
      },
    ],
  },
};

export const PolicyPage: React.FC<{ policyKey: PolicyKey }> = ({ policyKey }) => {
  const data = POLICY_CONTENT[policyKey];

  return (
    <div className="bg-[#F7F6F2] py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#7E8C7B] mb-2">
          {data.eyebrow}
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#252D29]">{data.title}</h1>
        <p className="mt-4 text-sm sm:text-base text-[#737A75] leading-relaxed">
          {data.intro}
        </p>

        <div className="mt-10 bg-[#FFFFFF] border border-[#E5E3DC] p-6 sm:p-10 space-y-8">
          {data.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-serif text-xl sm:text-2xl text-[#252D29] mb-2">
                {sec.heading}
              </h2>
              <p className="text-sm text-[#737A75] leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-8 text-xs text-[#737A75]">
          Need assistance?{' '}
          <Link to="/contact" className="text-[#252D29] underline">
            Contact our store team
          </Link>
          .
        </div>
      </div>
    </div>
  );
};
