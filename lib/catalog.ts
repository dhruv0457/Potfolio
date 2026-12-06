import type { StaticImageData } from 'next/image';

import heroWebAppsImg from '@/src/assets/images/portfolio_webapps_hero_1796554153049.jpg';
import uiStudioImg from '@/src/assets/images/portfolio_ui_studio_1796554153412.jpg';
import clientBuildsImg from '@/src/assets/images/portfolio_client_builds_1796554176271.jpg';
import backendDeskImg from '@/src/assets/images/portfolio_backend_desk_1796554222199.jpg';
import mobileCommerceImg from '@/src/assets/images/portfolio_mobile_commerce_1796554222263.jpg';

export type Department = 'stationery' | 'printing' | 'gifts';
export type CatalogFilter = 'all' | 'stationery' | 'printing' | 'gifts-ready' | 'gifts-custom';
export type GiftSubType = 'ready' | 'custom';
export type PrintSurface = 'shirt' | 'notebook' | 'mug' | 'tote' | 'pen' | 'cards' | 'giftbox';
export type FontStyleId = 'serif' | 'sans' | 'mono' | 'italic';

export type ImagePresetKey =
  | 'notebooks'
  | 'apparel'
  | 'gifts'
  | 'pen'
  | 'mug'
  | 'desk'
  | 'cards'
  | 'hero';

export const IMAGE_PRESETS: Record<
  ImagePresetKey,
  { label: string; src: StaticImageData }
> = {
  notebooks: { label: 'SaaS & Web App Build', src: heroWebAppsImg },
  pen: { label: 'Product Studio Workspace', src: clientBuildsImg },
  desk: { label: 'Backend & Cloud Architecture', src: backendDeskImg },
  apparel: { label: 'UI/UX Design System', src: uiStudioImg },
  mug: { label: 'Mobile & Responsive App', src: mobileCommerceImg },
  cards: { label: 'Interactive Component Kit', src: uiStudioImg },
  gifts: { label: 'Client Launch Package', src: clientBuildsImg },
  hero: { label: 'Full-Stack Studio Hero', src: heroWebAppsImg },
};

export interface PrintColorOption {
  id: string;
  label: string;
  hex: string;
}

export interface CustomizationConfig {
  customText: string;
  subText?: string;
  fontStyle: FontStyleId;
  inkColor: string;
  placement: string;
  uploadedArtwork?: string | null;
  uploadedFileName?: string | null;
}

export interface ProductReview {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  comment: string;
  photos?: string[];
  status?: 'approved' | 'pending' | 'hidden';
}

export interface ProductBadges {
  bestSeller?: boolean;
  recommended?: boolean;
  newArrival?: boolean;
}

export interface BulkSlab {
  minQty: number;
  discountPercent: number;
  label?: string;
}

export interface StoreAttributes {
  paperGsm?: string;
  packSize?: string;
  printMethod?: string;
  minOrderQty?: number;
  occasion?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  department: Department;
  departmentLabel: string;
  subcategory: string;
  giftType?: GiftSubType;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: StaticImageData | string;
  imagePresetKey?: ImagePresetKey;
  shortDescription: string;
  description: string;
  variants: {
    label: string;
    options: string[];
  };
  customizable: boolean;
  printSurface?: PrintSurface;
  placements?: string[];
  defaultCustomText?: string;
  customizationFee?: number;
  dispatchTime: string;
  inStock: boolean;
  stockCount: number;
  tag?: string;
  unitLabel?: string;
  badges?: ProductBadges;
  bulkSlabs?: BulkSlab[];
  storeAttributes?: StoreAttributes;
  specs: { label: string; value: string }[];
  reviews: ProductReview[];
}

export interface SerializedProduct extends Omit<Product, 'image'> {
  imagePresetKey: ImagePresetKey;
  customImageDataUrl?: string;
}

export interface StoreLegalConfig {
  legalBusinessName: string;
  tradeName: string;
  gstin: string;
  cinNumber: string;
  registeredAddress: string;
  supportEmail: string;
  supportPhone: string;
  grievanceOfficer: string;
  returnWindowDays: number;
  privacyPolicy: string;
  termsOfService: string;
  refundPolicy: string;
  shippingPolicy: string;
  lastUpdated: string;
}

export const DEFAULT_LEGAL_CONFIG: StoreLegalConfig = {
  legalBusinessName: 'Dhruv Gupta — Independent Full-Stack Engineering Studio',
  tradeName: 'Dhruv Gupta',
  gstin: 'AVAILABLE ON COMMERCIAL INVOICE',
  cinNumber: 'INDEPENDENT STUDIO · INDIA',
  registeredAddress:
    'Remote Worldwide · Based in India (IST / GMT+5:30) — Full-Stack Web & Product Engineering',
  supportEmail: 'developerdhruv0457@gmail.com',
  supportPhone: '+91 98264 51190',
  grievanceOfficer: 'Dhruv Gupta (Founder & Lead Full-Stack Engineer)',
  returnWindowDays: 14,
  privacyPolicy:
    'Project briefs, brand assets, and contact details shared through this portfolio are used strictly to scope, estimate, and deliver your web application or design engagement. Uploaded mockups and reference logos remain strictly confidential and are never shared with third parties. You may request deletion of your brief or contact record at any time via email.',
  termsOfService:
    'All client builds are delivered with clean, documented Git repositories and full source-code ownership transferred upon final milestone sign-off. Listed package estimates serve as transparent starting scopes; final timelines and deliverables are locked in writing before sprint kickoff.',
  refundPolicy:
    'Every fixed-scope project includes milestone checkpoints and a 14-day post-launch bug-fix warranty at no extra cost. If a sprint is cancelled before active engineering begins, any booking deposit is refunded in full.',
  shippingPolicy:
    'Starter Kits and Landing Pages are delivered to live staging within 4–7 business days. Full-stack MVPs and custom web applications ship in transparent weekly sprints with live staging URLs, automated test coverage, and zero-downtime cloud deployment.',
  lastUpdated: 'December 2026',
};

export interface PromoBanner {
  id: string;
  badgeText: string;
  headline: string;
  subtext: string;
  ctaLabel: string;
  targetStore: Department;
  accentBg: string;
  imageDataUrl?: string;
  active: boolean;
}

export interface UpiPaymentConfig {
  mode: 'dynamic' | 'static';
  upiId: string;
  payeeName: string;
  staticQrDataUrl?: string;
  instructions: string;
}

export interface StorefrontDesignConfig {
  shopOpen: boolean;
  closedNotice: string;
  pauseCheckoutWhenClosed: boolean;
  heroLocationLine: string;
  heroHeadline: string;
  heroSubtext: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  giftsCtaLabel: string;
  bulkOfferPercent: number;
  bulkOfferStripTitle: string;
  bulkOfferStripCta: string;
  deliveryDaysLabel: string;
  deliveryDaysSubtext: string;
  freeShippingAbove: number;
  upi: UpiPaymentConfig;
}

export const DEFAULT_DESIGN_CONFIG: StorefrontDesignConfig = {
  shopOpen: true,
  closedNotice:
    'Currently booked for active sprints. You can explore case studies and submit a project brief for the next available slot.',
  pauseCheckoutWhenClosed: false,
  heroLocationLine: 'Full-Stack Developer · Next.js, TypeScript & Cloud Systems · India & Remote',
  heroHeadline: 'Full-Stack Web Apps, Interactive UI & Client Builds by Dhruv Gupta',
  heroSubtext:
    'Welcome to my portfolio. Explore production SaaS & web applications, interactive UI/UX studios with live brand preview, or book ready-to-launch starter kits and custom freelance builds — all with live milestone tracking.',
  primaryCtaLabel: 'Explore Web Apps',
  secondaryCtaLabel: 'UI & Studios',
  giftsCtaLabel: 'Hire & Services',
  bulkOfferPercent: 20,
  bulkOfferStripTitle:
    'Booking multi-sprint product engineering or a full startup MVP? Save up to 20% on multi-module retainers.',
  bulkOfferStripCta: 'View Sprint Retainers',
  deliveryDaysLabel: '5–14 Days',
  deliveryDaysSubtext: 'Rapid MVP & launch sprints',
  freeShippingAbove: 10000,
  upi: {
    mode: 'dynamic',
    upiId: 'dhruvgupta@okaxis',
    payeeName: 'Dhruv Gupta Studio',
    instructions:
      'Optional direct UPI booking deposit (0% gateway fee) via Google Pay, PhonePe, or Paytm — or choose Schedule Call & Pay Later to start with zero upfront charge.',
  },
};

