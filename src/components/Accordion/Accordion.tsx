import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQItem } from '../../types';

interface AccordionProps {
  items: FAQItem[];
}

export const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#E5E3DC] border-t border-b border-[#E5E3DC]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-4 sm:py-5">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 text-left group"
            >
              <span className="font-serif text-lg sm:text-xl text-[#252D29] group-hover:text-[#7E8C7B] transition-colors">
                {item.question}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#737A75] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#252D29]' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="mt-3 pr-8 text-sm text-[#737A75] leading-relaxed animate-fade-in">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
