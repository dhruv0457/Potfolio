export type PortfolioCategoryId = 'all' | 'fullstack' | 'ui-studio' | 'ai-cloud';

export type PortfolioImageKey =
  | 'notebooks'
  | 'apparel'
  | 'gifts'
  | 'pen'
  | 'mug'
  | 'desk'
  | 'cards'
  | 'hero';

export interface PortfolioProject {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: Exclude<PortfolioCategoryId, 'all'>;
  categoryLabel: string;
  year: string;
  role: string;
  impactMetric: string;
  techStack: readonly string[];
  imageKey: PortfolioImageKey;
  accentHex: string;
  caseStudyHref: string;
  liveDemoHref: string;
  repoUrl: string;
  featured: boolean;
}

export interface PortfolioCategoryOption {
  id: PortfolioCategoryId;
  label: string;
}

export const PORTFOLIO_OWNER = {
  name: 'Dhruv Gupta',
  role: 'Full-Stack Developer & Product Engineer',
  email: 'developerdhruv0457@gmail.com',
  githubHandle: 'dhruvgupta-dev',
  githubProfileUrl: 'https://github.com/dhruvgupta-dev',
} as const;

export const PORTFOLIO_CATEGORIES: readonly PortfolioCategoryOption[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full-Stack & SaaS' },
  { id: 'ui-studio', label: 'UI & Interactive' },
  { id: 'ai-cloud', label: 'AI & Cloud' },
] as const;

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    id: 'multi-store-commerce-engine',
    title: 'Multi-Store Commerce & Live Order Engine',
    tagline: 'Real-time storefront & encrypted client portal',
    description:
      'Production Next.js App Router platform unifying multi-track storefronts, encrypted browser persistence, real-time SSE milestone broadcasts, and zero-fee UPI checkout verification.',
    category: 'fullstack',
    categoryLabel: 'Full-Stack & SaaS',
    year: '2026',
    role: 'Lead Full-Stack Engineer',
    impactMetric: '98 Lighthouse · Sub-200ms SSE Sync',
    techStack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'SSE', 'Cloud Firestore'],
    imageKey: 'notebooks',
    accentHex: '#1E40AF',
    caseStudyHref: '/stationery?product=archival-linen-notebook-set',
    liveDemoHref: '/stationery',
    repoUrl: 'https://github.com/dhruvgupta-dev/multi-store-commerce-engine',
    featured: true,
  },
  {
    id: 'visual-live-edit-page-builder',
    title: 'Visual Live-Edit Page Builder Studio',
    tagline: 'Click-to-edit DOM & theme token workbench',
    description:
      'Browser-native visual editor with scoped CSS token overrides, instant typography controls, element inspector overlays, and clean undo/redo state management without external page-builder bloat.',
    category: 'ui-studio',
    categoryLabel: 'UI & Interactive',
    year: '2026',
    role: 'Frontend Architect',
    impactMetric: '60fps Inspector · Zero Layout Shift',
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'DOM Bridge', 'Node Test'],
    imageKey: 'apparel',
    accentHex: '#0F766E',
    caseStudyHref: '/print?product=custom-canvas-tote-bag',
    liveDemoHref: '/print',
    repoUrl: 'https://github.com/dhruvgupta-dev/visual-live-edit-studio',
    featured: true,
  },
  {
    id: 'ai-smart-search-voice-engine',
    title: 'AI Smart Search & Voice Command Engine',
    tagline: 'Natural-language discovery with Web Speech & Gemini',
    description:
      'Semantic query router that interprets spoken or typed intent, budget constraints, and product attributes into ranked catalog results with graceful fallback to instant local fuzzy search.',
    category: 'ai-cloud',
    categoryLabel: 'AI & Cloud',
    year: '2026',
    role: 'Full-Stack & AI Engineer',
    impactMetric: '3x Faster Discovery · Intent Routing',
    techStack: ['Next.js API', 'Gemini API', 'TypeScript', 'Web Speech API', 'Zod'],
    imageKey: 'desk',
    accentHex: '#172554',
    caseStudyHref: '/stationery?product=cotton-correspondence-suite',
    liveDemoHref: '/stationery?q=AI',
    repoUrl: 'https://github.com/dhruvgupta-dev/ai-smart-search-voice',
    featured: true,
  },
  {
    id: 'realtime-ops-admin-hub',
    title: 'Real-Time Operations & Admin Control Hub',
    tagline: 'Role-protected analytics, pricing & order workflow',
    description:
      'Authenticated operations workspace featuring live revenue charts, dynamic customer discount negotiation guardrails, instant status broadcasts, and stock-out alerting across devices.',
    category: 'fullstack',
    categoryLabel: 'Full-Stack & SaaS',
    year: '2025',
    role: 'Full-Stack Engineer',
    impactMetric: '4-Stage Live Pipeline · RBAC Auth',
    techStack: ['Node.js', 'Next.js', 'Recharts', 'RBAC Auth', 'PostgreSQL'],
    imageKey: 'pen',
    accentHex: '#1E40AF',
    caseStudyHref: '/stationery?product=australis-engraved-fountain-pen',
    liveDemoHref: '/shopkeeper',
    repoUrl: 'https://github.com/dhruvgupta-dev/realtime-ops-control-hub',
    featured: false,
  },
  {
    id: 'interactive-brand-preview-canvas',
    title: 'Interactive Product & Brand Preview Canvas',
    tagline: 'Live typography, color & artwork mockup studio',
    description:
      'Interactive canvas allowing clients to type brand names, upload vector logos, test custom ink palettes, and inspect responsive layout framing live before committing to a build.',
    category: 'ui-studio',
    categoryLabel: 'UI & Interactive',
    year: '2025',
    role: 'UI/UX Engineer',
    impactMetric: 'WCAG AA · Instant Canvas Render',
    techStack: ['React 19', 'TypeScript', 'SVG / Canvas', 'Motion', 'Tailwind CSS'],
    imageKey: 'mug',
    accentHex: '#0F766E',
    caseStudyHref: '/print?product=custom-architectural-ceramic-mug',
    liveDemoHref: '/print',
    repoUrl: 'https://github.com/dhruvgupta-dev/interactive-brand-canvas',
    featured: false,
  },
  {
    id: 'saas-client-mvp-starter-kit',
    title: 'Launch-Ready SaaS & Client MVP Starter Kit',
    tagline: 'Production boilerplate with auth, billing & CI tests',
    description:
      'Modular full-stack launch foundation built for rapid 5-to-14-day founder sprints, complete with typed API routes, automated unit tests, SEO metadata, and zero-downtime deployment scripts.',
    category: 'ai-cloud',
    categoryLabel: 'AI & Cloud',
    year: '2025',
    role: 'Principal Builder',
    impactMetric: '5-Day Launch · 100% Repo Ownership',
    techStack: ['Next.js 15', 'TypeScript', 'Docker', 'Cloud Run', 'Playwright'],
    imageKey: 'gifts',
    accentHex: '#701A75',
    caseStudyHref: '/gifts?product=executive-ready-gift-box',
    liveDemoHref: '/gifts',
    repoUrl: 'https://github.com/dhruvgupta-dev/saas-mvp-starter-kit',
    featured: false,
  },
] as const;

