import { FAQCategory } from '../types';

export const FAQ_CATEGORIES: FAQCategory[] = [
  {
    id: 'general',
    title: 'General',
    items: [
      {
        id: 'gen-1',
        question: 'How can I browse your collection?',
        answer:
          'You can explore our full range from the Collections page, filter by gender, watch type, movement, case or strap material, dial colour, and price range, or use the search bar in the navigation header to find a specific reference.',
      },
      {
        id: 'gen-2',
        question: 'How can I contact the store?',
        answer:
          'You can reach our watch advisors via the Contact page form, by telephone, or by email during store opening hours. For questions regarding a specific timepiece, you can also submit a Product Inquiry directly from any watch detail page.',
      },
      {
        id: 'gen-3',
        question: 'Are the displayed products available?',
        answer:
          'Each timepiece displays its current store status (In Stock, Limited Stock, or By Inquiry). Please note that availability on this storefront is configurable and should be confirmed with our team for immediate dispatch or in-store viewing.',
      },
    ],
  },
  {
    id: 'products',
    title: 'Products',
    items: [
      {
        id: 'prod-1',
        question: 'How can I check watch specifications?',
        answer:
          'Every product detail page includes a structured Technical Specifications table covering movement, case material, diameter, thickness, crystal, water resistance, strap material, and power reserve where applicable.',
      },
      {
        id: 'prod-2',
        question: 'How do I choose the correct watch?',
        answer:
          'Consider your wrist proportion (case diameter and lug-to-lug length), preferred movement type (automatic, manual mechanical, or quartz), and daily wear setting. Our store advisors are happy to provide personalized guidance via the Inquiry page.',
      },
      {
        id: 'prod-3',
        question: 'Are different product views available?',
        answer:
          'Yes. Each watch detail page provides a multi-angle gallery—including front, side profile, caseback, dial close-up, and wrist lifestyle views—complete with desktop hover zoom and a full-screen lightbox.',
      },
    ],
  },
  {
    id: 'orders',
    title: 'Orders',
    items: [
      {
        id: 'ord-1',
        question: 'How can I place an order?',
        answer:
          'Select your preferred timepiece, click Add to Bag or Buy Now, and proceed through the checkout interface. In this static storefront preview, checkout operates as a clearly labelled demo flow ready for payment gateway integration.',
      },
      {
        id: 'ord-2',
        question: 'Can I enquire about a specific model?',
        answer:
          'Yes. Every product page includes a Send Inquiry button that opens our Product Inquiry form prefilled with that watch’s name and reference number.',
      },
      {
        id: 'ord-3',
        question: 'How can I track my order?',
        answer:
          'Once live order fulfillment is connected, confirmation emails will include a dedicated insured-courier tracking reference. Placeholder order references are generated at the end of the demo checkout flow.',
      },
    ],
  },
  {
    id: 'warranty',
    title: 'Warranty',
    items: [
      {
        id: 'war-1',
        question: 'How do I register my warranty?',
        answer:
          'Visit our Warranty Registration page from the navigation bar, footer, or any product page, complete your purchase details, upload a copy of your invoice, and submit the form.',
      },
      {
        id: 'war-2',
        question: 'What information is required?',
        answer:
          'You will need your full name, email address, phone number, watch brand and model, serial/reference number, date of purchase, purchase location, invoice number, and an image or PDF of your purchase invoice.',
      },
      {
        id: 'war-3',
        question: 'How can I contact warranty support?',
        answer:
          'For servicing or warranty assistance, please reach out via our Contact page or email our support team with your reference number and purchase details.',
      },
    ],
  },
  {
    id: 'delivery',
    title: 'Delivery and Returns',
    items: [
      {
        id: 'del-1',
        question: 'What are the delivery options?',
        answer:
          'Delivery options and insured courier timelines are configurable per region. Placeholder policy details are displayed on our Shipping Policy page and during checkout.',
      },
      {
        id: 'del-2',
        question: 'What is the return policy?',
        answer:
          'Placeholder return terms are outlined on our Returns and Refund Policy page. Timepieces must remain unworn with all protective seals, tags, and presentation boxes intact.',
      },
      {
        id: 'del-3',
        question: 'How can I contact customer support?',
        answer:
          'Our customer support team is available during store hours by phone, email, or through our Contact and Product Inquiry pages.',
      },
    ],
  },
];