export type HoardingPlacement = 'big-banner' | 'in-grid';

export type HoardingCampaignType =
  | 'flash-sale'
  | 'new-arrival'
  | 'festive-drop'
  | 'bulk-offer';

export type HoardingFilterTarget =
  | 'all'
  | 'best-seller'
  | 'recommended'
  | 'new-arrival'
  | 'bulk'
  | 'gifts-ready'
  | 'gifts-custom';

export interface StoreHoarding {
  id: string;
  store: Department;
  placement: HoardingPlacement;
  campaignType?: HoardingCampaignType;
  eyebrow: string;
  headline: string;
  subtext: string;
  ctaLabel: string;
  filterTarget: HoardingFilterTarget;
  countdownHours: number;
  promoCode?: string;
  accentBg: string;
  active: boolean;
}

export interface PromoConfig {
  tickerItems: string[];
  banners: PromoBanner[];
  storeHoardings: StoreHoarding[];
}

export const DEFAULT_PROMO_CONFIG: PromoConfig = {
  tickerItems: [
    'OPEN FOR FREELANCE & FULL-TIME ROLES · NEXT.JS 15, REACT, TYPESCRIPT & NODE.JS',
    '40+ PRODUCTION BUILDS SHIPPED · REAL-TIME SSE, CLOUD FIRESTORE & POSTGRESQL',
    'LIVE INTERACTIVE UI STUDIOS · PREVIEW YOUR BRAND NAME RIGHT INSIDE THIS PORTFOLIO',
    '100% CLEAN SOURCE CODE OWNERSHIP · AUTOMATED UNIT & PLAYWRIGHT E2E TESTING',
    'TRANSPARENT MILESTONE TRACKING · FOLLOW EVERY SPRINT LIVE FROM DISCOVERY TO LAUNCH',
  ],
  banners: [
    {
      id: 'banner-bulk-paper',
      badgeText: 'FULL-STACK ENGINEERING · PRODUCTION GRADE',
      headline: 'End-to-End Web Apps, APIs & Real-Time Dashboards',
      subtext:
        'Type-safe Next.js & Node.js architectures engineered with live SSE updates, RBAC security, and cloud database sync.',
      ctaLabel: 'Browse Web Apps',
      targetStore: 'stationery',
      accentBg: '#172554',
      active: true,
    },
    {
      id: 'banner-print-fest',
      badgeText: 'INTERACTIVE FRONTEND · LIVE PREVIEW',
      headline: 'Design Systems, Visual Editors & Custom UI Tools',
      subtext:
        'Test live typography, brand colors, and interactive layout previews directly inside each UI showcase card.',
      ctaLabel: 'Open UI & Studios',
      targetStore: 'printing',
      accentBg: '#0F766E',
      active: true,
    },
    {
      id: 'banner-gifts-sale',
      badgeText: 'AVAILABLE FOR HIRE · Q4 & Q1 SLOTS',
      headline: 'Launch-Ready Starter Kits & Custom Client MVPs',
      subtext:
        'Shortlist a fixed-scope starter kit or book a dedicated custom build with clear milestones and 14-day launch support.',
      ctaLabel: 'Explore Services',
      targetStore: 'gifts',
      accentBg: '#701A75',
      active: true,
    },
  ],
  storeHoardings: [
    // WEB APPS & SAAS HOARDINGS
    {
      id: 'hoard-stn-big-1',
      store: 'stationery',
      placement: 'big-banner',
      campaignType: 'flash-sale',
      eyebrow: 'Featured Architecture · Full-Stack SaaS',
      headline: 'Multi-Store Real-Time Commerce & Ops Platform',
      subtext:
        'Engineered with Next.js App Router, live SSE order pipelines, encrypted client sessions, and 40+ automated tests.',
      ctaLabel: 'See Featured Builds',
      filterTarget: 'best-seller',
      countdownHours: 0,
      promoCode: 'NEXTJS15',
      accentBg: '#1E40AF',
      active: true,
    },
    {
      id: 'hoard-stn-big-2',
      store: 'stationery',
      placement: 'big-banner',
      campaignType: 'festive-drop',
      eyebrow: 'Multi-Sprint Retainers · Startup Ready',
      headline: 'Book 2+ Engineering Sprints & Save Up to 20%',
      subtext:
        'Ideal for founders shipping an MVP, API backend, or cloud dashboard with weekly staging deploys.',
      ctaLabel: 'View Sprint Tiers',
      filterTarget: 'bulk',
      countdownHours: 0,
      accentBg: '#172554',
      active: true,
    },
    {
      id: 'hoard-stn-grid-1',
      store: 'stationery',
      placement: 'in-grid',
      campaignType: 'bulk-offer',
      eyebrow: 'Multi-Module Engineering Discount',
      headline: 'Combining Frontend + Backend + Cloud Deployment? Auto Tier Savings Apply',
      subtext:
        'Open any build card to inspect exact tech specs, architecture milestones, and multi-sprint pricing.',
      ctaLabel: 'Filter Sprint Tiers',
      filterTarget: 'bulk',
      countdownHours: 0,
      accentBg: '#1E40AF',
      active: true,
    },
    {
      id: 'hoard-stn-grid-2',
      store: 'stationery',
      placement: 'in-grid',
      campaignType: 'new-arrival',
      eyebrow: 'Recent Engineering Releases',
      headline: 'Voice-Enabled Smart Search & Real-Time Firestore Sync Systems',
      subtext: 'Built with zero-bloat performance, strict TypeScript types, and clean REST contracts.',
      ctaLabel: 'View Recent Builds',
      filterTarget: 'new-arrival',
      countdownHours: 0,
      accentBg: '#172554',
      active: true,
    },

    // UI/UX & INTERACTIVE STUDIOS HOARDINGS
    {
      id: 'hoard-prt-big-1',
      store: 'printing',
      placement: 'big-banner',
      campaignType: 'flash-sale',
      eyebrow: 'Interactive UI Craft · Live Brand Preview',
      headline: 'Design Systems, Visual Editors & Motion Interfaces',
      subtext:
        'Open any UI studio build below to test your own brand headline, color palette, and logo directly on the live canvas.',
      ctaLabel: 'Explore Featured UI',
      filterTarget: 'best-seller',
      countdownHours: 0,
      promoCode: 'DESIGNKIT',
      accentBg: '#0F766E',
      active: true,
    },
    {
      id: 'hoard-prt-big-2',
      store: 'printing',
      placement: 'big-banner',
      campaignType: 'bulk-offer',
      eyebrow: 'Design + Code Under One Roof',
      headline: 'Pixel-Sharp Figma-to-Production React & Tailwind Builds',
      subtext:
        'Responsive from 375px mobile to ultrawide desktop with WCAG AA contrast and silky spring micro-interactions.',
      ctaLabel: 'Explore Recommended',
      filterTarget: 'recommended',
      countdownHours: 0,
      accentBg: '#115E59',
      active: true,
    },
    {
      id: 'hoard-prt-grid-1',
      store: 'printing',
      placement: 'in-grid',
      campaignType: 'flash-sale',
      eyebrow: 'Interactive Engineering Showcase',
      headline: 'Every UI Build Includes Accessible Keyboard Navigation & 98+ Lighthouse',
      subtext: 'Zero generic templates — every layout, type scale, and interaction is custom crafted.',
      ctaLabel: 'See Top UI Picks',
      filterTarget: 'recommended',
      countdownHours: 0,
      accentBg: '#0F766E',
      active: true,
    },
    {
      id: 'hoard-prt-grid-2',
      store: 'printing',
      placement: 'in-grid',
      campaignType: 'new-arrival',
      eyebrow: 'Recently Shipped UI Tools',
      headline: 'Live-Edit Visual Page Builder & Real-Time Canvas Customizer',
      subtext: 'Client-side image compression, instant state undo, and zero-reload publishing.',
      ctaLabel: 'Browse Recent Builds',
      filterTarget: 'new-arrival',
      countdownHours: 0,
      accentBg: '#115E59',
      active: true,
    },

    // CLIENT BUILDS & SERVICES HOARDINGS
    {
      id: 'hoard-gft-big-1',
      store: 'gifts',
      placement: 'big-banner',
      campaignType: 'flash-sale',
      eyebrow: 'Open For New Client Projects · Fast Turnaround',
      headline: 'Launch-Ready Starter Kits & Custom Full-Stack Builds',
      subtext:
        'Pick a fixed-price starter kit for rapid 5-day deployment or scope a bespoke MVP tailored to your startup roadmap.',
      ctaLabel: 'View Starter Kits',
      filterTarget: 'gifts-ready',
      countdownHours: 0,
      promoCode: 'LAUNCH20',
      accentBg: '#701A75',
      active: true,
    },
    {
      id: 'hoard-gft-big-new',
      store: 'gifts',
      placement: 'big-banner',
      campaignType: 'new-arrival',
      eyebrow: 'New Service Track · Dedicated Engineering',
      headline: 'Monthly Freelance Retainers & Frontend Architecture Overhauls',
      subtext:
        'Bring a dedicated full-stack engineer onto your team for feature delivery, UI revamps, and performance hardening.',
      ctaLabel: 'Explore New Services',
      filterTarget: 'new-arrival',
      countdownHours: 0,
      promoCode: 'RETAINER',
      accentBg: '#4A044E',
      active: true,
    },
    {
      id: 'hoard-gft-big-2',
      store: 'gifts',
      placement: 'big-banner',
      campaignType: 'festive-drop',
      eyebrow: 'Bespoke Product Engineering · End-to-End',
      headline: 'Custom MVPs, Client Portals & Production Codebases',
      subtext:
        'Add your project title and requirements right inside the configurator, submit your brief, and track every sprint live.',
      ctaLabel: 'Explore Custom Builds',
      filterTarget: 'gifts-custom',
      countdownHours: 0,
      accentBg: '#581C87',
      active: true,
    },
    {
      id: 'hoard-gft-grid-1',
      store: 'gifts',
      placement: 'in-grid',
      campaignType: 'flash-sale',
      eyebrow: 'Rapid Launch Track',
      headline: 'Need a Live Production Site This Week? Start With a Ready Kit',
      subtext: 'Includes custom branding, domain deployment, SEO metadata, and 14-day warranty.',
      ctaLabel: 'Filter Starter Kits',
      filterTarget: 'gifts-ready',
      countdownHours: 0,
      accentBg: '#701A75',
      active: true,
    },
    {
      id: 'hoard-gft-grid-2',
      store: 'gifts',
      placement: 'in-grid',
      campaignType: 'bulk-offer',
      eyebrow: 'Startup & Agency Partnerships',
      headline: 'Save Up to 20% When Booking Multi-Sprint Custom Product Builds',
      subtext: 'Direct founder-to-engineer communication with weekly demos and clean Git handoff.',
      ctaLabel: 'Explore Custom Builds',
      filterTarget: 'gifts-custom',
      countdownHours: 0,
      accentBg: '#581C87',
      active: true,
    },
  ],
};