export interface PortfolioFilterCriteria {
  category?: PortfolioCategoryId;
  tech?: string | null;
  query?: string;
}

export function getPortfolioCategoryCounts(
  projects: readonly PortfolioProject[]
): Record<PortfolioCategoryId, number> {
  const counts: Record<PortfolioCategoryId, number> = {
    all: projects.length,
    fullstack: 0,
    'ui-studio': 0,
    'ai-cloud': 0,
  };

  for (const project of projects) {
    counts[project.category] += 1;
  }

  return counts;
}

export function getUniqueTechStackTags(
  projects: readonly PortfolioProject[]
): string[] {
  const frequency = new Map<string, number>();

  for (const project of projects) {
    for (const tech of project.techStack) {
      const normalized = tech.trim();
      if (!normalized) continue;
      frequency.set(normalized, (frequency.get(normalized) ?? 0) + 1);
    }
  }

  return Array.from(frequency.entries())
    .sort((a, b) => {
      if (b[1] !== a[1]) return b[1] - a[1];
      return a[0].localeCompare(b[0]);
    })
    .map(([tag]) => tag);
}

export function filterPortfolioProjects(
  projects: readonly PortfolioProject[],
  criteria: PortfolioFilterCriteria = {}
): PortfolioProject[] {
  const category = criteria.category ?? 'all';
  const tech = criteria.tech?.trim().toLowerCase() ?? '';
  const query = criteria.query?.trim().toLowerCase() ?? '';

  return projects.filter((project) => {
    if (category !== 'all' && project.category !== category) {
      return false;
    }

    if (tech) {
      const hasTech = project.techStack.some(
        (item) => item.toLowerCase() === tech
      );
      if (!hasTech) return false;
    }

    if (query) {
      const haystack = [
        project.title,
        project.tagline,
        project.description,
        project.categoryLabel,
        project.role,
        project.year,
        project.impactMetric,
        ...project.techStack,
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(query)) return false;
    }

    return true;
  });
}
