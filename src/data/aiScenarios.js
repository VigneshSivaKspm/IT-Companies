export const AI_FEATURES = [
  {
    id: 'knowledge-assistant',
    number: '01',
    title: 'AI Knowledge Assistant',
    subtitle: 'Structured retrieval over internal documentation',
    question: 'What are the standard onboarding stages for a new enterprise web project?',
    references: [
      'Internal_Handbook_v2.4.pdf — Section 3.1',
      'Delivery_Playbook_Concept.md — Discovery Checklist',
    ],
    response:
      'According to the demonstration playbook, onboarding begins with a Discovery workshop covering stakeholder objectives, requirement mapping, and technical feasibility review before wireframing.',
    verificationNote: 'Human verification notice: Always confirm policy details against source documents.',
  },
  {
    id: 'document-processing',
    number: '02',
    title: 'Intelligent Document Processing',
    subtitle: 'Sample document extraction with human review gate',
    documentName: 'Sample_Vendor_Invoice_0419.pdf (Fictional)',
    extractedFields: [
      { label: 'Vendor Reference', value: 'Northstar Logistics Concept' },
      { label: 'Invoice Code', value: 'INV-DEMO-2026-0419' },
      { label: 'Billing Category', value: 'Infrastructure & Hosting' },
      { label: 'Review Status', value: 'Pending Human Approval' },
    ],
  },
  {
    id: 'customer-support',
    number: '03',
    title: 'AI-Assisted Customer Support',
    subtitle: 'Guided enquiry triage with human escalation',
    customerQuestion:
      'We have an older inventory spreadsheet workflow and want to explore a browser-based system. Where do we start?',
    assistantReply:
      'A structured requirement assessment can map your current inventory categories, approval steps, and reporting needs into a custom software scope. Would you like to route this summary to a solutions specialist?',
    escalationLabel: 'Escalate to Human Solutions Specialist',
  },
  {
    id: 'workflow-intelligence',
    number: '04',
    title: 'Workflow Intelligence',
    subtitle: 'Coordinated multi-step operational routing',
    stages: [
      { step: '01', label: 'Request Received', detail: 'Enquiry logged via structured form' },
      { step: '02', label: 'Information Classification', detail: 'Categorised by industry & domain' },
      { step: '03', label: 'Approval Review', detail: 'Assigned specialist validates scope' },
      { step: '04', label: 'Task Assignment', detail: 'Routed to engineering or design lead' },
      { step: '05', label: 'Status Update', detail: 'Stakeholder notified of next milestone' },
    ],
  },
];

export const AI_DEMO_SCENARIOS = [
  {
    id: 'summarise-doc',
    label: 'Summarise a sample business document',
    inputPreview:
      'Source: Quarterly_Operations_Review_Sample.txt — 14-page fictional report covering order turnaround, support response intervals, and manual data entry bottlenecks across two regional warehouses.',
    outputTitle: 'Scripted Document Summary',
    bullets: [
      'Primary bottleneck identified: duplicate manual entry between dispatch sheets and billing records.',
      'Customer support enquiries spike on Mondays around delivery status updates.',
      'Suggested exploration: unified status portal and automated intake validation with supervisor sign-off.',
    ],
    confidenceNote: 'Human review recommended before acting on extracted summaries.',
  },
  {
    id: 'organise-enquiry',
    label: 'Organise a sample customer enquiry',
    inputPreview:
      'Raw Enquiry (Fictional): "Hi, we run three retail clinics and need a website with appointment requests plus a simple internal portal for our reception desk to track follow-ups."',
    outputTitle: 'Structured Enquiry Breakdown',
    bullets: [
      'Industry Domain: Healthcare & Clinics (multi-location)',
      'Core Scope: Responsive public website + internal reception workflow portal',
      'Key Considerations: Accessibility compliance, clear appointment request routing, non-clinical administrative boundary.',
    ],
    confidenceNote: 'Prepared for human consultation review — no automated commitment created.',
  },
  {
    id: 'classify-support',
    label: 'Classify a fictional support request',
    inputPreview:
      'Ticket #DEMO-882: "Mobile menu overlaps the filter bar on 375px screens after our latest catalogue update, and two product thumbnails appear cropped."',
    outputTitle: 'Support Triage Classification',
    bullets: [
      'Category: Frontend UI & Responsive Layout',
      'Suggested Priority: High (impacts mobile navigation usability)',
      'Recommended Queue: UI Engineering & Cross-Viewport QA Verification',
    ],
    confidenceNote: 'Triage tags require engineer verification prior to sprint scheduling.',
  },
];