export interface StoreThemeMeta {
  key: Department;
  route: string;
  name: string;
  shortName: string;
  tagline: string;
  subtitle: string;
  heroBg: string;
  accentHex: string;
  accentSoftBg: string;
  cardAccentBorder: string;
  ctaBg: string;
  ctaHoverBg: string;
  searchPlaceholder: string;
}

export const STORE_THEMES: Record<Department, StoreThemeMeta> = {
  stationery: {
    key: 'stationery',
    route: '/stationery',
    name: 'Dhruv Gupta · Web Apps & SaaS',
    shortName: 'Web Apps',
    tagline: 'Full-Stack Next.js, Real-Time APIs & Cloud Systems',
    subtitle:
      'Production web applications, multi-role SaaS dashboards, real-time streaming backends, and AI-powered search systems built with TypeScript and Next.js.',
    heroBg: 'bg-[#172554]',
    accentHex: '#1E40AF',
    accentSoftBg: 'bg-[#DBEAFE]',
    cardAccentBorder: 'border-t-4 border-t-[#1E40AF]',
    ctaBg: 'bg-[#172554]',
    ctaHoverBg: 'hover:bg-[#1E40AF]',
    searchPlaceholder: 'Search SaaS apps, Next.js dashboards, APIs, AI search...',
  },
  printing: {
    key: 'printing',
    route: '/print',
    name: 'Dhruv Gupta · UI/UX & Interactive Studios',
    shortName: 'UI & Studios',
    tagline: 'Design Systems, Visual Editors & Interactive Previews',
    subtitle:
      'High-craft design systems, visual live-edit studios, interactive brand previewers, and conversion-focused landing pages — test your own brand name live.',
    heroBg: 'bg-[#0F766E]',
    accentHex: '#0F766E',
    accentSoftBg: 'bg-[#CCFBF1]',
    cardAccentBorder: 'border-t-4 border-t-[#0F766E]',
    ctaBg: 'bg-[#0F766E]',
    ctaHoverBg: 'hover:bg-[#115E59]',
    searchPlaceholder: 'Search design systems, visual editors, landing pages, UI kits...',
  },
  gifts: {
    key: 'gifts',
    route: '/gifts',
    name: 'Dhruv Gupta · Client Builds & Services',
    shortName: 'Services',
    tagline: 'Launch-Ready Starter Kits & Custom Freelance Builds',
    subtitle:
      'Choose a fixed-scope Starter Kit for rapid deployment or configure a Custom MVP Build & Engineering Retainer with clear milestones and live progress tracking.',
    heroBg: 'bg-[#701A75]',
    accentHex: '#701A75',
    accentSoftBg: 'bg-[#FCE7F3]',
    cardAccentBorder: 'border-t-4 border-t-[#701A75]',
    ctaBg: 'bg-[#701A75]',
    ctaHoverBg: 'hover:bg-[#86198F]',
    searchPlaceholder: 'Search starter kits, custom MVPs, audits, retainers...',
  },
};

export interface CartItem {
  cartItemId: string;
  product: Product;
  variant: string;
  quantity: number;
  customization?: CustomizationConfig;
}

export const ORDER_STAGES: {
  step: 1 | 2 | 3 | 4;
  shortLabel: string;
  statusLabel: string;
}[] = [
  { step: 1, shortLabel: 'Brief Received', statusLabel: 'Brief Received — Reviewing Project Scope & Architecture' },
  { step: 2, shortLabel: 'In Development', statusLabel: 'In Development — Active Engineering Sprint by Dhruv Gupta' },
  { step: 3, shortLabel: 'QA & Review', statusLabel: 'QA & Review — Testing, Performance & Client Staging Sign-off' },
  { step: 4, shortLabel: 'Deployed Live', statusLabel: 'Deployed Live — Production Handover & Source Repo Delivered' },
];

export type OrderPaymentStatus =
  | 'pending_verification'
  | 'verified'
  | 'rejected'
  | 'cod_due';

export interface OrderRecord {
  orderId: string;
  storeKey?: Department;
  placedAt: string;
  estimatedDelivery: string;
  statusStep: 1 | 2 | 3 | 4;
  statusLabel: string;
  paymentMethod: 'upi' | 'upi-card' | 'cod';
  paymentStatus?: OrderPaymentStatus;
  upiUtr?: string;
  upiProofImage?: string;
  paymentVerifiedAt?: string;
  paymentNote?: string;
  confirmedAt?: string;
  deliveryPromiseNote?: string;
  cancelled?: boolean;
  cancelledAt?: string;
  cancellationReason?: string;
  giftWrap: boolean;
  giftNote?: string;
  gstBreakdown?: {
    taxableValue: number;
    gstAmount: number;
    gstRate: number;
  };
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  customer: {
    fullName: string;
    phone: string;
    address: string;
    city: string;
    pinCode: string;
  };
  items: {
    productId?: string;
    name: string;
    variant: string;
    quantity: number;
    unitPrice: number;
    customSummary?: string;
  }[];
}

export const HERO_IMAGE = heroWebAppsImg;

export const PRINT_COLOR_OPTIONS: PrintColorOption[] = [
  { id: 'prussian', label: 'Midnight Navy', hex: '#101828' },
  { id: 'cobalt', label: 'Royal Indigo', hex: '#1D4ED8' },
  { id: 'ochre', label: 'Amber Accent', hex: '#B45309' },
  { id: 'crimson', label: 'Studio Crimson', hex: '#991B1B' },
  { id: 'chalk', label: 'Alabaster Light', hex: '#FFFFFF' },
];

export const FONT_STYLE_OPTIONS: { id: FontStyleId; label: string; previewClass: string }[] = [
  { id: 'serif', label: 'Editorial Display', previewClass: 'font-display font-semibold tracking-tight' },
  { id: 'sans', label: 'Clean Grotesk', previewClass: 'font-sans font-semibold tracking-normal' },
  { id: 'mono', label: 'Developer Mono', previewClass: 'font-mono font-medium tracking-wider uppercase' },
  { id: 'italic', label: 'Signature Accent', previewClass: 'font-display italic font-medium tracking-normal' },
];

