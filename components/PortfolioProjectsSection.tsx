'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  RotateCcw,
  Search,
} from 'lucide-react';
import SafeProductImage from './SafeProductImage';
import { IMAGE_PRESETS } from '@/lib/catalog';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_OWNER,
  PORTFOLIO_PROJECTS,
  filterPortfolioProjects,
  getPortfolioCategoryCounts,
  getUniqueTechStackTags,
  type PortfolioCategoryId,
  type PortfolioProject,
} from '@/lib/portfolio-projects';

interface PortfolioProjectsSectionProps {
  projects?: readonly PortfolioProject[];
}

export default function PortfolioProjectsSection({
  projects = PORTFOLIO_PROJECTS,
}: PortfolioProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategoryId>('all');
  const [activeTech, setActiveTech] = useState<string | null>(null);
  const [projectQuery, setProjectQuery] = useState('');

  const categoryCounts = useMemo(
    () => getPortfolioCategoryCounts(projects),
    [projects]
  );

  const topTechTags = useMemo(
    () => getUniqueTechStackTags(projects).slice(0, 5),
    [projects]
  );

  const filteredProjects = useMemo(
    () =>
      filterPortfolioProjects(projects, {
        category: activeCategory,
        tech: activeTech,
        query: projectQuery,
      }),
    [projects, activeCategory, activeTech, projectQuery]
  );

  const hasActiveFilter =
    activeCategory !== 'all' || activeTech !== null || projectQuery.trim().length > 0;

  const resetFilters = () => {
    setActiveCategory('all');
    setActiveTech(null);
    setProjectQuery('');
  };

  return (
    <section
      id="portfolio-projects"
      aria-labelledby="portfolio-projects-heading"
      className="scroll-mt-24 max-w-[1360px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono font-bold tracking-[0.12em] text-[#0F766E]">
            Selected Engineering Work · {PORTFOLIO_OWNER.name}
          </p>
          <h2
            id="portfolio-projects-heading"
            className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111827] [text-wrap:balance]"
          >
            Portfolio Projects
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4B5563] leading-relaxed">
            Production full-stack platforms, interactive design studios, and AI-powered web
            applications architected and shipped by {PORTFOLIO_OWNER.name}. Filter by domain or
            stack to inspect each case study, live workspace, and repository.
          </p>
        </div>

        {/* Dynamic Project Counter + Quick Search */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#4B5563] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={projectQuery}
              onChange={(e) => setProjectQuery(e.target.value)}
              placeholder="Filter projects or tech..."
              aria-label="Filter portfolio projects by keyword or technology"
              className="w-full sm:w-60 min-h-[42px] pl-10 pr-3.5 py-2 text-sm bg-white border-2 border-[#111827] rounded-xl text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
            />
          </div>
          <p
            data-testid="portfolio-project-count"
            className="text-xs font-mono font-bold text-[#111827] tabular-nums whitespace-nowrap"
          >
            Showing {filteredProjects.length} of {projects.length} projects
          </p>
        </div>
      </div>

      {/* Interactive Category Tabs + Tech Filter Toolbar */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-6 mb-8 border-b-2 border-[#111827]/15">
        <div
          role="tablist"
          aria-label="Filter portfolio projects by category"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 xl:pb-0 shrink-0"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            const count = categoryCounts[category.id];
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-extrabold transition-colors whitespace-nowrap shrink-0 cursor-pointer border-2 ${
                  isSelected
                    ? 'bg-[#172554] text-[#D9F238] border-[#111827] shadow-[3px_3px_0px_#111827]'
                    : 'bg-white text-[#111827] border-[#111827]/20 hover:border-[#111827]'
                }`}
              >
                {category.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Interactive Tech Stack Filter Strip */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
          <span className="text-xs font-mono text-[#4B5563] mr-1">Stack:</span>
          {topTechTags.map((tag) => {
            const isSelected = activeTech === tag;
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveTech(isSelected ? null : tag)}
                className={`min-h-[32px] px-2.5 py-1 rounded-md text-xs font-mono font-semibold transition-colors whitespace-nowrap cursor-pointer border ${
                  isSelected
                    ? 'bg-[#D9F238] text-[#111827] border-[#111827] font-bold'
                    : 'bg-transparent text-[#374151] border-[#111827]/20 hover:border-[#111827] hover:bg-white'
                }`}
              >
                {tag}
              </button>
            );
          })}
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 min-h-[32px] px-2.5 py-1 text-xs font-bold text-[#B91C1C] hover:underline whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Dynamic Portfolio Project Grid */}
      {filteredProjects.length === 0 ? (
        <div className="bg-white border-2 border-[#111827] rounded-2xl shadow-[5px_5px_0px_#111827] p-8 sm:p-10 text-center space-y-3">
          <h3 className="font-display text-xl font-extrabold text-[#111827]">
            No projects match the active filter
          </h3>
          <p className="text-sm text-[#4B5563] max-w-md mx-auto">
            Try clearing the stack tag or search keyword to browse all {projects.length} projects
            built by {PORTFOLIO_OWNER.name}.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={resetFilters}
              className="tactile-btn inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 rounded-full bg-[#172554] text-[#D9F238] text-xs font-extrabold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Show All Projects</span>
            </button>
          </div>
        </div>
      ) : (
        <div
          data-testid="portfolio-projects-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {filteredProjects.map((project, index) => {
            const preset = IMAGE_PRESETS[project.imageKey];
            const indexLabel = String(index + 1).padStart(2, '0');

            return (
              <article
                key={project.id}
                data-testid={`portfolio-card-${project.id}`}
                className="group bg-white border-2 border-[#111827] rounded-2xl shadow-[6px_6px_0px_#111827] overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
              >
                <div>
                  {/* Project Visual Container */}
                  <div className="relative aspect-[16/10] w-full bg-[#F7F5EE] border-b-2 border-[#111827] overflow-hidden">
                    <SafeProductImage
                      src={preset.src}
                      alt={`${project.title} — ${project.tagline} by ${PORTFOLIO_OWNER.name}`}
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    {/* Clean Unboxed Single-Line Metadata Kicker (Zero-Pill Discipline) */}
                    <div className="flex items-center gap-2 text-xs font-mono text-[#4B5563] whitespace-nowrap overflow-hidden">
                      <span
                        className="font-bold shrink-0"
                        style={{ color: project.accentHex }}
                      >
                        {indexLabel}. {project.categoryLabel}
                      </span>
                      <span aria-hidden="true" className="shrink-0">·</span>
                      <span className="tabular-nums shrink-0">{project.year}</span>
                      <span aria-hidden="true" className="shrink-0">·</span>
                      <span className="truncate">{project.role}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#111827] leading-snug">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-[#4B5563] leading-relaxed">
                      {project.description}
                    </p>

                    {/* Quantitative Outcome Line */}
                    <p className="mt-4 pt-3 border-t border-[#111827]/12 text-xs font-mono font-bold text-[#111827] tabular-nums">
                      Outcome: {project.impactMetric}
                    </p>

                    {/* Clean Monospace Tech Stack Line */}
                    <div className="mt-2.5 text-xs font-mono text-[#374151] leading-relaxed">
                      <span className="text-[#6B7280] mr-1.5">Stack:</span>
                      {project.techStack.map((tech, techIdx) => (
                        <span key={tech}>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveTech(activeTech === tech ? null : tech)
                            }
                            className={`hover:text-[#1E40AF] hover:underline cursor-pointer ${
                              activeTech === tech
                                ? 'font-extrabold text-[#172554] underline'
                                : 'font-semibold'
                            }`}
                          >
                            {tech}
                          </button>
                          {techIdx < project.techStack.length - 1 && (
                            <span className="mx-1.5 text-[#94A3B8]" aria-hidden="true">
                              /
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Links Footer */}
                <div className="px-6 pb-6 pt-3 border-t border-[#111827]/10 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={project.caseStudyHref}
                    aria-label={`Inspect case study for ${project.title}`}
                    className="tactile-btn inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full text-xs font-extrabold text-white whitespace-nowrap shrink-0"
                    style={{ backgroundColor: project.accentHex }}
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                  </Link>

                  <div className="flex items-center gap-3.5 text-xs font-bold">
                    <Link
                      href={project.liveDemoHref}
                      aria-label={`Open live workspace for ${project.title}`}
                      className="inline-flex items-center gap-1 text-[#111827] hover:text-[#1E40AF] hover:underline whitespace-nowrap"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Live Demo</span>
                    </Link>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View source code for ${project.title} on GitHub`}
                      className="inline-flex items-center gap-1 text-[#4B5563] hover:text-[#111827] hover:underline whitespace-nowrap"
                    >
                      <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
