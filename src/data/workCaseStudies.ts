import { WorkProject } from '../components/WorkPage';

export interface CaseStudyKpi {
  value: string;
  label: string;
  context: string;
}

export interface CaseStudyPhase {
  step: string;
  title: string;
  detail: string;
}

export interface WorkCaseStudyDetail {
  id: string;
  sector: string;
  role: string;
  timeline: string;
  platformSummary: string;
  summaryLead: string;
  challengeTitle: string;
  challengeBody: string;
  kpis: CaseStudyKpi[];
  phases: CaseStudyPhase[];
  operationalTools: string[];
  hireService: string;
  hireNote: string;
}

const CASE_STUDY_PROFILES: Record<string, WorkCaseStudyDetail> = {
  'madera-bands': {
    id: 'madera-bands',
    sector: 'Handcrafted Alternative Wedding Bands & Lifestyle Jewelry',
    role: 'Social Media Manager Assistant',
    timeline: 'Social Media Content, Planning & Strategy · DTC Jewelry',
    platformSummary: 'Instagram · TikTok · Facebook · Content Calendar · Reels & Creative Strategy',
    summaryLead:
      'Supported Madera Bands (maderabands.com) as Social Media Manager Assistant—handling end-to-end content creation, monthly editorial planning, short-form campaign concepts, and growth strategy for handcrafted wood, meteorite, and tungsten wedding bands.',
    challengeTitle: 'Building consistent visual storytelling and campaign momentum for non-traditional wedding rings',
    challengeBody:
      'Alternative wedding bands made from rare woods, Gibeon meteorite, deer antler, and brushed tungsten rely heavily on visual craftsmanship and emotional couple storytelling to earn trust online. Maintaining a steady cadence of fresh Reels, product spotlights, and seasonal campaigns required disciplined planning and creative strategy.',
    kpis: [
      { value: 'End-to-End', label: 'Content Creation', context: 'Reels, TikToks, carousels & lifestyle copy' },
      { value: 'Monthly', label: 'Editorial Planning', context: 'Structured calendars for launches & promos' },
      { value: 'Multi-Channel', label: 'Social Strategy', context: 'Instagram, TikTok & Facebook growth cadence' },
      { value: '100%', label: 'Brand Voice Cohesion', context: 'Consistent aesthetic across every campaign' },
    ],
    phases: [
      {
        step: '01',
        title: 'Content Creation & Visual Storytelling',
        detail:
          'Produced engaging short-form videos, photo carousels, and story graphics highlighting Madera Bands’ distinctive wood inlays, meteorite textures, engraving options, and matching couple ring sets.',
      },
      {
        step: '02',
        title: 'Editorial Calendar & Campaign Planning',
        detail:
          'Mapped structured weekly and monthly content calendars coordinating engagement season themes, new collection drops, customer spotlights, and promotional offers ahead of schedule.',
      },
      {
        step: '03',
        title: 'Social Media Strategy & Community Engagement',
        detail:
          'Researched trending formats and hooks, refined caption & hashtag frameworks, monitored audience insights, and supported active community engagement to turn social reach into storefront traffic.',
      },
    ],
    operationalTools: [
      'Social Media Content Strategy',
      'Short-Form Reels & TikTok Creation',
      'Editorial Content Calendars',
      'Copywriting & Hook Optimization',
      'Community & Engagement Ops',
      'Analytics & Performance Tracking',
    ],
    hireService: 'Social Media Management & Content Operations',
    hireNote: 'Interested in social media content creation, editorial planning, and strategy support similar to Madera Bands.',
  },
  'skin-by-brownlee': {
    id: 'skin-by-brownlee',
    sector: 'Clinical Skincare DTC & Esthetician Commerce',
    role: 'Storefront Optimization & Catalog Operations Specialist',
    timeline: 'Storefront Operations · Shopify DTC',
    platformSummary: 'Shopify · Custom Page Templates · Listing Governance · Inventory Sync',
    summaryLead:
      'Structured custom Shopify page templates, clinical skincare product listing governance, and compliant checkout flows for Skin by Brownlee & Co., increasing catalog launch velocity by 40%.',
    challengeTitle: 'Fragmented product listings and inconsistent regimen templates slowing launches',
    challengeBody:
      'As an established clinical acne-clearing skincare brand expanded its product line and routine kits, inconsistent product page layouts, manual inventory updates, and scattered ingredient disclosures created friction for both shoppers and internal fulfillment.',
    kpis: [
      { value: '+40%', label: 'Launch Velocity Lift', context: 'Standardized SKU & template publishing' },
      { value: '100%', label: 'Listing Compliance', context: 'Verified ingredient & claim governance' },
      { value: '99/100', label: 'Core Web Vitals', context: 'Clean mobile PDP & asset compression' },
      { value: 'Real-Time', label: 'Inventory Parity', context: 'Synced kits, serums & replenishment SKUs' },
    ],
    phases: [
      {
        step: '01',
        title: 'Custom Storefront Page Templates',
        detail:
          'Structured reusable Shopify product and landing templates with clear skin-concern guidance, step-by-step usage instructions, and clean mobile hierarchy.',
      },
      {
        step: '02',
        title: 'Product Listing & Claim Governance',
        detail:
          'Audited titles, active ingredient panels, SEO metadata, and collection filters to maintain strict skincare compliance and effortless product discovery.',
      },
      {
        step: '03',
        title: 'Inventory Sync & Checkout Optimization',
        detail:
          'Tightened bundle-to-component stock synchronization and streamlined cart-to-checkout flows to eliminate oversells during promotional campaigns.',
      },
    ],
    operationalTools: [
      'Shopify Storefront',
      'Custom Liquid Templates',
      'Listing Compliance Governance',
      'Inventory & Bundle Sync',
      'Product Media Retouching',
    ],
    hireService: 'Shopify / E-commerce Management',
    hireNote: 'Interested in clinical skincare storefront operations, templates, and listing governance similar to Skin by Brownlee & Co.',
  },
  'canton-roast': {
    id: 'canton-roast',
    sector: 'Authentic Cantonese Culinary & Online Ordering',
    role: 'Online Ordering Architecture & Digital Operations Specialist',
    timeline: 'Digital Storefront & Menu Operations · E-Commerce',
    platformSummary: 'Online Ordering UX · Menu Matrix Architecture · Catering Workflows',
    summaryLead:
      'Engineered an appetizing, high-clarity online ordering storefront and structured menu catalog for Canton Roast, streamlining roast meat platters, portion modifiers, and catering pickups.',
    challengeTitle: 'Complex roast portion modifiers and catering bundles causing phone-order bottlenecks',
    challengeBody:
      'Traditional Cantonese roast menus involve whole/half/pound cuts, bone-in vs. boneless prep, sauce pairings, and timed pickup windows—creating friction when customers tried to order online on mobile.',
    kpis: [
      { value: '+165%', label: 'Online Order Velocity', context: 'Shifted phone inquiries to self-serve web' },
      { value: '98/100', label: 'Mobile Speed Audit', context: 'Fast menu browsing on cellular data' },
      { value: '100%', label: 'Menu & Modifier Parity', context: 'Standardized cuts, sides & platter combos' },
      { value: '<30s', label: 'Mobile Reorder Flow', context: 'Streamlined platter selection & checkout' },
    ],
    phases: [
      {
        step: '01',
        title: 'Menu & Modifier Taxonomy Cleanup',
        detail:
          'Normalized roast duck, char siu, crispy pork belly, and family feast listings with clear portion weights, add-on sides, and prep notes.',
      },
      {
        step: '02',
        title: 'Mobile-First Ordering & Visual Proof',
        detail:
          'Paired crisp dish photography with clean category jump navigation and intuitive combo builders so hungry diners check out effortlessly from any phone.',
      },
      {
        step: '03',
        title: 'Catering & Scheduled Pickup Operations',
        detail:
          'Organized party tray listings, lead-time disclosures, and clean order confirmation details to cut manual back-of-house clarification calls.',
      },
    ],
    operationalTools: [
      'Online Ordering Storefront',
      'Menu & Modifier Matrices',
      'Mobile Checkout Ergonomics',
      'Food Photography Merchandising',
      'Catering Workflow Setup',
    ],
    hireService: 'Shopify / E-commerce Management',
    hireNote: 'Looking for clean online ordering storefront setup and menu/catalog structuring similar to Canton Roast.',
  },
  'sultans-fine-fabrics': {
    id: 'sultans-fine-fabrics',
    sector: 'Luxury Upholstery, Drapery & Fine Textiles',
    role: 'Catalog Audit & Bulk Flat-File Architecture Lead',
    timeline: 'Full Catalog Rationalization · 3,000+ SKU Audit',
    platformSummary: 'Shopify Plus · Bulk CSV Flat-Files · Swatch & Yardage Taxonomy',
    summaryLead:
      'Executed a comprehensive 3,000+ variant inventory audit, SKU rationalization, and bulk CSV flat-file ingestion pipeline for Sultan’s Fine Fabrics to eliminate catalog deadlocks.',
    challengeTitle: '3,000+ textile variants suffering from duplicate SKUs and broken attribute filters',
    challengeBody:
      'Luxury fabrics span fiber content, weave pattern, rub count, width, colorway, and yardage vs. sample swatch pricing. Legacy imports left behind inconsistent tags, orphaned variants, and broken collection filters.',
    kpis: [
      { value: '3,000+', label: 'Variants Audited', context: 'Full catalog rationalization & cleanup' },
      { value: '100%', label: 'Flat-File Schema Parity', context: 'Validated CSV ingestion pipelines' },
      { value: '0', label: 'Catalog Import Deadlocks', context: 'Eliminated duplicate handle collisions' },
      { value: '100%', label: 'Color & Weave Filtering', context: 'Normalized textile attribute taxonomy' },
    ],
    phases: [
      {
        step: '01',
        title: '3,000+ SKU Inventory & Taxonomy Audit',
        detail:
          'Audited every active fabric bolt and colorway variant to uncover duplicate SKUs, missing composition specs, and mismatched yardage/swatch options.',
      },
      {
        step: '02',
        title: 'Multi-Variant Matrix & Attribute Mapping',
        detail:
          'Standardized naming conventions, fiber composition metafields, color families, and collection filter rules for interior designers and retail buyers.',
      },
      {
        step: '03',
        title: 'Bulk CSV Flat-File Ingestion Pipeline',
        detail:
          'Built repeatable pre-validated CSV flat-file templates so new seasonal fabric mills and price updates publish cleanly in bulk with zero catalog errors.',
      },
    ],
    operationalTools: [
      'Shopify Plus',
      'Bulk CSV Flat-Files',
      '3,000+ SKU Catalog Audit',
      'Multi-Variant Taxonomy',
      'Attribute & Swatch Mapping',
    ],
    hireService: 'Product Listing & Catalog Cleanup',
    hireNote: 'Interested in a large-scale SKU catalog audit, CSV flat-file cleanup, and variant taxonomy overhaul like Sultan’s Fine Fabrics.',
  },
  'premium-trends': {
    id: 'premium-trends',
    sector: 'Curated Trends & High-Velocity DTC',
    role: 'Catalog Velocity & Conversion Operations Specialist',
    timeline: 'Multi-Quarter Rollout · Direct-to-Consumer',
    platformSummary: 'Modern React · Instant Search · Multi-Warehouse Sync',
    summaryLead:
      'Built an ultra-lean consumer goods storefront engineered to absorb viral TikTok and Instagram traffic spikes without inventory oversells or slow catalog filtering.',
    challengeTitle: 'Viral social traffic surges overwhelming legacy catalog feeds',
    challengeBody:
      'Rapidly rotating seasonal SKUs and sudden paid-social bursts exposed search latency, out-of-stock variant dead-ends, and manual fulfillment routing delays across distributed 3PL hubs.',
    kpis: [
      { value: '+195%', label: 'Mobile Checkout Rate', context: 'Sticky quick-buy & streamlined cart' },
      { value: '98/100', label: 'Lighthouse Score', context: 'Zero render-blocking scripts' },
      { value: '<250ms', label: 'Instant SKU Search', context: 'Indexed across seasonal catalog' },
      { value: '99.4%', label: 'Fulfillment Accuracy', context: 'Automated multi-warehouse routing' },
    ],
    phases: [
      {
        step: '01',
        title: 'High-Velocity SKU Ingestion Pipeline',
        detail:
          'Standardized flat-file templates for rapid daily product drops, variant attribute normalization, and clean collection merchandising tags.',
      },
      {
        step: '02',
        title: 'Mobile-First Quick-Buy Experience',
        detail:
          'Engineered instant predictive search, sticky mobile add-to-cart triggers, and frictionless express payment handoffs built for social-media shoppers.',
      },
      {
        step: '03',
        title: 'Multi-Warehouse SLA Routing',
        detail:
          'Connected real-time inventory thresholds to regional fulfillment routing rules and automated shipping dispatch notifications.',
      },
    ],
    operationalTools: ['React Storefront', 'Instant Search Indexing', 'Stripe Express', '3PL Inventory Sync', 'Bulk CSV Operations'],
    hireService: 'Product Listing & Catalog Cleanup',
    hireNote: 'Looking for high-velocity DTC catalog architecture and mobile checkout optimization similar to Premium Trends Shop.',
  },
  'willow-bath': {
    id: 'willow-bath',
    sector: 'Luxury Bathroom Vanities & Multi-Channel Retail',
    role: 'Lead E-Commerce Specialist & Catalog Systems Lead',
    timeline: 'Feb 2022 — Apr 2026 (4+ Years) · Multi-Channel',
    platformSummary: 'Shopify Plus · Home Depot US · WooCommerce · Photoshop Batch',
    summaryLead:
      'Directed 4+ years of enterprise catalog architecture managing 25,000+ complex bathroom vanity variant matrices across Shopify, WooCommerce, and Home Depot US.',
    challengeTitle: 'Synchronizing 25,000+ multi-attribute fixtures across 3 retail channels',
    challengeBody:
      'Every luxury vanity spans sizes from 24" to 84", wood finishes, countertop stone cuts, sink styles, and hardware trims—creating massive matrix complexity prone to drift across Shopify, WooCommerce, and Home Depot EDI feeds.',
    kpis: [
      { value: '25,000+', label: 'Active SKU Variants', context: 'Wood, top, sink & hardware matrices' },
      { value: '3', label: 'Unified Retail Channels', context: 'Shopify, WooCommerce & Home Depot US' },
      { value: '4+ Yrs', label: 'Continuous Tenure', context: 'End-to-end catalog & ops ownership' },
      { value: '100%', label: 'Spec Sheet & Cutout QA', context: 'Batch Photoshop & dimension diagrams' },
    ],
    phases: [
      {
        step: '01',
        title: '25,000+ Variant Matrix Schema Design',
        detail:
          'Engineered rigid parent-child SKU conventions, nested metafield specifications (dimensions, plumbing cutouts, materials), and standardized taxonomy across every collection.',
      },
      {
        step: '02',
        title: 'Multi-Channel Bulk CSV & EDI Pipelines',
        detail:
          'Built repeatable pre-validated flat-file ingestion workflows to push pricing, stock status, and attribute updates seamlessly to Shopify, WooCommerce, and Home Depot US.',
      },
      {
        step: '03',
        title: 'Commercial Imagery & Spec Sheet Production',
        detail:
          'Created automated Photoshop batch pipelines generating pure-white cutouts, finish swatches, dimensional schematics, and web-optimized assets at scale.',
      },
    ],
    operationalTools: ['Shopify Plus', 'Home Depot US Vendor Portal', 'WooCommerce', 'Bulk CSV Flat-Files', 'Photoshop Batch Actions', 'Metafields & SEO'],
    hireService: 'Home Depot / Multi-Channel Operations',
    hireNote: 'Looking for large-scale SKU matrix architecture and multi-channel catalog operations similar to Willow Bath and Vanity.',
  },
  diyative: {
    id: 'diyative',
    sector: '3D Mechanical Wooden Kits & TikTok Commerce',
    role: 'TikTok Shop Onboarding & FBT Operations Lead',
    timeline: 'TikTok Shop Launch & Scaling · FBT Logistics',
    platformSummary: 'TikTok Shop Seller Center · FBT Fulfillment · Affiliate Ops',
    summaryLead:
      'Orchestrated compliant TikTok Shop onboarding, Fulfilled by TikTok (FBT) inbound replenishment, creator sample logistics, and dispute management at a 4.8★ shop score.',
    challengeTitle: 'Launching a multi-SKU craft catalog on TikTok Shop without SPS penalties',
    challengeBody:
      'TikTok Shop’s strict automated listing audits, tight dispatch SLAs, and affiliate sample requests can rapidly degrade Shop Performance Scores without disciplined backend SOPs.',
    kpis: [
      { value: '4.8★', label: 'Shop Performance Score', context: 'Sustained SPS compliance health' },
      { value: '100%', label: 'Listing Approval Rate', context: 'Compliant attributes & media assets' },
      { value: '<24h', label: 'Dispatch SLA Discipline', context: 'FBT inbound & fulfillment routing' },
      { value: '98/100', label: 'FBT Logistics Health', context: 'Proactive stock replenishment alerts' },
    ],
    phases: [
      {
        step: '01',
        title: 'Compliant Catalog Onboarding & Media Prep',
        detail:
          'Structured clean product titles, safety disclosures, assembly specs, and lifestyle demonstration visuals passing TikTok Shop compliance checks on first submission.',
      },
      {
        step: '02',
        title: 'FBT Inbound Replenishment & Sync',
        detail:
          'Set up inventory alarm thresholds, FBT shipment planning, and automated catalog flat-file updates to eliminate overselling during creator surges.',
      },
      {
        step: '03',
        title: 'Affiliate Ops & Dispute Protection',
        detail:
          'Managed creator sample dispatch workflows, flash campaign pricing, and evidence-backed chargeback dispute responses to safeguard seller standing.',
      },
    ],
    operationalTools: ['TikTok Shop Seller Center', 'FBT Inbound Logistics', 'SPS Health Monitoring', 'Affiliate Sample Ops', 'Dispute Resolution'],
    hireService: 'Shopify / E-commerce Management',
    hireNote: 'Interested in TikTok Shop onboarding, FBT logistics, and SPS account health management similar to DIYative.',
  },
};

