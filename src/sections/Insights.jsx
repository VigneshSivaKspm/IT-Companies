import React, { useState } from 'react';
import { ARTICLES_DATA } from '../data/articles';
import { SectionHeading } from '../components/SectionHeading';
import { ArticlePreview } from '../components/ArticlePreview';
import { ArticleDetails } from '../components/ArticleDetails';

export function Insights() {
  const [activeArticle, setActiveArticle] = useState(null);

  return (
    <section
      id="insights"
      className="bg-[#FFFFFF] text-[#111827] section-padding"
    >
      <div className="section-container space-y-12">
        <SectionHeading
          theme="light"
          eyebrow="Technology Insights"
          title="Ideas From the Edge of Technology."
          description="Static editorial perspectives on software architecture, responsible AI adoption, user experience design, enterprise systems, and business workflow alignment."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARTICLES_DATA.map((article) => (
            <ArticlePreview
              key={article.id}
              article={article}
              onRead={setActiveArticle}
            />
          ))}
        </div>
      </div>

      <ArticleDetails
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />
    </section>
  );
}