export const DEPARTMENTS = [
  {
    id: 'stationery' as const,
    filter: 'stationery' as CatalogFilter,
    index: '01',
    title: 'Web Apps & SaaS',
    subtitle: 'Full-stack Next.js platforms, real-time dashboards, secure APIs, and AI-assisted search workflows.',
    itemCount: 'Full-Stack Builds',
    image: heroWebAppsImg,
    ctaLabel: 'Browse Web Apps',
  },
  {
    id: 'printing' as const,
    filter: 'printing' as CatalogFilter,
    index: '02',
    title: 'UI/UX & Interactive',
    subtitle: 'Custom design systems, live-edit page builders, interactive brand previewers, and high-craft marketing sites.',
    itemCount: 'Interactive Studios',
    image: uiStudioImg,
    ctaLabel: 'Open UI & Studios',
  },
  {
    id: 'gifts' as const,
    filter: 'gifts-ready' as CatalogFilter,
    index: '03',
    title: 'Client Builds & Services',
    subtitle: 'Choose a launch-ready Starter Kit for fast delivery or commission a Custom MVP Build & Engineering Retainer.',
    itemCount: 'Starter Kits · Custom',
    image: clientBuildsImg,
    ctaLabel: 'Explore Starter Kits',
    secondaryFilter: 'gifts-custom' as CatalogFilter,
    secondaryCtaLabel: 'Commission Custom Build',
  },
];

