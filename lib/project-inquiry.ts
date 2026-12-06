export type BudgetRangeId =
  | 'under-15k'
  | '15k-25k'
  | '25k-50k'
  | '50k-1l'
  | '1l-plus';

export type TimelineId =
  | 'urgent-1w'
  | 'sprint-2-4w'
  | 'quarter-1-2m'
  | 'flexible';

export type ProjectTrackId =
  | 'fullstack-saas'
  | 'ui-design-system'
  | 'ecommerce-store'
  | 'ai-integration'
  | 'mvp-retainer';

export interface SelectOption<T extends string> {
  id: T;
  label: string;
  hint: string;
}

export const BUDGET_RANGE_OPTIONS: readonly SelectOption<BudgetRangeId>[] = [
  { id: 'under-15k', label: 'Under ₹15,000', hint: 'Landing page or UI audit' },
  { id: '15k-25k', label: '₹15,000 – ₹25,000', hint: 'Starter kit or focused web build' },
  { id: '25k-50k', label: '₹25,000 – ₹50,000', hint: 'Full-stack web app + admin hub' },
  { id: '50k-1l', label: '₹50,000 – ₹1,00,000', hint: 'Multi-sprint SaaS MVP & integrations' },
  { id: '1l-plus', label: '₹1,00,000+', hint: 'End-to-end product engineering retainer' },
] as const;

export const TIMELINE_OPTIONS: readonly SelectOption<TimelineId>[] = [
  { id: 'urgent-1w', label: 'ASAP (Within 1 Week)', hint: 'Rapid sprint kickoff' },
  { id: 'sprint-2-4w', label: '2–4 Weeks', hint: 'Standard production build' },
  { id: 'quarter-1-2m', label: '1–2 Months', hint: 'Phased SaaS / MVP rollout' },
  { id: 'flexible', label: 'Flexible / Exploring', hint: 'Scoping & architecture phase' },
] as const;

export const PROJECT_TRACK_OPTIONS: readonly SelectOption<ProjectTrackId>[] = [
  { id: 'fullstack-saas', label: 'Full-Stack Web App / SaaS', hint: 'Next.js, API, database & auth' },
  { id: 'ui-design-system', label: 'UI/UX & Interactive Studio', hint: 'Design system, brand canvas & motion' },
  { id: 'ecommerce-store', label: 'E-Commerce & Checkout Platform', hint: 'Storefront, UPI/Stripe & live orders' },
  { id: 'ai-integration', label: 'AI Search & Workflow Automation', hint: 'Smart search, voice & LLM tooling' },
  { id: 'mvp-retainer', label: 'Startup MVP / Engineering Retainer', hint: 'Dedicated weekly sprint execution' },
] as const;

export interface ProjectInquiryInput {
  clientName: string;
  clientEmail: string;
  companyName?: string;
  projectType: ProjectTrackId;
  budgetRange: BudgetRangeId;
  timeline: TimelineId;
  requirements: string;
}

export interface ProjectInquiryErrors {
  clientName?: string;
  clientEmail?: string;
  projectType?: string;
  budgetRange?: string;
  timeline?: string;
  requirements?: string;
}

export interface PreliminaryLead {
  id: string;
  status: 'preliminary';
  createdAt: string;
  clientName: string;
  clientEmail: string;
  companyName: string;
  projectType: ProjectTrackId;
  projectTypeLabel: string;
  budgetRange: BudgetRangeId;
  budgetLabel: string;
  timeline: TimelineId;
  timelineLabel: string;
  requirements: string;
}

export const PRELIMINARY_LEADS_STORAGE_KEY = 'dhruv_portfolio_preliminary_leads_v1';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function findOptionLabel<T extends string>(
  options: readonly SelectOption<T>[],
  id: string
): string | null {
  const match = options.find((opt) => opt.id === id);
  return match ? match.label : null;
}

