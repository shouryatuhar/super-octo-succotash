export type ProjectTier = "flagship" | "featured" | "additional";

export type VisualKey =
  | "reprism"
  | "jobloom"
  | "incidentflow"
  | "hostsentinel"
  | "recapture"
  | "docintel";

export interface CaseStudySection {
  id: string;
  label: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  status: "IN PROGRESS" | "DEPLOYED" | "OPEN SOURCE";
  tier: ProjectTier;
  summary: string;
  keyFocus: string[];
  stack: string[];
  github: string;
  live?: string;
  apiDocs?: string;
  visual: VisualKey;
  specs: { label: string; value: string }[];
  sections: CaseStudySection[];
  implemented: string[];
  limitations: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "reprism",
    number: "01",
    title: "Reprism",
    subtitle: "Browser Bug Reporting & Verification Platform",
    category: "Developer Tools · QA · SaaS",
    status: "IN PROGRESS",
    tier: "flagship",
    summary:
      "A Chrome extension and web platform that records interaction timelines, screenshots, console errors, and failed network requests into shareable bug reports, paired with supported Playwright checks for fix verification.",
    keyFocus: [
      "Chrome MV3 recording",
      "Interaction, console, and network timelines",
      "Fix verification via supported Playwright checks",
    ],
    stack: [
      "TypeScript",
      "Next.js",
      "React",
      "Chrome Extension MV3",
      "Supabase",
      "PostgreSQL",
      "Playwright",
      "Docker",
    ],
    github: "https://github.com/shouryatuhar/Reprism",
    visual: "reprism",
    specs: [
      { label: "Status", value: "In progress" },
      { label: "Surface", value: "Chrome MV3 + Web Dashboard" },
      { label: "Verification", value: "Supported Playwright checks" },
      { label: "Storage", value: "Supabase and PostgreSQL" },
    ],
    sections: [
      {
        id: "context",
        label: "The Problem",
        heading: "Bug reports lose context before anyone opens the code.",
        paragraphs: [
          "Reporting a website bug usually means scattering screenshots, chat messages, console errors, and half-remembered steps across different tools. Developers spend more time piecing the issue together than fixing it.",
          "Reprism brings bug capture and fix verification into one place. Users record the issue through a Chrome extension, and developers review the structured evidence before verifying fixes with supported Playwright checks.",
        ],
      },
      {
        id: "how-it-works",
        label: "How It Works",
        heading: "Capture once, share safely, verify supported fixes.",
        paragraphs: [
          "During a session, the Manifest V3 extension tracks interactions, screenshots, console errors, and failed network requests and organizes them into a chronological timeline on the dashboard.",
          "Reports can be shared with access revocation controls. Where a check is supported by Playwright, developers can run verification and keep a record of each verification run and its evidence.",
        ],
        bullets: [
          "Privacy-conscious controls for what gets captured.",
          "Chronological timeline linking clicks, console output, and failed requests.",
          "Shareable links with access revocation.",
          "Verification history attached to each report.",
        ],
      },
    ],
    implemented: [
      "Chrome Extension (Manifest V3) for bug recording",
      "Automatic interaction and event timeline capture",
      "Screenshot and browser console capture",
      "Failed network request tracking",
      "Centralized bug-reporting dashboard",
      "Shareable reports with access revocation",
      "Automated fix verification for supported Playwright checks",
      "Verification history and evidence tracking",
      "Privacy-conscious data capture",
    ],
    limitations: [
      "Actively under development.",
      "Automated verification covers supported Playwright checks only; arbitrary website bug reproduction is not guaranteed.",
      "No public live deployment URL yet.",
    ],
  },
  {
    slug: "jobloom",
    number: "02",
    title: "Jobloom",
    subtitle: "Distributed Job Orchestration Platform",
    category: "Backend Infrastructure · Distributed Systems",
    status: "IN PROGRESS",
    tier: "flagship",
    summary:
      "A distributed job orchestration platform that runs background tasks reliably across multiple workers. Handles scheduling, prioritization, retries with exponential backoff, worker crash recovery, dead-letter queues, and DAG workflows.",
    keyFocus: [
      "Worker leases and heartbeats",
      "Exponential backoff retries and dead-letter queues",
      "Workflow and DAG orchestration",
    ],
    stack: [
      "Java 21",
      "Spring Boot",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Flyway",
      "Redis Streams",
      "Docker",
    ],
    github: "https://github.com/shouryatuhar/jobloom",
    visual: "jobloom",
    specs: [
      { label: "Status", value: "In progress" },
      { label: "Backend", value: "Java 21 and Spring Boot" },
      { label: "Data & Queue", value: "PostgreSQL and Redis Streams" },
      { label: "Migrations", value: "Flyway" },
    ],
    sections: [
      {
        id: "why",
        label: "The Problem",
        heading: "Slow background work should not live inside API requests.",
        paragraphs: [
          "Sending emails, processing files, generating reports, and calling external APIs all fail in messy ways when traffic grows or a worker drops mid-task.",
          "Jobloom moves that work into a dedicated orchestration layer. Applications submit jobs once; Jobloom handles queueing, prioritization, retries, cancellation, and execution monitoring.",
        ],
      },
      {
        id: "mechanics",
        label: "How It Works",
        heading: "Built on the assumption that workers will crash.",
        paragraphs: [
          "Workers acquire leases and send heartbeats while executing tasks. If a worker stops responding, the job is reclaimed instead of getting stuck.",
          "Transient failures retry with exponential backoff, idempotency prevents duplicate execution where configured, and exhausted tasks move into a dead-letter queue for inspection and replay. Multi-step jobs can also run as directed acyclic graph (DAG) workflows.",
        ],
        bullets: [
          "Multiple concurrent workers polling and executing tasks.",
          "Scheduling, prioritization, and job cancellation.",
          "Dead-letter queues with replay support.",
          "Execution history and monitoring dashboard in React and TypeScript.",
        ],
      },
    ],
    implemented: [
      "Distributed background job processing across multiple workers",
      "Job scheduling, prioritization, and cancellation",
      "Automatic retries with exponential backoff",
      "Worker leases, heartbeats, crash recovery, and reclamation",
      "Idempotent job execution",
      "Dead-letter queues and job replay",
      "Execution history and monitoring dashboard",
      "Workflow and DAG-based job orchestration",
    ],
    limitations: [
      "Actively under development with no published production benchmarks.",
      "Built without claiming verified cloud-scale SLA guarantees.",
      "No public live deployment URL yet; source code lives on GitHub.",
    ],
  },
  {
    slug: "incidentflow",
    number: "03",
    title: "IncidentFlow",
    subtitle: "Incident Management & Response Workspace",
    category: "Developer Tools · Full Stack",
    status: "DEPLOYED",
    tier: "featured",
    summary:
      "A deployed incident management platform with role-based response workflows, atomic incident timelines, idempotent monitoring webhooks, reliability analytics, and OpenAPI docs.",
    keyFocus: [
      "Idempotent webhooks",
      "Atomic timeline writes",
      "OpenAPI documentation",
    ],
    stack: ["TypeScript", "React", "Express", "Prisma", "PostgreSQL", "Docker"],
    github: "https://github.com/shouryatuhar/IncidentFlow",
    live: "https://frontend-murex-omega-87.vercel.app",
    apiDocs: "https://backend-pink-gamma-zqtni7yani.vercel.app/api/docs",
    visual: "incidentflow",
    specs: [
      { label: "Status", value: "Deployed" },
      { label: "Stack", value: "TypeScript, React, PostgreSQL" },
      { label: "API Docs", value: "OpenAPI 3.0" },
      { label: "Workflow", value: "Role-based access" },
    ],
    sections: [
      {
        id: "overview",
        label: "Overview",
        heading: "Keeping incident timelines reliable while alerts keep firing.",
        paragraphs: [
          "During an outage, duplicate webhook deliveries and concurrent edits can turn an incident log into noise. IncidentFlow handles this with idempotent webhook ingestion and atomic timeline writes.",
          "Users can declare, triage, investigate, and resolve incidents with role-based workflows, reliability analytics, and documented OpenAPI endpoints.",
        ],
      },
    ],
    implemented: [
      "Role-based incident declaration, triage, and resolution workflows",
      "Persistent incident timelines with atomic writes",
      "Idempotent monitoring webhook ingestion",
      "Reliability analytics",
      "OpenAPI documentation and deployed web app",
    ],
    limitations: [
      "Focused full-stack project rather than a replacement for enterprise paging tools.",
    ],
  },
  {
    slug: "hostsentinel",
    number: "04",
    title: "HostSentinel",
    subtitle: "Cross-Platform Host Security Auditor",
    category: "Security Tooling",
    status: "OPEN SOURCE",
    tier: "additional",
    summary:
      "A cross-platform auditor that checks Linux, macOS, and Windows hosts and turns findings into risk scores, evidence, remediation guidance, and HTML, PDF, or JSON reports.",
    keyFocus: ["Linux, macOS, Windows", "HTML, PDF, JSON reports"],
    stack: ["Python", "Shell"],
    github: "https://github.com/shouryatuhar/HostSentinel",
    visual: "hostsentinel",
    specs: [
      { label: "Platforms", value: "Linux, macOS, Windows" },
      { label: "Reports", value: "HTML, PDF, JSON" },
      { label: "Stack", value: "Python and Shell" },
    ],
    sections: [
      {
        id: "design",
        label: "Audit Model",
        heading: "Security findings backed by clear host evidence.",
        paragraphs: [
          "HostSentinel groups checks across SSH hardening, firewall exposure, persistence mechanisms, and privilege auditing. Each finding pairs system evidence with a risk score and concrete remediation steps.",
          "Reports export as HTML, PDF, or JSON for either human review or downstream tooling.",
        ],
      },
    ],
    implemented: [
      "Cross-platform checks on Linux, macOS, and Windows",
      "Evidence-backed findings with risk scores",
      "Remediation guidance",
      "HTML, PDF, and JSON report generation",
    ],
    limitations: [
      "Designed for local host auditing rather than continuous fleet-wide monitoring.",
    ],
  },
  {
    slug: "screen-recapture-detector",
    number: "05",
    title: "Screen Recapture Detector",
    subtitle: "Hybrid Image Classifier (MobileNetV3 + FFT)",
    category: "Computer Vision · ML",
    status: "DEPLOYED",
    tier: "additional",
    summary:
      "A hybrid classifier pairing MobileNetV3 with FFT-based moiré analysis to tell genuine photos apart from photos taken of digital screens.",
    keyFocus: ["86.21% best val", "78.87% eval", "142 images"],
    stack: ["Python", "TensorFlow", "Flask"],
    github: "https://github.com/shouryatuhar/frauddetector",
    live: "https://huggingface.co/spaces/sthrrrr/frauddetector",
    visual: "recapture",
    specs: [
      { label: "Best Validation", value: "86.21% accuracy" },
      { label: "Evaluation", value: "78.87% accuracy" },
      { label: "Dataset", value: "142 hand-collected images" },
      { label: "Demo", value: "Hugging Face Spaces" },
    ],
    sections: [
      {
        id: "signal",
        label: "Approach",
        heading: "Combining spatial features with frequency artifacts.",
        paragraphs: [
          "Photographing a digital screen creates subtle moiré interference between the pixel grid and the camera sensor. Pairing MobileNetV3 with FFT analysis gives the classifier both spatial and frequency signals.",
          "Evaluated on 142 hand-collected images, the model reached 86.21% best validation accuracy and 78.87% evaluation accuracy. Validation and evaluation numbers are reported separately because the dataset is small.",
        ],
      },
    ],
    implemented: [
      "Hybrid MobileNetV3 and FFT moiré pipeline",
      "Flask inference app deployed on Hugging Face Spaces",
      "Separate validation (86.21%) and evaluation (78.87%) reporting",
    ],
    limitations: [
      "Small 142-image dataset; broader lighting and screen diversity would be required for stronger generalization.",
    ],
  },
  {
    slug: "docintel-ai",
    number: "06",
    title: "DocIntel AI",
    subtitle: "PDF Outline & Resume Matching Tool",
    category: "Document Intelligence",
    status: "DEPLOYED",
    tier: "additional",
    summary:
      "A tool for extracting PDF outlines, searching documents by viewpoint, and matching resumes against job descriptions.",
    keyFocus: ["PDF outline extraction", "Viewpoint search", "Resume matching"],
    stack: ["Python", "FastAPI"],
    github: "https://github.com/shouryatuhar/docintel-ai",
    live: "https://docintel-ai-peach.vercel.app/",
    visual: "docintel",
    specs: [
      { label: "Status", value: "Deployed" },
      { label: "Backend", value: "Python and FastAPI" },
      { label: "Focus", value: "PDF structure and matching" },
    ],
    sections: [
      {
        id: "overview",
        label: "Overview",
        heading: "Making dense PDFs easier to navigate.",
        paragraphs: [
          "DocIntel AI extracts structured outlines from PDFs, finds relevant passages by viewpoint, and compares resumes against job descriptions over a FastAPI backend.",
        ],
      },
    ],
    implemented: [
      "PDF outline extraction",
      "Viewpoint-based search",
      "Resume-to-job matching",
    ],
    limitations: [
      "Compact utility rather than a full document management system.",
    ],
  },
];

export const FLAGSHIP_PROJECTS = PROJECTS.filter((p) => p.tier === "flagship");
export const FEATURED_PROJECT = PROJECTS.find((p) => p.tier === "featured")!;
export const ADDITIONAL_PROJECTS = PROJECTS.filter((p) => p.tier === "additional");

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