export const PRODUCTS: Product[] = [
  // ================= TRACK 1: WEB APPS & SAAS =================
  {
    id: 'archival-linen-notebook-set',
    sku: 'DG-WA-101',
    name: 'Multi-Store Commerce & Live Order Engine',
    department: 'stationery',
    departmentLabel: 'Web Apps',
    subcategory: 'Full-Stack SaaS',
    price: 24999,
    originalPrice: 29999,
    rating: 5.0,
    reviewCount: 42,
    image: heroWebAppsImg,
    imagePresetKey: 'notebooks',
    shortDescription: 'End-to-end multi-department Next.js platform with real-time SSE order sync, Firestore persistence, and admin portal.',
    description:
      'Architected for high-reliability commerce and service businesses. Features isolated storefront views with unified encrypted login, instant SSE order notifications, role-protected owner controls, and automated Playwright & unit test coverage.',
    variants: {
      label: 'Engagement Scope',
      options: ['Starter MVP', 'Growth Stack', 'Full Production', 'Enterprise Source'],
    },
    customizable: true,
    printSurface: 'notebook',
    placements: ['Hero Brand Title', 'Navigation Header', 'Dashboard Workspace'],
    defaultCustomText: 'YOUR BRAND APP',
    customizationFee: 0,
    dispatchTime: 'Delivered in 10–14 days',
    inStock: true,
    stockCount: 8,
    tag: 'Featured Build',
    badges: { bestSeller: true, recommended: true },
    specs: [
      { label: 'Core Stack', value: 'Next.js 15, React 19, TypeScript, Tailwind' },
      { label: 'Realtime Layer', value: 'Server-Sent Events (SSE) + Cloud Firestore' },
      { label: 'Security', value: 'CSRF Protection, AES-256-GCM, Rate Limits' },
      { label: 'Deliverables', value: 'Live Deployment + Full Git Source Code' },
    ],
    reviews: [
      {
        id: 'r1',
        author: 'Rohan Kulkarni',
        role: 'Founder, Studio K Digital',
        rating: 5,
        date: '14 Oct 2026',
        comment: 'Dhruv delivered our entire multi-store app ahead of schedule. The real-time order dashboard and test coverage saved our team months.',
      },
      {
        id: 'r2',
        author: 'Meera Nair',
        role: 'Product Director, Bengaluru',
        rating: 5,
        date: '29 Sep 2026',
        comment: 'Clean TypeScript architecture, blazing fast mobile performance, and super responsive communication through every sprint.',
      },
    ],
  },
  {
    id: 'australis-engraved-fountain-pen',
    sku: 'DG-WA-102',
    name: 'Real-Time Operations & Admin Control Hub',
    department: 'stationery',
    departmentLabel: 'Web Apps',
    subcategory: 'Internal Tools & Dashboards',
    price: 18500,
    originalPrice: 22000,
    rating: 4.9,
    reviewCount: 31,
    image: backendDeskImg,
    imagePresetKey: 'desk',
    shortDescription: 'Role-based operations cockpit with live KPI telemetry, instant approval workflows, and cloud database sync.',
    description:
      'Built for teams replacing clunky spreadsheets with a fast, secure web portal. Supports multi-role permissions, live incoming request alerts, instant search & filtering, and one-click cloud backups.',
    variants: {
      label: 'Deployment Scope',
      options: ['Single Team Hub', 'Multi-Role RBAC', 'Custom API + Cloud'],
    },
    customizable: true,
    printSurface: 'pen',
    placements: ['Workspace Title', 'Admin Portal Header'],
    defaultCustomText: 'OPS CONTROL',
    customizationFee: 0,
    dispatchTime: 'Delivered in 7–10 days',
    inStock: true,
    stockCount: 10,
    tag: 'Flagship',
    badges: { recommended: true },
    specs: [
      { label: 'Frontend', value: 'Next.js App Router + Modular Hooks' },
      { label: 'Auth & RBAC', value: 'HttpOnly Sessions + Google OAuth Sync' },
      { label: 'Analytics', value: 'Live KPI Metrics, Filters & CSV Exports' },
      { label: 'Hosting', value: 'Vercel / Cloud Run / VPS Ready' },
    ],
    reviews: [
      {
        id: 'r3',
        author: 'Siddharth Verma',
        role: 'Operations Lead, New Delhi',
        rating: 5,
        date: '02 Nov 2026',
        comment: 'Our team processes 3x more requests daily with zero confusion. Everything updates in real time without refreshing the page.',
      },
    ],
  },
  {
    id: 'slate-oak-desk-organizer',
    sku: 'DG-WA-103',
    name: 'SaaS Client Billing & UPI/Stripe Portal',
    department: 'stationery',
    departmentLabel: 'Web Apps',
    subcategory: 'Billing & Auth Platforms',
    price: 21900,
    rating: 4.9,
    reviewCount: 27,
    image: mobileCommerceImg,
    imagePresetKey: 'mug',
    shortDescription: 'Self-serve client portal with direct UPI verification, automated GST invoice breakdowns, and subscription status.',
    description:
      'Eliminate manual payment follow-ups with a streamlined client checkout and billing portal. Supports zero-fee direct UPI QR flows, UTR verification queues, Stripe/Razorpay webhooks, and downloadable payment summaries.',
    variants: {
      label: 'Payment Stack',
      options: ['Direct UPI + Manual Verify', 'Razorpay / Stripe Webhooks'],
    },
    customizable: false,
    dispatchTime: 'Delivered in 10–12 days',
    inStock: true,
    stockCount: 6,
    specs: [
      { label: 'Payment Flows', value: 'Dynamic UPI QR, UTR Check & Webhooks' },
      { label: 'Invoicing', value: 'Automated Tax Breakdown & Client Receipts' },
      { label: 'Testing', value: 'Automated Validation & Edge-Case Suite' },
      { label: 'Compliance', value: 'Server-Side Input Validation & Sanitization' },
    ],
    reviews: [
      {
        id: 'r4',
        author: 'Ananya Deshmukh',
        role: 'Co-Founder, Pune',
        rating: 5,
        date: '19 Oct 2026',
        comment: 'Zero payment gateway cut on UPI bookings and our clients love how effortless the mobile checkout flow feels.',
      },
    ],
  },
  {
    id: 'cotton-correspondence-suite',
    sku: 'DG-WA-104',
    name: 'AI Smart Search & Voice Command Engine',
    department: 'stationery',
    departmentLabel: 'Web Apps',
    subcategory: 'AI & Automation',
    price: 14500,
    rating: 4.8,
    reviewCount: 19,
    image: backendDeskImg,
    imagePresetKey: 'desk',
    shortDescription: 'Natural-language catalog search powered by Gemini API with inline Web Speech voice input and deterministic fallback.',
    description:
      'Upgrade any web application with conversational voice and semantic search. Users speak or type natural intent (budgets, categories, actions) and get routed immediately—with deterministic client-side parsing so it stays instant even offline.',
    variants: {
      label: 'Integration Mode',
      options: ['Voice + Smart Intent API', 'Full Semantic Catalog Search'],
    },
    customizable: true,
    printSurface: 'cards',
    placements: ['Search Bar Integration', 'Assistant Prompt Brand'],
    defaultCustomText: 'SMART SEARCH AI',
    customizationFee: 0,
    dispatchTime: 'Delivered in 5–7 days',
    inStock: true,
    stockCount: 12,
    badges: { newArrival: true },
    specs: [
      { label: 'AI Model', value: 'Gemini API Server-Side Proxy Route' },
      { label: 'Voice Input', value: 'Native Web Speech API (Click-to-Talk)' },
      { label: 'Resilience', value: 'Deterministic Offline Fallback Parser' },
      { label: 'Latency', value: 'Sub-400ms Routing & Instant Filtering' },
    ],
    reviews: [
      {
        id: 'r5',
        author: 'Kavita Rao',
        role: 'Product Manager, Mumbai',
        rating: 5,
        date: '11 Oct 2026',
        comment: 'Smart search understood messy real-world queries immediately and never blocks users when API quotas fluctuate.',
      },
    ],
  },
  {
    id: 'bulk-a4-copier-exam-paper',
    sku: 'DG-WA-105',
    name: 'Backend API & Cloud Architecture Sprint',
    department: 'stationery',
    departmentLabel: 'Web Apps',
    subcategory: 'Backend Engineering',
    price: 12500,
    originalPrice: 15500,
    rating: 5.0,
    reviewCount: 48,
    image: heroWebAppsImg,
    imagePresetKey: 'hero',
    shortDescription: 'Focused 5-day engineering sprint for production REST APIs, database schema design, authentication, and cloud deployment.',
    description:
      'Need reliable backend engineering without hiring overhead? Book one or more dedicated 5-day sprints covering TypeScript API routes, Firestore or PostgreSQL schemas, security rules, rate limiting, and CI-ready automated tests.',
    variants: {
      label: 'Sprint Focus',
      options: ['REST API + DB Schema', 'Realtime SSE + Auth', 'Full Cloud Deployment'],
    },
    customizable: false,
    dispatchTime: '5-day turnaround per sprint',
    inStock: true,
    stockCount: 20,
    tag: 'Most Booked',
    unitLabel: 'sprint',
    badges: { bestSeller: true, recommended: true },
    bulkSlabs: [
      { minQty: 2, discountPercent: 10, label: '2-Sprint Product Bundle' },
      { minQty: 4, discountPercent: 16, label: 'Monthly Build Retainer' },
      { minQty: 6, discountPercent: 20, label: 'Full Quarter Partner' },
    ],
    storeAttributes: { paperGsm: 'Node.js / TS', packSize: '5-Day Sprint' },
    specs: [
      { label: 'Runtime', value: 'Node.js, Next.js API Routes, Express' },
      { label: 'Databases', value: 'Cloud Firestore, PostgreSQL, Prisma' },
      { label: 'Quality Gate', value: 'Automated Node:Test + Security Audit' },
      { label: 'Communication', value: 'Daily Async Updates + Staging Links' },
    ],
    reviews: [
      {
        id: 'r16',
        author: 'Sandeep Tiwari',
        role: 'CTO, GrowthStack India',
        rating: 5,
        date: '22 Nov 2026',
        comment:
          'We booked 3 backend sprints with Dhruv to harden our auth, Firestore rules, and real-time order streams. Zero production regressions since launch.',
        status: 'approved',
      },
    ],
  },

  // ================= TRACK 2: UI/UX & INTERACTIVE STUDIOS =================
  {
    id: 'custom-heavyweight-cotton-tee',
    sku: 'DG-UI-201',
    name: 'Neo-Brutalist Editorial Design System',
    department: 'printing',
    departmentLabel: 'UI & Studios',
    subcategory: 'Design Systems',
    price: 16900,
    originalPrice: 19900,
    rating: 4.9,
    reviewCount: 38,
    image: uiStudioImg,
    imagePresetKey: 'apparel',
    shortDescription: 'Distinctive high-contrast React & Tailwind component library with expressive display typography and tactile shadows.',
    description:
      'Break away from generic SaaS templates. This production UI kit delivers 35+ accessible components—modals, drawers, timelines, cards, and interactive filters—crafted with crisp contrast, fluid spacing, and responsive polish.',
    variants: {
      label: 'Deliverable Format',
      options: ['Design Tokens + Figma', 'React + Tailwind Kit', 'Full Brand Website', 'Multi-Route System'],
    },
    customizable: true,
    printSurface: 'shirt',
    placements: ['Hero Lockup', 'Brand Card Header', 'Full Landing Theme'],
    defaultCustomText: 'STUDIO SYSTEM',
    customizationFee: 0,
    dispatchTime: 'Delivered in 7 days',
    inStock: true,
    stockCount: 12,
    tag: 'Interactive Demo',
    badges: { bestSeller: true, recommended: true },
    specs: [
      { label: 'Visual Style', value: 'Editorial Grid + Tactile Micro-Depth' },
      { label: 'Components', value: '35+ Accessible React + Tailwind Primitives' },
      { label: 'Accessibility', value: 'WCAG AA Contrast + Full Keyboard Nav' },
      { label: 'Performance', value: '98+ Lighthouse Mobile & Desktop' },
    ],
    reviews: [
      {
        id: 'r6',
        author: 'Vikramjit Singh',
        role: 'Founder, Northline Studio',
        rating: 5,
        date: '05 Nov 2026',
        comment: 'Every investor and user comments on how sharp and memorable our interface looks. Zero cookie-cutter feel.',
      },
    ],
  },
  {
    id: 'custom-canvas-tote-bag',
    sku: 'DG-UI-202',
    name: 'Visual Live-Edit Page Builder Studio',
    department: 'printing',
    departmentLabel: 'UI & Studios',
    subcategory: 'Interactive Web Tools',
    price: 22500,
    rating: 4.9,
    reviewCount: 24,
    image: uiStudioImg,
    imagePresetKey: 'cards',
    shortDescription: 'In-browser visual editor letting non-technical teams click any text to edit copy and reposition UI elements live.',
    description:
      'Built from scratch without heavy third-party bloat. Empower clients to update headlines, buttons, banners, and styles right inside a live iframe preview with full undo/redo history and one-click cloud publishing.',
    variants: {
      label: 'Editor Scope',
      options: ['Inline Copy + Style Editor', 'Drag & Layout Studio', 'Full Multi-Page CMS'],
    },
    customizable: true,
    printSurface: 'tote',
    placements: ['Canvas Workspace', 'Toolbar Brand Header'],
    defaultCustomText: 'LIVE STUDIO',
    customizationFee: 0,
    dispatchTime: 'Delivered in 10 days',
    inStock: true,
    stockCount: 8,
    badges: { newArrival: true },
    specs: [
      { label: 'Architecture', value: 'DOM Selection Inspector + Pure Model' },
      { label: 'State Sync', value: 'Instant Preview + Cloud JSON Publish' },
      { label: 'Safety', value: 'Scoped CSS Overrides + Reset Controls' },
      { label: 'UX', value: 'Zero-Reload Split-Screen Controls' },
    ],
    reviews: [
      {
        id: 'r7',
        author: 'Nisha Thomas',
        role: 'Creative Director, Kochi',
        rating: 5,
        date: '22 Oct 2026',
        comment: 'Our marketing team updates campaign headlines in 30 seconds without waiting for a developer deploy.',
      },
    ],
  },
  {
    id: 'custom-architectural-ceramic-mug',
    sku: 'DG-UI-203',
    name: 'Interactive Product & Brand Preview Canvas',
    department: 'printing',
    departmentLabel: 'UI & Studios',
    subcategory: 'Interactive Previews',
    price: 15500,
    originalPrice: 18500,
    rating: 4.9,
    reviewCount: 29,
    image: mobileCommerceImg,
    imagePresetKey: 'mug',
    shortDescription: 'Real-time client-side visual customizer supporting live typography, color swatches, and instant logo uploads.',
    description:
      'Boost conversion rates by letting visitors preview their text, font pairing, accent colors, and uploaded artwork live on screen before submitting a brief or order—complete with automatic client-side image compression.',
    variants: {
      label: 'Canvas Tier',
      options: ['Typography + Swatches', 'Logo Upload + Multi-View', 'Full Checkout Sync'],
    },
    customizable: true,
    printSurface: 'mug',
    placements: ['Center Stage Preview', 'Split Card Banner'],
    defaultCustomText: 'BRAND PREVIEW',
    customizationFee: 0,
    dispatchTime: 'Delivered in 6–8 days',
    inStock: true,
    stockCount: 15,
    tag: 'Case Study',
    badges: { recommended: true },
    specs: [
      { label: 'Rendering', value: 'Zero-Latency React Live Preview Layer' },
      { label: 'Uploads', value: 'Client-Side Canvas Image Compression' },
      { label: 'Mobile UX', value: 'Touch-Friendly Swatches & Inputs' },
      { label: 'Integration', value: 'Attaches Config Cleanly to API Payload' },
    ],
    reviews: [
      {
        id: 'r8',
        author: 'Devika Menon',
        role: 'Brand Strategist, Hyderabad',
        rating: 5,
        date: '09 Nov 2026',
        comment: 'Seeing custom text and uploaded logos update live on mobile doubled our lead submissions in the first week.',
      },
    ],
  },
  {
    id: 'letterpress-business-card-suite',
    sku: 'DG-UI-204',
    name: 'High-Conversion Startup Landing & Motion Site',
    department: 'printing',
    departmentLabel: 'UI & Studios',
    subcategory: 'Marketing & Brand Sites',
    price: 11900,
    rating: 5.0,
    reviewCount: 35,
    image: clientBuildsImg,
    imagePresetKey: 'gifts',
    shortDescription: 'Editorial marketing site engineered for speed, crisp storytelling, SEO metadata, and purposeful motion choreography.',
    description:
      'Crafted for founders, agencies, and creators launching a flagship product. Combines bold typographic hierarchy, smooth Framer Motion transitions, technical SEO/OpenGraph cards, and lead-capture forms.',
    variants: {
      label: 'Site Package',
      options: ['Single Launch Page', '3-Page Studio Site', '5-Page Brand + SEO'],
    },
    customizable: true,
    printSurface: 'cards',
    placements: ['Hero Showcase', 'Social Share Card'],
    defaultCustomText: 'LAUNCH READY',
    customizationFee: 0,
    dispatchTime: 'Delivered in 4–5 days',
    inStock: true,
    stockCount: 14,
    specs: [
      { label: 'Animation', value: 'GPU-Accelerated Motion Spring Transitions' },
      { label: 'SEO & Social', value: 'Structured Metadata + OpenGraph Cards' },
      { label: 'Speed', value: 'Sub-1s Static Edge First Contentful Paint' },
      { label: 'Responsiveness', value: 'Tested Across Mobile, Tablet & Desktop' },
    ],
    reviews: [
      {
        id: 'r9',
        author: 'Arjun Malhotra',
        role: 'Partner, Malhotra Ventures',
        rating: 5,
        date: '16 Oct 2026',
        comment: 'Shipped in four days with zero visual bugs on mobile or desktop. Easily the cleanest web build we have commissioned.',
      },
    ],
  },

  // ================= TRACK 3: CLIENT BUILDS — STARTER KITS =================
  {
    id: 'executive-ready-gift-box',
    sku: 'DG-SK-301',
    name: 'Launch-Ready Business & Portfolio Website Kit',
    department: 'gifts',
    departmentLabel: 'Services',
    subcategory: 'Starter Kit',
    giftType: 'ready',
    price: 14999,
    originalPrice: 18999,
    rating: 5.0,
    reviewCount: 34,
    image: clientBuildsImg,
    imagePresetKey: 'gifts',
    shortDescription: 'Complete branded website deployed to your custom domain with responsive pages, contact hub, and live CMS controls.',
    description:
      'Go from zero to a polished production web presence in under a week. Includes brand color & typography tailoring, mobile-first layout, lead capture forms, SEO configuration, and 14 days of post-launch support.',
    variants: {
      label: 'Website Type',
      options: ['Personal Portfolio', 'Agency / Studio', 'Local Business', 'Startup Launch'],
    },
    customizable: false,
    dispatchTime: 'Live in 5 business days',
    inStock: true,
    stockCount: 10,
    tag: 'Starter Kit',
    badges: { bestSeller: true, recommended: true },
    specs: [
      { label: 'Included', value: 'Custom Branding, Responsive UI, Contact Flow' },
      { label: 'Admin Control', value: 'Edit Copy & Highlights Without Coding' },
      { label: 'Deployment', value: 'SSL, Custom Domain & Speed Optimization' },
      { label: 'Support', value: '14-Day Post-Launch Bug-Fix Warranty' },
    ],
    reviews: [
      {
        id: 'r10',
        author: 'Priya Subramanian',
        role: 'Founder, Chennai Design Lab',
        rating: 5,
        date: '11 Nov 2026',
        comment: 'Transparent fixed pricing and zero delays. Our new agency website went live in 5 days looking twice the budget.',
      },
    ],
  },
  {
    id: 'studio-writers-presentation-set',
    sku: 'DG-SK-302',
    name: 'Full-Stack Commerce & Admin Starter Package',
    department: 'gifts',
    departmentLabel: 'Services',
    subcategory: 'Starter Kit',
    giftType: 'ready',
    price: 26999,
    originalPrice: 32000,
    rating: 4.9,
    reviewCount: 26,
    image: heroWebAppsImg,
    imagePresetKey: 'hero',
    shortDescription: 'Turnkey Next.js storefront + owner dashboard with live order tracking, wishlist, UPI checkout, and Firebase sync.',
    description:
      'Everything a modern brand or local retail business needs to sell online independently without monthly SaaS lock-in. Includes catalog management, real-time order alerts, live status tracker, and full source-code ownership.',
    variants: {
      label: 'Store Edition',
      options: ['Single Store + Admin Hub', 'Multi-Department Suite'],
    },
    customizable: false,
    dispatchTime: 'Live in 7–10 business days',
    inStock: true,
    stockCount: 8,
    tag: 'Starter Kit',
    badges: { recommended: true },
    specs: [
      { label: 'Storefront', value: 'Catalog, Search, Wishlist, Cart & Tracker' },
      { label: 'Admin Portal', value: 'Live Order Queue, Pricing & Review Control' },
      { label: 'Payments', value: 'Direct 0%-Fee UPI + COD / Gateway Ready' },
      { label: 'Ownership', value: '100% Source Code & Deployment Handoff' },
    ],
    reviews: [
      {
        id: 'r11',
        author: 'Kabir Sen',
        role: 'Director, Artisan Goods Co.',
        rating: 5,
        date: '27 Oct 2026',
        comment: 'Replaced our expensive monthly platform with our own custom Next.js store. Fast, reliable, and completely ours.',
      },
    ],
  },
  {
    id: 'architect-desk-refresh-hamper',
    sku: 'DG-SK-303',
    name: 'Performance, Security & SEO Hardening Audit',
    department: 'gifts',
    departmentLabel: 'Services',
    subcategory: 'Starter Kit',
    giftType: 'ready',
    price: 7999,
    rating: 4.9,
    reviewCount: 22,
    image: backendDeskImg,
    imagePresetKey: 'desk',
    shortDescription: 'Comprehensive codebase audit fixing Core Web Vitals bottlenecks, XSS/CSRF gaps, mobile layout bugs, and SEO.',
    description:
      'Already have a live React or Next.js site that feels sluggish or drops mobile visitors? I audit your repository end-to-end, ship direct PR fixes for speed, accessibility, and API security, and hand over a clear engineering report.',
    variants: {
      label: 'Audit Depth',
      options: ['Core Web Vitals + SEO', 'Full Security + Code Refactor'],
    },
    customizable: false,
    dispatchTime: 'Completed in 3–4 days',
    inStock: true,
    stockCount: 15,
    tag: 'Starter Kit',
    specs: [
      { label: 'Performance', value: 'Bundle Trimming, Image & Font Optimization' },
      { label: 'Security', value: 'Auth, CSRF, Input Validation & Rules Audit' },
      { label: 'UI Polish', value: 'Mobile Overflow & Accessibility Fixes' },
      { label: 'Delivery', value: 'Actionable PRs + Before/After Report' },
    ],
    reviews: [
      {
        id: 'r12',
        author: 'Nikhil Joshi',
        role: 'Engineering Manager, Bengaluru',
        rating: 5,
        date: '03 Nov 2026',
        comment: 'Took our Lighthouse score from 61 to 97 and caught two subtle API security issues before our public launch.',
      },
    ],
  },

  // ================= TRACK 3: CLIENT BUILDS — CUSTOM SERVICES =================
  {
    id: 'personalized-keepsake-journal-gift',
    sku: 'DG-CB-401',
    name: 'Custom Full-Stack MVP Build (End-to-End)',
    department: 'gifts',
    departmentLabel: 'Services',
    subcategory: 'Custom Build',
    giftType: 'custom',
    price: 29999,
    originalPrice: 36000,
    rating: 5.0,
    reviewCount: 31,
    image: heroWebAppsImg,
    imagePresetKey: 'notebooks',
    shortDescription: 'From idea to live production product: UI design, Next.js frontend, API backend, database, auth, and live deployment.',
    description:
      'Built for startup founders and businesses launching a bespoke web product. Enter your project name and core goal below, shortlist this build in your Project Brief, and track every milestone live from Discovery to Production Launch.',
    variants: {
      label: 'Build Timeline',
      options: ['2-Week Rapid MVP', '4-Week Full Product', 'Dedicated Launch Partner'],
    },
    customizable: true,
    printSurface: 'notebook',
    placements: ['Product Name + Core Goal', 'MVP Scope Headline'],
    defaultCustomText: 'MY STARTUP MVP',
    customizationFee: 0,
    dispatchTime: 'Kickoff within 48 hrs',
    inStock: true,
    stockCount: 5,
    tag: 'Custom Build',
    badges: { bestSeller: true, recommended: true },
    specs: [
      { label: 'Architecture', value: 'Next.js, TypeScript, Cloud DB & Auth' },
      { label: 'Process', value: 'Weekly Staging Demos + Milestone Tracker' },
      { label: 'Testing', value: 'Unit Tests + Real Browser E2E Verification' },
      { label: 'Ownership', value: '100% IP & Clean Git Repository Transfer' },
    ],
    reviews: [
      {
        id: 'r13',
        author: 'Shreya Kapoor',
        role: 'Founder, SaaSFlow Mumbai',
        rating: 5,
        date: '14 Nov 2026',
        comment: 'Dhruv took our rough product notes and shipped a rock-solid MVP in three weeks that helped us close our first paying clients.',
      },
    ],
  },
  {
    id: 'custom-printed-tee-tote-gift-pack',
    sku: 'DG-CB-402',
    name: 'Frontend UI Revamp & Design System Overhaul',
    department: 'gifts',
    departmentLabel: 'Services',
    subcategory: 'Custom Build',
    giftType: 'custom',
    price: 17999,
    originalPrice: 21500,
    rating: 4.9,
    reviewCount: 23,
    image: uiStudioImg,
    imagePresetKey: 'apparel',
    shortDescription: 'Transform an outdated web app into a modern, responsive, high-conversion interface without rewriting your backend.',
    description:
      'Keep your working backend APIs untouched while upgrading your entire visual design system, responsive mobile UX, micro-interactions, and component structure into clean, maintainable React + Tailwind code.',
    variants: {
      label: 'Target Codebase',
      options: ['Next.js App Router', 'React / Vite SPA', 'Multi-Route Web App'],
    },
    customizable: true,
    printSurface: 'shirt',
    placements: ['Brand Direction + Palette', 'Key Screens Redesign'],
    defaultCustomText: 'BRAND REFRESH 2.0',
    customizationFee: 0,
    dispatchTime: 'Kickoff within 48 hrs',
    inStock: true,
    stockCount: 8,
    tag: 'Custom Build',
    specs: [
      { label: 'Deliverable', value: 'Full UI Overhaul + Reusable Component Kit' },
      { label: 'Compatibility', value: 'Zero Breaking Changes to Existing APIs' },
      { label: 'Devices', value: 'Pixel-Verified on Mobile, Tablet & Desktop' },
      { label: 'Handoff', value: 'Clean PRs + Documented Design Tokens' },
    ],
    reviews: [
      {
        id: 'r14',
        author: 'Rishi Agarwal',
        role: 'Product Lead, Jaipur',
        rating: 5,
        date: '08 Nov 2026',
        comment: 'Our legacy dashboard looked five years behind; after Dhruv’s overhaul it feels like a flagship product without breaking a single endpoint.',
      },
    ],
  },
  {
    id: 'monogrammed-mug-card-gift-duo',
    sku: 'DG-CB-403',
    name: 'Dedicated Freelance Engineering Retainer',
    department: 'gifts',
    departmentLabel: 'Services',
    subcategory: 'Custom Build',
    giftType: 'custom',
    price: 19999,
    rating: 5.0,
    reviewCount: 18,
    image: mobileCommerceImg,
    imagePresetKey: 'mug',
    shortDescription: 'Ongoing monthly full-stack engineering support for shipping new features, fixing bugs, and scaling your web platform.',
    description:
      'Skip lengthy hiring cycles and get direct senior-level execution every month. Covers feature sprints, UI polish, database optimization, third-party API integrations, and priority bug fixes.',
    variants: {
      label: 'Monthly Commitment',
      options: ['20 hrs / Month Support', '40 hrs / Month Feature Dev'],
    },
    customizable: true,
    printSurface: 'mug',
    placements: ['Team / Product Name', 'Priority Roadmap Track'],
    defaultCustomText: 'MONTHLY SPRINT',
    customizationFee: 0,
    dispatchTime: 'Immediate onboarding',
    inStock: true,
    stockCount: 4,
    tag: 'Custom Build',
    specs: [
      { label: 'Scope', value: 'Frontend, Backend, Databases & Deployment' },
      { label: 'Turnaround', value: '24–48 hr Priority PR & Issue Resolution' },
      { label: 'Transparency', value: 'Weekly Progress Summary & Live Staging' },
      { label: 'Flexibility', value: 'Pause or Adjust Scope Anytime' },
    ],
    reviews: [
      {
        id: 'r15',
        author: 'Tanvi Joshi',
        role: 'Co-Founder, Ahmedabad',
        rating: 5,
        date: '18 Nov 2026',
        comment: 'Having Dhruv on monthly retainer feels like having a founding engineer on call—fast, dependable, and zero hand-holding needed.',
        status: 'approved',
      },
    ],
    badges: { recommended: true, newArrival: true },
    bulkSlabs: [
      { minQty: 3, discountPercent: 10, label: 'Quarterly Partner' },
      { minQty: 6, discountPercent: 18, label: '6-Month Retainer' },
    ],
    storeAttributes: { occasion: 'Startups & Agencies' },
  },
];