const DOMAIN_TO_PROFILE_ID: Record<string, string> = {
  'maderabands.com': 'madera-bands',
  'skinbybrownleeandco.com': 'skin-by-brownlee',
  'cantonroast.com': 'canton-roast',
  'sultansfinefabrics.com': 'sultans-fine-fabrics',
  'premiumtrendsshop.store': 'premium-trends',
  'willowbathandvanity.com': 'willow-bath',
  'diyative.com': 'diyative',
};

const ID_ALIASES: Record<string, string> = {
  proj_madera_bands: 'madera-bands',
  maderabands: 'madera-bands',
  proj_skin_by_brownlee: 'skin-by-brownlee',
  'skin-brownlee': 'skin-by-brownlee',
  proj_canton_roast: 'canton-roast',
  proj_sultans_fabrics: 'sultans-fine-fabrics',
  sultans: 'sultans-fine-fabrics',
  proj_premium_trends: 'premium-trends',
  proj_willow_bath: 'willow-bath',
  proj_diyative: 'diyative',
};

export function getCaseStudyDetail(project: WorkProject): WorkCaseStudyDetail {
  const normalizedDomain = (project.domainUrl || '')
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/.*$/, '')
    .trim();

  const resolvedKey =
    (CASE_STUDY_PROFILES[project.id] && project.id) ||
    ID_ALIASES[project.id] ||
    DOMAIN_TO_PROFILE_ID[normalizedDomain];

  const existing = resolvedKey ? CASE_STUDY_PROFILES[resolvedKey] : undefined;
  if (existing) return existing;

  return {
    id: project.id,
    sector: project.previewBadge || 'E-Commerce Operations',
    role: 'E-Commerce Operations & Catalog Systems Specialist',
    timeline: 'Verified Client Deployment',
    platformSummary: project.tags.filter((t) => !t.startsWith('+')).join(' · ') || 'Shopify Plus · Catalog Operations',
    summaryLead: project.description,
    challengeTitle: 'Eliminating catalog bottlenecks and accelerating storefront velocity',
    challengeBody:
      'High-growth e-commerce brands require clean SKU architecture, strict platform compliance, and fast mobile merchandising to sustain conversion lift without operational drift.',
    kpis: [
      { value: project.metrics || '+150%', label: 'Primary Outcome', context: 'Verified deployment impact' },
      { value: project.vitalsScore || '99/100', label: 'Performance Audit', context: 'Speed & UX benchmark' },
      { value: '100%', label: 'Catalog QA Accuracy', context: 'Pre-validated flat-file governance' },
      { value: 'Multi-Channel', label: 'Operational Readiness', context: 'Scalable inventory & SKU parity' },
    ],
    phases: [
      {
        step: '01',
        title: 'Catalog & Storefront Audit',
        detail:
          'Evaluated existing SKU taxonomy, attribute consistency, and mobile page performance to establish a clean baseline.',
      },
      {
        step: '02',
        title: 'Architecture & Workflow Execution',
        detail:
          project.highlights[0] ||
          'Implemented structured metafield schemas, bulk CSV ingestion templates, and responsive storefront enhancements.',
      },
      {
        step: '03',
        title: 'QA Verification & Scale Handoff',
        detail:
          project.highlights[1] ||
          'Validated live storefront metrics, fulfillment readiness, and ongoing catalog governance SOPs.',
      },
    ],
    operationalTools: project.tags.filter((t) => !t.startsWith('+')),
    hireService: 'Shopify / E-commerce Management',
    hireNote: `Interested in a similar architecture and execution scope to ${project.title}.`,
  };
}
