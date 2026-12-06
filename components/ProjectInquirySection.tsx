'use client';

import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Mail,
  Phone,
  Send,
  Trash2,
} from 'lucide-react';
import {
  BUDGET_RANGE_OPTIONS,
  PROJECT_TRACK_OPTIONS,
  TIMELINE_OPTIONS,
  createPreliminaryLead,
  formatLeadTimestamp,
  validateProjectInquiry,
  type BudgetRangeId,
  type PreliminaryLead,
  type ProjectInquiryErrors,
  type ProjectTrackId,
  type TimelineId,
} from '@/lib/project-inquiry';

interface ProjectInquirySectionProps {
  supportEmail: string;
  supportPhone: string;
  deliveryDaysLabel: string;
  defaultClientName?: string;
  defaultClientEmail?: string;
  leads: readonly PreliminaryLead[];
  onSaveLead: (lead: PreliminaryLead) => void;
  onRemoveLead: (leadId: string) => void;
  onClearLeads: () => void;
}

export default function ProjectInquirySection({
  supportEmail,
  supportPhone,
  deliveryDaysLabel,
  defaultClientName = '',
  defaultClientEmail = '',
  leads,
  onSaveLead,
  onRemoveLead,
  onClearLeads,
}: ProjectInquirySectionProps) {
  const [clientName, setClientName] = useState(defaultClientName);
  const [clientEmail, setClientEmail] = useState(defaultClientEmail);
  const [companyName, setCompanyName] = useState('');
  const [projectType, setProjectType] = useState<ProjectTrackId>('fullstack-saas');
  const [budgetRange, setBudgetRange] = useState<BudgetRangeId>('25k-50k');
  const [timeline, setTimeline] = useState<TimelineId>('sprint-2-4w');
  const [requirements, setRequirements] = useState('');
  const [errors, setErrors] = useState<ProjectInquiryErrors>({});
  const [lastSubmittedLead, setLastSubmittedLead] = useState<PreliminaryLead | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validation = validateProjectInquiry({
      clientName,
      clientEmail,
      companyName,
      projectType,
      budgetRange,
      timeline,
      requirements,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      setLastSubmittedLead(null);
      return;
    }

    const newLead = createPreliminaryLead({
      clientName,
      clientEmail,
      companyName,
      projectType,
      budgetRange,
      timeline,
      requirements,
    });

    onSaveLead(newLead);
    setLastSubmittedLead(newLead);
    setErrors({});
    setClientName('');
    setClientEmail('');
    setCompanyName('');
    setRequirements('');
  };

  return (
    <section
      id="gwalior-contact"
      aria-labelledby="project-inquiry-heading"
      className="scroll-mt-24 bg-white border-b-2 border-[#111827]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-bold tracking-[0.12em] text-[#0F766E]">
              Project Inquiry · Dhruv Gupta
            </p>
            <h2
              id="project-inquiry-heading"
              className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111827] [text-wrap:balance]"
            >
              Tell Me About Your Project
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B5563] leading-relaxed">
              Share your requirements, target budget range, and preferred timeline. Every inquiry is
              captured immediately as a preliminary lead so we can move straight into architecture
              and sprint planning.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-[#374151] shrink-0">
            <a
              href={`mailto:${supportEmail}`}
              className="inline-flex items-center gap-1.5 font-bold text-[#172554] hover:text-[#1E40AF] hover:underline"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{supportEmail}</span>
            </a>
            <span aria-hidden="true" className="text-[#94A3B8]">
              ·
            </span>
            <a
              href={`tel:${supportPhone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 font-bold text-[#111827] hover:text-[#0F766E] hover:underline tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{supportPhone}</span>
            </a>
          </div>
        </div>

        {/* 2-Column Workspace: Project Inquiry Form + Saved Preliminary Leads State */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Dedicated Project Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label="Project Inquiry Form"
            className="lg:col-span-7 bg-[#F7F5EE] border-2 border-[#111827] rounded-2xl shadow-[6px_6px_0px_#111827] p-6 sm:p-8 space-y-5"
          >
            {lastSubmittedLead && (
              <div
                role="status"
                aria-live="polite"
                data-testid="inquiry-confirmation"
                className="p-4 rounded-xl bg-[#ECFDF5] border-2 border-[#0F766E] text-[#065F46] flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#0F766E]" aria-hidden="true" />
                <div className="text-xs sm:text-sm leading-relaxed">
                  <p className="font-extrabold text-[#111827]">
                    Preliminary lead saved ({lastSubmittedLead.id})
                  </p>
                  <p className="mt-0.5 text-[#065F46]">
                    Thank you, {lastSubmittedLead.clientName}. Your{' '}
                    {lastSubmittedLead.projectTypeLabel} inquiry ({lastSubmittedLead.budgetLabel} ·{' '}
                    {lastSubmittedLead.timelineLabel}) is saved in Preliminary Leads.
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inquiry-client-name"
                  className="block text-xs font-extrabold text-[#111827] mb-1.5"
                >
                  Your Name <span className="text-[#B91C1C]">*</span>
                </label>
                <input
                  id="inquiry-client-name"
                  name="clientName"
                  type="text"
                  autoComplete="name"
                  required
                  value={clientName}
                  onChange={(e) => {
                    setClientName(e.target.value);
                    if (errors.clientName) {
                      setErrors((prev) => ({ ...prev, clientName: undefined }));
                    }
                  }}
                  placeholder="e.g. Aarav Mehta"
                  aria-invalid={Boolean(errors.clientName)}
                  aria-describedby={errors.clientName ? 'inquiry-name-error' : undefined}
                  className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border-2 rounded-xl text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#1E40AF] ${
                    errors.clientName ? 'border-[#B91C1C]' : 'border-[#111827]'
                  }`}
                />
                {errors.clientName && (
                  <p id="inquiry-name-error" className="mt-1 text-xs font-semibold text-[#B91C1C]">
                    {errors.clientName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="inquiry-client-email"
                  className="block text-xs font-extrabold text-[#111827] mb-1.5"
                >
                  Work Email <span className="text-[#B91C1C]">*</span>
                </label>
                <input
                  id="inquiry-client-email"
                  name="clientEmail"
                  type="email"
                  autoComplete="email"
                  required
                  value={clientEmail}
                  onChange={(e) => {
                    setClientEmail(e.target.value);
                    if (errors.clientEmail) {
                      setErrors((prev) => ({ ...prev, clientEmail: undefined }));
                    }
                  }}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.clientEmail)}
                  aria-describedby={errors.clientEmail ? 'inquiry-email-error' : undefined}
                  className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border-2 rounded-xl text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#1E40AF] ${
                    errors.clientEmail ? 'border-[#B91C1C]' : 'border-[#111827]'
                  }`}
                />
                {errors.clientEmail && (
                  <p id="inquiry-email-error" className="mt-1 text-xs font-semibold text-[#B91C1C]">
                    {errors.clientEmail}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inquiry-company"
                  className="block text-xs font-extrabold text-[#111827] mb-1.5"
                >
                  Company or Brand <span className="font-normal text-[#6B7280]">(Optional)</span>
                </label>
                <input
                  id="inquiry-company"
                  name="companyName"
                  type="text"
                  autoComplete="organization"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Northstar Labs"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border-2 border-[#111827] rounded-xl text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-project-type"
                  className="block text-xs font-extrabold text-[#111827] mb-1.5"
                >
                  Project Type
                </label>
                <select
                  id="inquiry-project-type"
                  name="projectType"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value as ProjectTrackId)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border-2 border-[#111827] rounded-xl text-[#111827] font-semibold focus:outline-none focus:ring-2 focus:ring-[#1E40AF] cursor-pointer"
                >
                  {PROJECT_TRACK_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inquiry-budget-range"
                  className="block text-xs font-extrabold text-[#111827] mb-1.5"
                >
                  Budget Range <span className="text-[#B91C1C]">*</span>
                </label>
                <select
                  id="inquiry-budget-range"
                  name="budgetRange"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value as BudgetRangeId)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border-2 border-[#111827] rounded-xl text-[#111827] font-semibold focus:outline-none focus:ring-2 focus:ring-[#1E40AF] cursor-pointer"
                >
                  {BUDGET_RANGE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label} — {opt.hint}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="inquiry-timeline"
                  className="block text-xs font-extrabold text-[#111827] mb-1.5"
                >
                  Target Timeline <span className="text-[#B91C1C]">*</span>
                </label>
                <select
                  id="inquiry-timeline"
                  name="timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value as TimelineId)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border-2 border-[#111827] rounded-xl text-[#111827] font-semibold focus:outline-none focus:ring-2 focus:ring-[#1E40AF] cursor-pointer"
                >
                  {TIMELINE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label} ({opt.hint})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label
                  htmlFor="inquiry-requirements"
                  className="block text-xs font-extrabold text-[#111827]"
                >
                  Project Requirements <span className="text-[#B91C1C]">*</span>
                </label>
                <span className="text-[11px] font-mono text-[#6B7280] tabular-nums">
                  {requirements.trim().length} / 2000 chars
                </span>
              </div>
              <textarea
                id="inquiry-requirements"
                name="requirements"
                rows={4}
                required
                value={requirements}
                onChange={(e) => {
                  setRequirements(e.target.value);
                  if (errors.requirements) {
                    setErrors((prev) => ({ ...prev, requirements: undefined }));
                  }
                }}
                placeholder="Describe key features, integrations, goals, or reference sites you have in mind..."
                aria-invalid={Boolean(errors.requirements)}
                aria-describedby={errors.requirements ? 'inquiry-requirements-error' : undefined}
                className={`w-full px-3.5 py-2.5 text-sm bg-white border-2 rounded-xl text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#1E40AF] resize-y ${
                  errors.requirements ? 'border-[#B91C1C]' : 'border-[#111827]'
                }`}
              />
              {errors.requirements && (
                <p
                  id="inquiry-requirements-error"
                  className="mt-1 text-xs font-semibold text-[#B91C1C]"
                >
                  {errors.requirements}
                </p>
              )}
            </div>

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-[#4B5563]">
                Typical response within 24 hours · Sprint turnaround {deliveryDaysLabel}
              </p>
              <button
                type="submit"
                className="tactile-btn inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-[#172554] hover:bg-[#0F766E] text-[#D9F238] hover:text-white text-xs font-extrabold tracking-wide whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Submit Project Inquiry</span>
              </button>
            </div>
          </form>

          {/* Right Column: Live Preliminary Leads State Panel */}
          <aside
            aria-labelledby="preliminary-leads-heading"
            className="lg:col-span-5 bg-white border-2 border-[#111827] rounded-2xl shadow-[6px_6px_0px_#111827] overflow-hidden"
          >
            <div className="px-5 py-4 bg-[#172554] text-[#F7F5EE] border-b-2 border-[#111827] flex items-center justify-between gap-3">
              <div>
                <h3
                  id="preliminary-leads-heading"
                  className="font-display text-lg font-extrabold tracking-tight"
                >
                  Preliminary Leads
                </h3>
                <p
                  data-testid="preliminary-leads-count"
                  className="text-xs font-mono text-[#D9F238] mt-0.5 tabular-nums"
                >
                  {leads.length} {leads.length === 1 ? 'saved inquiry' : 'saved inquiries'}
                </p>
              </div>
              {leads.length > 0 && (
                <button
                  type="button"
                  onClick={onClearLeads}
                  className="min-h-[34px] px-3 py-1.5 rounded-lg border border-white/25 text-xs font-bold text-[#F7F5EE] hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="p-5">
              {leads.length === 0 ? (
                <div className="py-8 px-4 text-center border border-dashed border-[#CBD5E1] rounded-xl bg-[#FAF9F5]">
                  <p className="font-display text-base font-extrabold text-[#111827]">
                    No preliminary leads yet
                  </p>
                  <p className="mt-1.5 text-xs text-[#4B5563] leading-relaxed max-w-xs mx-auto">
                    Complete the Project Inquiry form on the left to capture requirements, budget
                    range, and timeline. Saved leads stay accessible across reloads.
                  </p>
                </div>
              ) : (
                <ul
                  data-testid="preliminary-leads-list"
                  className="divide-y divide-[#E2E8F0] max-h-[520px] overflow-y-auto pr-1"
                >
                  {leads.map((lead) => (
                    <li key={lead.id} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono text-[#4B5563]">
                            <span className="font-bold text-[#0F766E] tabular-nums">
                              {lead.id}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>Preliminary</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {formatLeadTimestamp(lead.createdAt)}
                            </span>
                          </div>
                          <p className="mt-1 font-display text-base font-extrabold text-[#111827] truncate">
                            {lead.clientName}
                            {lead.companyName && (
                              <span className="font-sans text-xs font-semibold text-[#4B5563]">
                                {' '}
                                · {lead.companyName}
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-[#1E40AF] font-semibold truncate">
                            {lead.clientEmail}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveLead(lead.id)}
                          aria-label={`Remove lead for ${lead.clientName}`}
                          className="w-8 h-8 rounded-lg border border-[#111827]/20 text-[#6B7280] hover:text-[#B91C1C] hover:border-[#B91C1C] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#111827] tabular-nums">
                        <span className="font-bold">{lead.budgetLabel}</span>
                        <span aria-hidden="true" className="text-[#94A3B8]">
                          /
                        </span>
                        <span>{lead.timelineLabel}</span>
                        <span aria-hidden="true" className="text-[#94A3B8]">
                          /
                        </span>
                        <span className="text-[#4B5563]">{lead.projectTypeLabel}</span>
                      </div>

                      <p className="mt-2 text-xs text-[#4B5563] leading-relaxed">
                        {lead.requirements}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