export const SAMPLE_DEMO_ORDER: OrderRecord = {
  orderId: 'DG-2026-8419',
  storeKey: 'gifts',
  placedAt: '24 Nov 2026, 11:15 AM',
  estimatedDelivery: '05 Dec 2026',
  statusStep: 3,
  statusLabel: 'QA & Review — Testing, Performance & Client Staging Sign-off',
  paymentMethod: 'upi-card',
  giftWrap: true,
  giftNote: 'Priority staging demo link requested before final domain cutover.',
  gstBreakdown: { taxableValue: 25423, gstAmount: 4576, gstRate: 18 },
  subtotal: 29999,
  discount: 0,
  shipping: 0,
  total: 29999,
  customer: {
    fullName: 'Aarav Shrivastava',
    phone: '+91 98264 51190',
    address: 'Founder · TechNova Labs, Indiranagar',
    city: 'Bengaluru',
    pinCode: '560038',
  },
  items: [
    {
      productId: 'personalized-keepsake-journal-gift',
      name: 'Custom Full-Stack MVP Build (End-to-End)',
      variant: '2-Week Rapid MVP',
      quantity: 1,
      unitPrice: 29999,
      customSummary: 'Project: "TECHNOVA PORTAL" · Editorial Display · Royal Indigo · Product Name + Core Goal',
    },
  ],
};

