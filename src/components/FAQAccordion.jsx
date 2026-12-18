import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS_DATA } from '../data/faqs';

export function FAQAccordion() {
  const [openId, setOpenId] = useState(FAQS_DATA[0].id);

  return (
    <div className="divide-y divide-[#DCE2EF] border-t border-b border-[#DCE2EF]">
      {FAQS_DATA.map((faq, idx) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id}>
            <h3>
              <button
                type="button"
                id={`faq-btn-${faq.id}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${faq.id}`}
                onClick={() => setOpenId(isOpen ? '' : faq.id)}
                className="w-full flex items-center justify-between gap-4 py-5 text-left min-h-[56px] group"
              >
                <span className="flex items-baseline gap-3.5">
                  <span className="font-tech text-xs text-[#4338CA] shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-base sm:text-lg font-semibold text-[#111827] group-hover:text-[#4338CA] transition-colors">
                    {faq.question}
                  </span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#526079] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#4338CA]' : ''
                  }`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={`faq-panel-${faq.id}`}
              role="region"
              aria-labelledby={`faq-btn-${faq.id}`}
              hidden={!isOpen}
              className="pb-6 pl-0 sm:pl-9 pr-4"
            >
              <p className="text-sm sm:text-base text-[#526079] leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
