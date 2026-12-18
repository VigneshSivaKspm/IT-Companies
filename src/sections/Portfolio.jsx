import React, { useState } from 'react';
import { PORTFOLIO_FILTERS, PROJECTS_DATA } from '../data/projects';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectDetails } from '../components/ProjectDetails';

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    activeFilter === 'All Projects'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((proj) => proj.filterTags.includes(activeFilter));

  return (
    <section
      id="work"
      className="bg-[#F7F8FC] text-[#111827] section-padding border-t border-[#DCE2EF]"
    >
      <div className="section-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            theme="light"
            eyebrow="Featured Product Portfolio"
            title="Ideas Made Tangible."
            description="Explore a curated collection of fictional digital product concepts demonstrating how modern software and thoughtful design can address different business requirements."
          />
          <DemoNotice
            theme="light"
            text="Fictional digital product concepts — not completed client projects."
          />
        </div>

        {/* Static Portfolio Category Filters */}
        <div
          role="tablist"
          aria-label="Filter digital product concepts by category"
          className="flex flex-wrap gap-2"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-[10px] px-4 py-2.5 min-h-[44px] text-sm font-medium transition-all border ${
                  isSelected
                    ? 'bg-[#4338CA] text-white border-[#4338CA] shadow-[0_8px_20px_-8px_rgba(67,56,202,0.5)]'
                    : 'bg-white text-[#526079] border-[#DCE2EF] hover:border-[#4338CA]/40 hover:text-[#111827]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Full-Width Alternating Editorial Gallery */}
        <div className="space-y-8">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenDetails={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
