export const DEVELOPMENT_PROCESS = [
  {
    stage: '01',
    title: 'Discover',
    summary:
      'Understand business objectives, user requirements, existing processes and project constraints.',
    deliverables: ['Requirement overview', 'Stakeholder objectives', 'User needs', 'Project scope'],
    annotation: 'INTAKE // CONTEXT MAPPING',
  },
  {
    stage: '02',
    title: 'Strategise',
    summary:
      'Define the digital product direction, core features and appropriate development approach.',
    deliverables: ['Product roadmap', 'Feature priorities', 'Technology considerations', 'Delivery plan'],
    annotation: 'PLANNING // SCOPE ALIGNMENT',
  },
  {
    stage: '03',
    title: 'Design',
    summary: 'Translate requirements into meaningful digital experiences.',
    deliverables: ['User journeys', 'Wireframes', 'Interface concepts', 'Design system'],
    annotation: 'EXPERIENCE // PROTOTYPING',
  },
  {
    stage: '04',
    title: 'Engineer',
    summary: 'Present the implementation of software components and application architecture.',
    deliverables: [
      'Frontend components',
      'Application modules',
      'Integration architecture',
      'Technical documentation',
    ],
    annotation: 'BUILD // CLEAN ARCHITECTURE',
  },
  {
    stage: '05',
    title: 'Validate',
    summary: 'Evaluate the digital product against defined requirements.',
    deliverables: [
      'Functional testing',
      'Responsive testing',
      'Accessibility assessment',
      'Quality review',
    ],
    annotation: 'QA // VERIFICATION GATE',
  },
  {
    stage: '06',
    title: 'Launch',
    summary: 'Present the preparation of a software product for an appropriate deployment environment.',
    deliverables: ['Release preparation', 'Deployment planning', 'Documentation', 'Handover'],
    annotation: 'RELEASE // ENVIRONMENT HANDOVER',
  },
  {
    stage: '07',
    title: 'Evolve',
    summary: 'Explore ongoing maintenance, feedback and improvement opportunities.',
    deliverables: [
      'Maintenance planning',
      'Feature improvements',
      'Performance assessment',
      'Product iteration',
    ],
    annotation: 'LIFECYCLE // CONTINUOUS IMPROVEMENT',
  },
];
