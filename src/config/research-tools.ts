/**
 * Represents a tool or project in the research portfolio.
 * The `taxonomyBucket` field is strictly enforced by the layout engine
 * in `ResearchAnalytics.tsx` to group and render items into respective sections.
 */
export interface ResearchTool {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  category: string;
  taxonomyBucket?: 'live-experiments' | 'engineering' | 'data-content' | 'e-commerce' | 'migrated';
  status: string;
  tags: string[];
  canonicalPath?: string;
  deepDivePath?: string;
  externalUrl?: string;
  externalLinkDisplayLabel?: string;
  sourceUrl?: string;
  isFeatured?: boolean;
  isFlagship?: boolean;
  excludeFromEngineeringTools?: boolean;
  image?: string;
  imageAlt?: string;
  migratedUrl?: string;
  inDevMessage?: {
    highlight: string;
    rest: string;
  };
  customPreview?: {
    logo: { prefix: string; accent: string; suffix: string };
    headline: { text: string; accent?: string }[];
    tagline: string;
  };
}

export const RESEARCH_TOOLS: ResearchTool[] = [
  {
    id: 'wcs-navigator',
    taxonomyBucket: 'live-experiments',
    title: 'WCS Navigator',
    subtitle: 'CALIFORNIA 2026 PRESETS & PERSONA SELECTOR',
    description: 'Explore how WCS Navigator uses a stateless, zero-dependency Python FastAPI backend and Gemini 3.5 Flash to process raw convention schedules into personalized RFC 5545 calendar files entirely in-memory.',
    category: 'Live Testbed',
    status: 'Live Tool',
    tags: ['React', 'WCS Events', 'Persona Generator', 'Schedule Parsing'],
    canonicalPath: '/wcs-navigator',
    deepDivePath: '/research/wcs-navigator-architecture',
    isFeatured: true,
    image: '/assets/research/wcs-navigator-preview.png',
    imageAlt: 'Screenshot of the WCS Navigator interactive schedule explorer and persona presets'
  },
  {
    id: 'gitops-pr-reviewer',
    taxonomyBucket: 'migrated',
    title: 'GitOps Code Review Agent',
    subtitle: 'Automated PR Auditing',
    description: 'LLM-powered PR auditing using GitHub Actions. Reviews code style and pattern consistency on every pull request. Migrated to primary portfolio.',
    category: 'DevAI System',
    status: 'Migrated',
    tags: ['GitHub Actions', 'LLM', 'PR Automation'],
    canonicalPath: '/research/gitops-pr-reviewer',
    migratedUrl: 'https://arii.github.io',
    sourceUrl: 'https://github.com/arii/tech-dancer/tree/main/dev-tools'
  },
  // Migrated Flagship Tools (Preserved for route resolution & graceful SEO fallbacks)
  {
    id: 'hrm-flagship',
    taxonomyBucket: 'migrated',
    title: 'HRM (Heart Rate Monitor)',
    description: 'Web Bluetooth heart-rate telemetry synced across multiple clients via persistent WebSocket server. Migrated to primary portfolio.',
    category: 'Product Development',
    status: 'Migrated',
    tags: ['React', 'Web Bluetooth', 'Spotify API'],
    migratedUrl: 'https://arii.github.io',
    sourceUrl: 'https://github.com/arii/hrm'
  },
  {
    id: 'repo-auditor-ai',
    taxonomyBucket: 'migrated',
    title: 'RepoAuditor AI',
    description: 'Automated GitHub PR auditing built on a Gemini-driven CI/CD pipeline. Migrated to primary portfolio.',
    category: 'DevAI Tooling',
    status: 'Migrated',
    tags: ['DevAI', 'GitHub API', 'Multi-Agent'],
    migratedUrl: 'https://arii.github.io',
    externalUrl: 'https://repo-auditor-ai.vercel.app/'
  },
  {
    id: 'boomtick-blog',
    taxonomyBucket: 'migrated',
    title: 'BoomTick.blog',
    description: 'West Coast Swing community platform and active testbed for RAG pipelines and LLM-assisted content workflows.',
    category: 'Product Development',
    status: 'Active',
    tags: ['Next.js', 'LLM Workflows', 'SEO'],
    migratedUrl: 'https://arii.github.io'
  },
  {
    id: 'deployment-impact-analyzer',
    taxonomyBucket: 'migrated',
    title: 'Deployment Impact Analyzer',
    subtitle: 'VISUAL IMPACT ANALYSIS PIPELINE',
    description: 'CI pipeline that determines which pages are visually affected by a pull request. Migrated to primary portfolio.',
    category: 'DevAI System',
    status: 'Migrated',
    tags: ['Playwright', 'Pixelmatch', 'Dependency Graph', 'CI/CD'],
    canonicalPath: '/research/deployment-impact-analyzer',
    migratedUrl: 'https://arii.github.io',
    sourceUrl: 'https://github.com/arii/tech-dancer/tree/main/dev-tools'
  }
];
