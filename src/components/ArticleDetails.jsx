import React from 'react';
import { AccessibleModal } from './AccessibleModal';
import { DemoNotice } from './DemoNotice';

export function ArticleDetails({ article, onClose }) {
  return (
    <AccessibleModal
      isOpen={Boolean(article)}
      onClose={onClose}
      eyebrow={article ? `${article.category} • ${article.readTime}` : ''}
      title={article ? article.title : ''}
      maxWidth="max-w-2xl"
    >
      {article && (
        <div className="space-y-5">
          <DemoNotice
            theme="light"
            text="Local educational article preview — static demonstration content."
          />
          <p className="font-medium text-base text-[#111827] leading-relaxed">
            {article.summary}
          </p>
          <div className="space-y-4 text-sm sm:text-base text-[#526079] leading-relaxed">
            {article.body.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      )}
    </AccessibleModal>
  );
}
