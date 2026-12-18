import React from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';

export function ArticlePreview({ article, onRead }) {
  return (
    <article
      data-aos="fade-up"
      className="group rounded-[20px] bg-white border border-[#DCE2EF] hover:border-[#4338CA]/40 p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 shadow-[0_14px_34px_-22px_rgba(17,24,39,0.14)]"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="font-tech text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-[6px] bg-[#EEF0FF] text-[#4338CA]">
            {article.category}
          </span>
          <span className="font-tech text-[11px] text-[#526079]">
            {article.readTime}
          </span>
        </div>

        {/* Original Editorial Graphic Header */}
        <div className="h-24 rounded-[12px] bg-[#080D1C] p-4 mb-5 relative overflow-hidden flex items-end justify-between">
          <div className="absolute inset-0 bg-tech-grid-dark opacity-70" aria-hidden="true" />
          <span className="relative z-10 font-tech text-xs text-[#22D3EE]">
            INSIGHT // {article.number}
          </span>
          <BookOpen
            className="relative z-10 w-5 h-5 text-[#A78BFA]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </div>

        <h3 className="font-display text-lg sm:text-xl font-bold text-[#111827] leading-snug group-hover:text-[#4338CA] transition-colors">
          {article.title}
        </h3>
        <p className="text-sm text-[#526079] leading-relaxed mt-3">
          {article.summary}
        </p>
      </div>

      <div className="pt-5 mt-5 border-t border-[#DCE2EF]">
        <button
          type="button"
          onClick={() => onRead(article)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#4338CA] hover:text-[#3730A3] min-h-[44px]"
        >
          <span>Read Demonstration Article</span>
          <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
