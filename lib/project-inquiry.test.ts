import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUDGET_RANGE_OPTIONS,
  PROJECT_TRACK_OPTIONS,
  TIMELINE_OPTIONS,
  createPreliminaryLead,
  parseStoredPreliminaryLeads,
  prependPreliminaryLead,
  removePreliminaryLead,
  validateProjectInquiry,
} from './project-inquiry';

test('validateProjectInquiry rejects empty or malformed fields with explicit errors', () => {
  const result = validateProjectInquiry({
    clientName: 'A',
    clientEmail: 'invalid-email',
    projectType: 'fullstack-saas',
    budgetRange: '25k-50k',
    timeline: 'sprint-2-4w',
    requirements: 'too short',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.clientName);
  assert.ok(result.errors.clientEmail);
  assert.ok(result.errors.requirements);
});

test('validateProjectInquiry passes valid client requirements, budget range, and timeline', () => {
  const result = validateProjectInquiry({
    clientName: 'Aarav Mehta',
    clientEmail: 'aarav@northstar.io',
    companyName: 'Northstar Labs',
    projectType: 'fullstack-saas',
    budgetRange: '25k-50k',
    timeline: 'sprint-2-4w',
    requirements: 'Build a Next.js SaaS portal with role-based auth and live billing.',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('createPreliminaryLead normalizes fields and attaches readable labels', () => {
  const fixedDate = new Date('2026-12-06T10:30:00.000Z');
  const lead = createPreliminaryLead(
    {
      clientName: '  Aarav Mehta  ',
      clientEmail: '  AARAV@Northstar.IO ',
      companyName: ' Northstar Labs ',
      projectType: 'ai-integration',
      budgetRange: '50k-1l',
      timeline: 'quarter-1-2m',
      requirements: '  Integrate semantic AI search and automated intake workflows.  ',
    },
    fixedDate,
    '4821'
  );

  assert.equal(lead.id, 'LEAD-2026-4821');
  assert.equal(lead.status, 'preliminary');
  assert.equal(lead.clientName, 'Aarav Mehta');
  assert.equal(lead.clientEmail, 'aarav@northstar.io');
  assert.equal(lead.companyName, 'Northstar Labs');
  assert.equal(lead.budgetLabel, '₹50,000 – ₹1,00,000');
  assert.equal(lead.timelineLabel, '1–2 Months');
  assert.equal(lead.projectTypeLabel, 'AI Search & Workflow Automation');
  assert.equal(lead.createdAt, '2026-12-06T10:30:00.000Z');
});

test('prependPreliminaryLead, removePreliminaryLead, and parseStoredPreliminaryLeads manage state safely', () => {
  const first = createPreliminaryLead(
    {
      clientName: 'Priya Sharma',
      clientEmail: 'priya@studio.in',
      projectType: 'ui-design-system',
      budgetRange: '15k-25k',
      timeline: 'urgent-1w',
      requirements: 'Redesign our marketing site and interactive brand preview tool.',
    },
    new Date('2026-12-06T09:00:00.000Z'),
    '1001'
  );
  const second = createPreliminaryLead(
    {
      clientName: 'Kabir Verma',
      clientEmail: 'kabir@acme.io',
      projectType: 'mvp-retainer',
      budgetRange: '1l-plus',
      timeline: 'flexible',
      requirements: 'Partner on a multi-sprint SaaS MVP with cloud deployment and CI tests.',
    },
    new Date('2026-12-06T10:00:00.000Z'),
    '1002'
  );

  const list = prependPreliminaryLead([first], second);
  assert.equal(list.length, 2);
  assert.equal(list[0].id, 'LEAD-2026-1002');

  const afterRemove = removePreliminaryLead(list, 'LEAD-2026-1001');
  assert.equal(afterRemove.length, 1);
  assert.equal(afterRemove[0].id, 'LEAD-2026-1002');

  const roundTripped = parseStoredPreliminaryLeads(JSON.stringify(afterRemove));
  assert.equal(roundTripped.length, 1);
  assert.equal(roundTripped[0].clientName, 'Kabir Verma');

  assert.deepEqual(parseStoredPreliminaryLeads('not-valid-json'), []);
  assert.ok(BUDGET_RANGE_OPTIONS.length >= 5);
  assert.ok(TIMELINE_OPTIONS.length >= 4);
  assert.ok(PROJECT_TRACK_OPTIONS.length >= 5);
});