export const SAMPLE_TRACKER_ORDERS: OrderRecord[] = [
  {
    orderId: 'DG-WA-2026',
    storeKey: 'stationery',
    placedAt: '25 Nov 2026, 09:40 AM',
    estimatedDelivery: '04 Dec 2026',
    statusStep: 4,
    statusLabel: 'Deployed Live — Production Handover & Source Repo Delivered',
    paymentMethod: 'upi-card',
    giftWrap: false,
    gstBreakdown: { taxableValue: 21186, gstAmount: 3813, gstRate: 18 },
    subtotal: 24999,
    discount: 0,
    shipping: 0,
    total: 24999,
    customer: {
      fullName: 'Aarav Shrivastava',
      phone: '+91 98264 51190',
      address: 'Founder · TechNova Labs, Indiranagar',
      city: 'Bengaluru',
      pinCode: '560038',
    },
    items: [
      {
        productId: 'archival-linen-notebook-set',
        name: 'Multi-Store Commerce & Live Order Engine',
        variant: 'Full Production',
        quantity: 1,
        unitPrice: 24999,
      },
    ],
  },
  {
    orderId: 'DG-UI-2026',
    storeKey: 'printing',
    placedAt: '26 Nov 2026, 02:15 PM',
    estimatedDelivery: '06 Dec 2026',
    statusStep: 2,
    statusLabel: 'In Development — Active Engineering Sprint by Dhruv Gupta',
    paymentMethod: 'upi-card',
    giftWrap: false,
    gstBreakdown: { taxableValue: 14322, gstAmount: 2578, gstRate: 18 },
    subtotal: 16900,
    discount: 0,
    shipping: 0,
    total: 16900,
    customer: {
      fullName: 'Aarav Shrivastava',
      phone: '+91 98264 51190',
      address: 'Founder · TechNova Labs, Indiranagar',
      city: 'Bengaluru',
      pinCode: '560038',
    },
    items: [
      {
        productId: 'custom-heavyweight-cotton-tee',
        name: 'Neo-Brutalist Editorial Design System',
        variant: 'React + Tailwind Kit',
        quantity: 1,
        unitPrice: 16900,
        customSummary: 'Project: "NORTHLINE UI" · Clean Grotesk · Royal Indigo · Hero Lockup',
      },
    ],
  },
  SAMPLE_DEMO_ORDER,
];

