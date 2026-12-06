'use client';

import Link from 'next/link';
import {
  ShieldCheck,
  Truck,
  Calculator,
  Award,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';

const WHY_TRUE_COLORS_ITEMS = [
  {
    id: 'gst',
    icon: ShieldCheck,
    iconColor: '#0F766E',
    title: 'Security & Clean Code Ownership',
    body: 'Every build ships with strict TypeScript types, CSRF/auth hardening, automated unit tests, and 100% Git repo ownership.',
  },
  {
    id: 'delivery',
    icon: Truck,
    iconColor: '#1E40AF',
    title: 'Rapid Sprints & Live Staging',
    body: 'Track every milestone live from day one with preview staging links, daily async updates, and zero-downtime cloud deploys.',
  },
  {
    id: 'tier',
    icon: Calculator,
    iconColor: '#701A75',
    title: 'Transparent Fixed-Scope Tiers',
    body: 'Inspect exact starting estimates and multi-sprint discounts upfront before booking — zero surprise retainers or hidden fees.',
  },
  {
    id: 'quality',
    icon: Award,
    iconColor: '#CA8A04',
    title: 'Browser-Verified Craft',
    body: 'Every screen is verified across mobile, tablet, and desktop viewports for 95+ Lighthouse speed, accessibility, and zero layout bugs.',
  },
] as const;

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const WHY_GRID_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const WHY_CARD_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.36,
      ease: REVEAL_EASE,
    },
  },
};

interface WhyTrueColorsSectionProps {
  bulkOfferPercent: number;
}

export default function WhyTrueColorsSection({
  bulkOfferPercent,
}: WhyTrueColorsSectionProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: REVEAL_EASE }}
            className="space-y-4"
          >
            <p className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#1E40AF]">
              Why Work With Dhruv Gupta · Engineering Standards
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111827] [text-wrap:balance]">
              Production Full-Stack Execution, Built to Scale
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              Launching a startup MVP, upgrading a business storefront, or hiring a reliable
              full-stack developer? Every project combines crisp Neo-Brutalist/modern UI with
              rock-solid backends — and up to {bulkOfferPercent}% savings on multi-sprint builds.
            </p>
          </motion.div>

          <motion.div
            variants={WHY_GRID_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2"
          >
            {WHY_TRUE_COLORS_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.id}
                  variants={WHY_CARD_VARIANTS}
                  whileHover={{ scale: 1.03, y: -3 }}
                  transition={{ duration: 0.2, ease: REVEAL_EASE }}
                  className="bg-white border-2 border-[#111827] rounded-2xl p-4 shadow-[4px_4px_0px_#111827] will-change-transform"
                >
                  <Icon className="w-5 h-5 mb-2" style={{ color: item.iconColor }} />
                  <h3 className="font-display text-base font-extrabold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#4B5563] mt-1 leading-relaxed">
                    {item.body}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        {/* Interactive Comparison Card: Starter vs MVP vs Dedicated Partner */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.12, ease: REVEAL_EASE }}
          className="lg:col-span-6"
        >
          <div className="bg-white border-2 border-[#111827] rounded-2xl shadow-[8px_8px_0px_#111827] overflow-hidden">
            <div className="px-6 py-4 bg-[#172554] text-[#F7F5EE] border-b-2 border-[#111827] flex items-center justify-between">
              <div>
                <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#D9F238]">
                  Transparent Engagement Tiers · INR Pricing
                </p>
                <h3 className="font-display text-xl font-extrabold mt-0.5">
                  Project Scope Breakdown
                </h3>
              </div>
              <Sparkles className="w-6 h-6 text-[#D9F238]" />
            </div>

            <div className="p-4 sm:p-6 space-y-3.5">
              <div className="p-3.5 sm:p-4 rounded-xl border-2 border-[#E2E8F0] bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-mono font-bold uppercase text-[#64748B]">
                    Rapid Launch · 4–5 Days
                  </p>
                  <p className="font-display text-base sm:text-lg font-extrabold text-[#111827]">
                    Landing Site &amp; Brand Kit
                  </p>
                  <p className="text-xs text-[#4B5563]">Responsive Next.js UI, SEO &amp; custom domain</p>
                </div>
                <div className="sm:text-right shrink-0">
                  <p className="font-mono text-base sm:text-lg font-extrabold text-[#111827] tabular-nums">
                    ₹11,900
                  </p>
                  <p className="text-[11px] font-mono text-[#64748B] tabular-nums">
                    Fixed scope
                  </p>
                </div>
              </div>

              <div className="p-3.5 sm:p-4 rounded-xl border-2 border-[#111827] bg-[#D9F238]/35 shadow-[3px_3px_0px_#111827] flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                <div className="min-w-0">
                  <span className="inline-block px-2 py-0.5 rounded bg-[#172554] text-[#D9F238] text-[10px] font-mono font-extrabold uppercase">
                    Most Popular · Full-Stack Build
                  </span>
                  <p className="font-display text-base sm:text-lg font-extrabold text-[#111827] mt-1">
                    Production Web App / Store + Admin
                  </p>
                  <p className="text-xs text-[#111827] font-medium">
                    Database, Auth, Real-Time Sync &amp; 14-day warranty
                  </p>
                </div>
                <div className="sm:text-right shrink-0">
                  <p className="font-mono text-base sm:text-lg font-extrabold text-[#0F766E] tabular-nums">
                    ₹24,999
                  </p>
                  <p className="text-[11px] font-mono font-bold text-[#0F766E] tabular-nums">
                    10–14 days · Full repo
                  </p>
                </div>
              </div>

              <div className="p-3.5 sm:p-4 rounded-xl border-2 border-[#1E40AF] bg-[#EFF6FF] flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                <div className="min-w-0">
                  <span className="inline-block px-2 py-0.5 rounded bg-[#1E40AF] text-white text-[10px] font-mono font-extrabold uppercase">
                    Multi-Sprint Partner · Save up to {bulkOfferPercent}%
                  </span>
                  <p className="font-display text-base sm:text-lg font-extrabold text-[#111827] mt-1">
                    Custom Startup MVP &amp; Retainer
                  </p>
                  <p className="text-xs text-[#4B5563]">
                    Dedicated roadmap execution, AI &amp; cloud scaling
                  </p>
                </div>
                <div className="sm:text-right shrink-0">
                  <p className="font-mono text-base sm:text-lg font-extrabold text-[#1E40AF] tabular-nums">
                    From ₹19,999/mo
                  </p>
                  <p className="text-[11px] font-mono font-bold text-[#1E40AF] tabular-nums">
                    Priority weekly sprints
                  </p>
                </div>
              </div>

              <Link
                href="/stationery"
                className="tactile-btn w-full min-h-[44px] py-3 px-5 rounded-full bg-[#172554] hover:bg-[#1E40AF] text-[#F7F5EE] text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 mt-2 text-center"
              >
                <span>Explore Full-Stack Case Studies &amp; Tiers</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