export function validateProjectInquiry(input: ProjectInquiryInput): {
  valid: boolean;
  errors: ProjectInquiryErrors;
} {
  const errors: ProjectInquiryErrors = {};

  const name = input.clientName.trim();
  if (name.length < 2) {
    errors.clientName = 'Enter your name (at least 2 characters).';
  } else if (name.length > 100) {
    errors.clientName = 'Name must be under 100 characters.';
  }

  const email = input.clientEmail.trim();
  if (!email) {
    errors.clientEmail = 'Enter your email address so Dhruv can reply.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.clientEmail = 'Enter a valid email address (e.g. alex@company.com).';
  }

  if (!findOptionLabel(PROJECT_TRACK_OPTIONS, input.projectType)) {
    errors.projectType = 'Select a valid project category.';
  }

  if (!findOptionLabel(BUDGET_RANGE_OPTIONS, input.budgetRange)) {
    errors.budgetRange = 'Select a budget range.';
  }

  if (!findOptionLabel(TIMELINE_OPTIONS, input.timeline)) {
    errors.timeline = 'Select a target timeline.';
  }

  const req = input.requirements.trim();
  if (req.length < 15) {
    errors.requirements = 'Share a brief summary of your requirements (at least 15 characters).';
  } else if (req.length > 2000) {
    errors.requirements = 'Requirements summary must be under 2,000 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createPreliminaryLead(
  input: ProjectInquiryInput,
  now: Date = new Date(),
  randomSuffix?: string
): PreliminaryLead {
  const year = now.getFullYear();
  const suffix =
    randomSuffix ??
    String(Math.floor(1000 + Math.random() * 9000));

  const projectTypeLabel =
    findOptionLabel(PROJECT_TRACK_OPTIONS, input.projectType) ??
    PROJECT_TRACK_OPTIONS[0].label;
  const budgetLabel =
    findOptionLabel(BUDGET_RANGE_OPTIONS, input.budgetRange) ??
    BUDGET_RANGE_OPTIONS[1].label;
  const timelineLabel =
    findOptionLabel(TIMELINE_OPTIONS, input.timeline) ??
    TIMELINE_OPTIONS[1].label;

  return {
    id: `LEAD-${year}-${suffix}`,
    status: 'preliminary',
    createdAt: now.toISOString(),
    clientName: input.clientName.trim(),
    clientEmail: input.clientEmail.trim().toLowerCase(),
    companyName: (input.companyName ?? '').trim(),
    projectType: input.projectType,
    projectTypeLabel,
    budgetRange: input.budgetRange,
    budgetLabel,
    timeline: input.timeline,
    timelineLabel,
    requirements: input.requirements.trim(),
  };
}

export function prependPreliminaryLead(
  existing: readonly PreliminaryLead[],
  lead: PreliminaryLead,
  maxLeads: number = 50
): PreliminaryLead[] {
  const deduped = existing.filter((item) => item.id !== lead.id);
  return [lead, ...deduped].slice(0, maxLeads);
}

export function removePreliminaryLead(
  existing: readonly PreliminaryLead[],
  leadId: string
): PreliminaryLead[] {
  return existing.filter((item) => item.id !== leadId);
}

export function parseStoredPreliminaryLeads(raw: string | null): PreliminaryLead[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is PreliminaryLead => {
        if (!item || typeof item !== 'object') return false;
        const candidate = item as Record<string, unknown>;
        return (
          typeof candidate.id === 'string' &&
          typeof candidate.clientName === 'string' &&
          typeof candidate.clientEmail === 'string' &&
          typeof candidate.requirements === 'string' &&
          typeof candidate.budgetLabel === 'string' &&
          typeof candidate.timelineLabel === 'string' &&
          typeof candidate.createdAt === 'string'
        );
      })
      .slice(0, 50);
  } catch {
    return [];
  }
}

export function formatLeadTimestamp(isoDate: string): string {
  try {
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) return 'Saved';
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return 'Saved';
  }
}