export function serializeProducts(products: Product[]): SerializedProduct[] {
  return products.map(({ image, imagePresetKey, ...rest }) => {
    const customImageDataUrl = typeof image === 'string' ? image : undefined;
    return {
      ...rest,
      imagePresetKey: imagePresetKey ?? 'notebooks',
      customImageDataUrl,
    };
  });
}

export function deserializeProducts(serialized: SerializedProduct[]): Product[] {
  return serialized.map(({ customImageDataUrl, imagePresetKey, ...rest }) => {
    const preset = IMAGE_PRESETS[imagePresetKey] ?? IMAGE_PRESETS.notebooks;
    return {
      ...rest,
      imagePresetKey: imagePresetKey ?? 'notebooks',
      image: customImageDataUrl || preset.src,
    };
  });
}

export function isProductAvailable(product: Product): boolean {
  return product.inStock && product.stockCount > 0;
}

export function formatINR(amount: number): string {
  return `₹${new Intl.NumberFormat('en-IN').format(Math.round(amount))}`;
}

export function getDiscountPercent(price: number, originalPrice?: number): number | null {
  if (!originalPrice || originalPrice <= price) return null;
  const pct = Math.round(((originalPrice - price) / originalPrice) * 100);
  return pct >= 5 ? pct : null;
}

export function getRecommendedProducts(
  products: Product[],
  wishlistIds: string[],
  orders: OrderRecord[],
  limit = 6
): { products: Product[]; reason: string } {
  const available = products.filter(isProductAvailable);
  if (available.length === 0) return { products: [], reason: 'Featured Portfolio Builds' };

  const deptWeights = new Map<Department, number>();
  const subcatWeights = new Map<string, number>();
  const orderedIds = new Set<string>();

  for (const id of wishlistIds) {
    const prod = products.find((p) => p.id === id);
    if (prod) {
      deptWeights.set(prod.department, (deptWeights.get(prod.department) ?? 0) + 3);
      subcatWeights.set(prod.subcategory, (subcatWeights.get(prod.subcategory) ?? 0) + 4);
    }
  }

  for (const ord of orders) {
    for (const item of ord.items) {
      if (item.productId) orderedIds.add(item.productId);
      const prod = products.find(
        (p) => p.id === item.productId || p.name === item.name
      );
      if (prod) {
        deptWeights.set(prod.department, (deptWeights.get(prod.department) ?? 0) + 2);
        subcatWeights.set(prod.subcategory, (subcatWeights.get(prod.subcategory) ?? 0) + 3);
      }
    }
  }

  const hasSignals = wishlistIds.length > 0 || orders.length > 0;

  const scored = available.map((prod) => {
    let score = prod.rating * 2 + Math.min(2, prod.reviewCount / 25);
    if (prod.department === 'stationery') score += 1.5;
    if (hasSignals) {
      score += deptWeights.get(prod.department) ?? 0;
      score += subcatWeights.get(prod.subcategory) ?? 0;
      if (wishlistIds.includes(prod.id)) score -= 1.2;
      if (orderedIds.has(prod.id)) score -= 1.8;
    }
    return { prod, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const reason =
    wishlistIds.length > 0 && orders.length > 0
      ? 'Based on your saved shortlist & project requests'
      : wishlistIds.length > 0
        ? 'Matched to your saved portfolio shortlist'
        : orders.length > 0
          ? 'Recommended alongside your active project briefs'
          : 'Featured full-stack builds & client services';

  return {
    products: scored.slice(0, limit).map((s) => s.prod),
    reason,
  };
}

export function getProductBulkSlabs(product: Product): BulkSlab[] {
  if (product.bulkSlabs && product.bulkSlabs.length > 0) {
    return [...product.bulkSlabs].sort((a, b) => a.minQty - b.minQty);
  }
  if (product.department === 'stationery') {
    return [
      { minQty: 2, discountPercent: 10, label: '2-Module Build Bundle' },
      { minQty: 4, discountPercent: 16, label: 'Full Product Roadmap' },
      { minQty: 6, discountPercent: 20, label: 'Long-Term Partner' },
    ];
  }
  if (product.department === 'printing') {
    return [
      { minQty: 2, discountPercent: 10, label: 'Multi-Page UI Bundle' },
      { minQty: 4, discountPercent: 16, label: 'Full Design System' },
      { minQty: 6, discountPercent: 20, label: 'Agency White-Label' },
    ];
  }
  return [
    { minQty: 2, discountPercent: 10, label: '2-Sprint Engagement' },
    { minQty: 4, discountPercent: 16, label: 'Quarterly Partner' },
    { minQty: 6, discountPercent: 20, label: 'Dedicated Scale Team' },
  ];
}

export function getProductBadges(product: Product): ProductBadges {
  if (product.badges) return product.badges;
  return {
    bestSeller: product.reviewCount >= 34 || product.tag?.toLowerCase().includes('featured'),
    recommended: product.rating >= 4.9,
    newArrival: product.reviewCount <= 22 || product.tag?.toLowerCase().includes('new'),
  };
}

export function getApprovedReviews(product: Product): ProductReview[] {
  return product.reviews.filter((r) => r.status !== 'hidden');
}

export function calculateBulkPricing(
  baseUnitPrice: number,
  quantity: number,
  slabs: BulkSlab[]
): {
  effectiveUnitPrice: number;
  discountPercent: number;
  totalPrice: number;
  totalSavings: number;
  activeSlab: BulkSlab | null;
  nextSlab: BulkSlab | null;
  nextSlabHint: string | null;
} {
  const safeQty = Math.max(1, Math.floor(quantity));
  const sorted = [...slabs].sort((a, b) => a.minQty - b.minQty);
  let activeSlab: BulkSlab | null = null;
  for (const slab of sorted) {
    if (safeQty >= slab.minQty) activeSlab = slab;
  }
  const nextSlab = sorted.find((s) => s.minQty > safeQty) ?? null;

  const discountPercent = activeSlab?.discountPercent ?? 0;
  const effectiveUnitPrice = Math.round(baseUnitPrice * (1 - discountPercent / 100));
  const totalPrice = effectiveUnitPrice * safeQty;
  const totalSavings = Math.max(0, baseUnitPrice * safeQty - totalPrice);

  let nextSlabHint: string | null = null;
  if (nextSlab) {
    const nextUnit = Math.round(baseUnitPrice * (1 - nextSlab.discountPercent / 100));
    const unitsNeeded = nextSlab.minQty - safeQty;
    const totalSavedAtNext = (baseUnitPrice - nextUnit) * nextSlab.minQty;
    nextSlabHint = `Add ${unitsNeeded} more sprint/module to reach ${nextSlab.minQty} (${nextSlab.discountPercent}% off → ${formatINR(nextUnit)} each, saving ${formatINR(totalSavedAtNext)} total)`;
  }

  return {
    effectiveUnitPrice,
    discountPercent,
    totalPrice,
    totalSavings,
    activeSlab,
    nextSlab,
    nextSlabHint,
  };
}

export function getEstimatedDeliveryDate(daysToAdd = 7): string {
  const d = new Date();
  d.setDate(d.getDate() + daysToAdd);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}
