import React from 'react';
import { Check } from 'lucide-react';
import { AccessibleModal } from './AccessibleModal';
import { DemoNotice } from './DemoNotice';

export function ProjectDetails({ project, onClose }) {
  return (
    <AccessibleModal
      isOpen={Boolean(project)}
      onClose={onClose}
      eyebrow={project ? `${project.category} • Concept ${project.number}` : ''}
      title={project ? project.title : ''}
    >
      {project && (
        <div className="space-y-6">
          <DemoNotice
            theme="light"
            text="Fictional digital product concept — not a completed client project."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-[14px] bg-[#F7F8FC] border border-[#DCE2EF] p-5">
              <p className="text-tech-label text-[#4338CA] mb-2">Business Challenge</p>
              <p className="text-sm text-[#111827] leading-relaxed">{project.challenge}</p>
            </div>
            <div className="rounded-[14px] bg-[#F7F8FC] border border-[#DCE2EF] p-5">
              <p className="text-tech-label text-[#4338CA] mb-2">Digital Product Concept</p>
              <p className="text-sm text-[#111827] leading-relaxed">{project.concept}</p>
            </div>
          </div>

          <div>
            <p className="text-tech-label text-[#4338CA] mb-3">Illustrative Feature Scope</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 list-none m-0 p-0">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-center gap-2.5 rounded-[10px] border border-[#DCE2EF] px-3.5 py-2.5 text-sm text-[#111827]"
                >
                  <Check className="w-4 h-4 text-[#4338CA] shrink-0" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-tech-label text-[#4338CA] mb-2.5">
              Illustrative Architecture &amp; Technologies
            </p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-tech text-xs px-3 py-1.5 rounded-[8px] bg-[#EEF0FF] text-[#4338CA]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </AccessibleModal>
  );
}
