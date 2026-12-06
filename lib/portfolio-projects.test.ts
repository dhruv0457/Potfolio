import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_OWNER,
  PORTFOLIO_PROJECTS,
  filterPortfolioProjects,
  getPortfolioCategoryCounts,
  getUniqueTechStackTags,
} from './portfolio-projects';

test('PORTFOLIO_OWNER identifies Dhruv Gupta', () => {
  assert.equal(PORTFOLIO_OWNER.name, 'Dhruv Gupta');
  assert.ok(PORTFOLIO_OWNER.email.includes('@'));
  assert.ok(PORTFOLIO_OWNER.githubProfileUrl.startsWith('https://github.com/'));
});

test('every portfolio project has complete descriptions, tech stacks, and valid links', () => {
  assert.ok(PORTFOLIO_PROJECTS.length >= 6);
  const seenIds = new Set<string>();

  for (const project of PORTFOLIO_PROJECTS) {
    assert.ok(!seenIds.has(project.id), `Duplicate project id: ${project.id}`);
    seenIds.add(project.id);
    assert.ok(project.title.trim().length > 5);
    assert.ok(project.description.trim().length > 30);
    assert.ok(project.techStack.length >= 3);
    assert.ok(project.caseStudyHref.startsWith('/'));
    assert.ok(project.liveDemoHref.startsWith('/'));
    assert.ok(project.repoUrl.startsWith('https://'));
  }
});

test('getPortfolioCategoryCounts tallies each category accurately', () => {
  const counts = getPortfolioCategoryCounts(PORTFOLIO_PROJECTS);
  assert.equal(counts.all, PORTFOLIO_PROJECTS.length);
  assert.equal(
    counts.fullstack + counts['ui-studio'] + counts['ai-cloud'],
    counts.all
  );
  assert.equal(counts.fullstack, 2);
  assert.equal(counts['ui-studio'], 2);
  assert.equal(counts['ai-cloud'], 2);
});

test('filterPortfolioProjects filters by category, tech stack, and search query', () => {
  const all = filterPortfolioProjects(PORTFOLIO_PROJECTS, { category: 'all' });
  assert.equal(all.length, PORTFOLIO_PROJECTS.length);

  const uiOnly = filterPortfolioProjects(PORTFOLIO_PROJECTS, {
    category: 'ui-studio',
  });
  assert.equal(uiOnly.length, 2);
  assert.ok(uiOnly.every((p) => p.category === 'ui-studio'));

  const byTech = filterPortfolioProjects(PORTFOLIO_PROJECTS, {
    tech: 'TypeScript',
  });
  assert.ok(byTech.length >= 4);
  assert.ok(
    byTech.every((p) =>
      p.techStack.some((t) => t.toLowerCase() === 'typescript')
    )
  );

  const byQuery = filterPortfolioProjects(PORTFOLIO_PROJECTS, {
    query: 'gemini',
  });
  assert.equal(byQuery.length, 1);
  assert.equal(byQuery[0].id, 'ai-smart-search-voice-engine');

  const combinedMiss = filterPortfolioProjects(PORTFOLIO_PROJECTS, {
    category: 'ui-studio',
    query: 'firestore',
  });
  assert.equal(combinedMiss.length, 0);
});

test('getUniqueTechStackTags deduplicates and orders tags by frequency', () => {
  const tags = getUniqueTechStackTags(PORTFOLIO_PROJECTS);
  assert.equal(new Set(tags).size, tags.length);
  assert.equal(tags[0], 'TypeScript');
  assert.ok(tags.includes('Tailwind CSS'));
  assert.ok(PORTFOLIO_CATEGORIES.some((c) => c.id === 'all'));
});
