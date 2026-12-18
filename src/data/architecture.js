export const ARCHITECTURE_LAYERS = [
  {
    id: 'user-experience',
    code: 'LAYER 01',
    title: 'User Experience',
    items: ['Web applications', 'Mobile applications', 'Digital interfaces'],
    description:
      'The surface customers and internal teams interact with directly. Prioritises responsive layout, accessible controls, clear typography, and predictable feedback across browsers and mobile viewports.',
    considerations: ['WCAG accessibility standards', 'Mobile-first responsiveness', 'Design token consistency'],
  },
  {
    id: 'application-services',
    code: 'LAYER 02',
    title: 'Application Services',
    items: ['Business logic concepts', 'Application modules', 'Workflow coordination'],
    description:
      'Encapsulates domain rules, validation boundaries, approvals, and modular workflows so business processes stay decoupled from individual presentation screens.',
    considerations: ['Modular separation of concerns', 'Input validation', 'Clear state transitions'],
  },
  {
    id: 'integration-layer',
    code: 'LAYER 03',
    title: 'Integration Layer',
    items: ['API architecture concepts', 'External service integration', 'Information exchange'],
    description:
      'Defines structured contracts between frontend interfaces, internal modules, and external third-party platforms with clear error handling and data mapping.',
    considerations: ['Versioned API contracts', 'Graceful fallback behaviour', 'Minimal payload exchange'],
  },
  {
    id: 'data-layer',
    code: 'LAYER 04',
    title: 'Data Layer',
    items: ['Structured data', 'Document storage', 'Information management'],
    description:
      'Organises persistent business entities, analytical records, and supporting documents according to integrity requirements, retention rules, and query patterns.',
    considerations: ['Schema clarity', 'Data minimisation principles', 'Structured indexing'],
  },
  {
    id: 'infrastructure',
    code: 'LAYER 05',
    title: 'Infrastructure',
    items: ['Application hosting', 'Deployment environments', 'Monitoring concepts'],
    description:
      'Provides reproducible build pipelines, isolated staging and production environments, content delivery edge routing, and operational health visibility.',
    considerations: ['Environment isolation', 'Reproducible builds', 'Logging & diagnostics'],
  },
];

export const CROSS_CUTTING_PILLARS = [
  'Security principles',
  'Accessibility',
  'Software quality',
  'Observability',
  'Maintainability',
];
