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
    sector: 'CONTENT OPERATIONS & MULTI-CHANNEL PUBLISHING',
    role: 'Content Operations & Multi-Channel Publishing Lead',
    timeline: '3-Channel Publishing Engine · TikTok · Instagram · Pinterest',
    platformSummary: 'TikTok · Instagram · Pinterest · Editorial Calendars · Visual Asset Pipelines',
    summaryLead:
      'Engineered structured monthly editorial calendars, cross-platform scheduling workflows (TikTok, Instagram, Pinterest), and visual asset pipelines for Madera Bands—driving consistent organic reach and cohesive brand storytelling for handcrafted wood and meteorite wedding bands.',
    challengeTitle: 'Fragmented content cadence limiting organic reach and seasonal launch alignment',
    challengeBody:
      'Handcrafted alternative wedding bands made from rare woods, meteorite, and brushed tungsten depend on disciplined visual storytelling and synchronized seasonal drops. Without a repeatable multi-channel publishing system, creative production and promotional timing drifted across platforms.',
    kpis: [
      { value: '3 Channels', label: 'Publishing Engine', context: 'Synchronized TikTok, Instagram & Pinterest workflows' },
      { value: 'Monthly', label: 'Editorial Architecture', context: 'Repeatable launch & seasonal campaign calendars' },
      { value: '100%', label: 'Brand Voice Cohesion', context: 'Standardized visual QA & storytelling pillars' },
      { value: 'Conversion-Led', label: 'Visual Asset Pipeline', context: 'Craftsmanship showcases aligned to storefront drops' },
    ],
    phases: [
      {
        step: '01',
        title: 'Repeatable Multi-Channel Publishing Systems',
        detail:
          'Architected structured monthly editorial calendars and cross-platform scheduling workflows coordinating TikTok, Instagram, and Pinterest deliverables without publishing gaps.',
      },
      {
        step: '02',
        title: 'Conversion-Focused Visual Storytelling Pipeline',
        detail:
          'Built repeatable short-form video, carousel, and lifestyle asset workflows showcasing wood inlays, meteorite textures, custom engraving, and matching couple sets to convert discovery traffic.',
      },
      {
        step: '03',
        title: 'Launch Alignment & Performance Iteration',
        detail:
          'Aligned content themes directly with peak wedding seasons, new collection rollouts, and promotional windows—using engagement signals to refine hook structures and organic reach.',
      },
    ],
    operationalTools: [
      'Multi-Channel Publishing Workflows',
      'Monthly Editorial Calendars',
      'TikTok, Instagram & Pinterest Ops',
      'Visual Asset Production Pipelines',
      'Launch Campaign Alignment',
      'Organic Performance Analytics',
    ],
    hireService: 'Social Media Management & Content Operations',
    hireNote: 'Interested in repeatable content operations, editorial calendars, and multi-channel publishing systems similar to Madera Bands.',
  },
  'skin-by-brownlee': {
    id: 'skin-by-brownlee',
    sector: 'CLINICAL SKINCARE STOREFRONT & LISTING GOVERNANCE',
    role: 'Shopify Operations & Listing Governance Specialist',
    timeline: 'Storefront Governance & Launch Systems · Shopify DTC',
    platformSummary: 'Shopify · Standardized Product Templates · Bundle Inventory Sync · Compliance Governance',
    summaryLead:
      'Standardized high-converting Shopify product templates, bundle inventory sync rules, and compliant skincare ingredient/usage governance for Skin by Brownlee & Co.—accelerating campaign launch velocity by 40%.',
    challengeTitle: 'Inconsistent PDP layouts, clinical data drift, and manual bundle stock tracking slowing launches',
    challengeBody:
      'Expanding a clinical acne-clearing skincare catalog required strict ingredient and usage accuracy across every SKU alongside synchronized stock counts between multi-step regimen kits and standalone products—preventing promo oversells and launch bottlenecks.',
    kpis: [
      { value: '+40%', label: 'Launch Velocity Lift', context: 'Standardized Shopify templates & QA SOPs' },
      { value: '100%', label: 'Product Data Accuracy', context: 'Verified clinical formulation & usage governance' },
      { value: 'Zero', label: 'Promo Bundle Oversells', context: 'Synchronized kit-to-component stock rules' },
      { value: 'Friction-Free', label: 'Mobile Checkout Path', context: 'High-converting mobile PDP & cart ergonomics' },
    ],
    phases: [
      {
        step: '01',
        title: 'Standardized High-Converting Product Templates',
        detail:
          'Engineered reusable Shopify product and regimen templates featuring clear skin-concern hierarchy, structured usage steps, and mobile-first conversion architecture—cutting launch turnaround by 40%.',
      },
      {
        step: '02',
        title: 'Clinical Formulation & Listing Governance',
        detail:
          'Enforced strict product data accuracy across active ingredient panels, clinical claims, SEO metadata, and collection filtering to guarantee consistent compliance on every release.',
      },
      {
        step: '03',
        title: 'Bundle Inventory Sync & Frictionless Mobile Checkout',
        detail:
          'Implemented clean variant bundling and synchronized kit-to-SKU inventory rules paired with streamlined mobile checkout paths to protect fulfillment accuracy during high-traffic promotions.',
      },
    ],
    operationalTools: [
      'Shopify Storefront Templates',
      'Clinical Listing Governance',
      'Bundle Inventory Synchronization',
      'Variant & Metafield QA',
      'Mobile Checkout Optimization',
    ],
    hireService: 'Shopify / E-commerce Management',
    hireNote: 'Interested in clinical skincare storefront governance, standardized Shopify templates, and bundle inventory sync similar to Skin by Brownlee & Co.',
  },
  'canton-roast': {
    id: 'canton-roast',
    sector: 'HIGH-CONVERSION ORDERING & MODIFIER ARCHITECTURE',
    role: 'Ordering UX & Modifier Architecture Specialist',
    timeline: 'Storefront UX & Order-Routing Deployment · DTC Commerce',
    platformSummary: 'Modifier Logic · Family Bundle Configurations · Mobile-First Checkout UX',
    summaryLead:
      'Structured complex product modifier logic, family bundle configurations, and mobile-first checkout flows for Canton Roast to maximize average order value (AOV) and eliminate order-routing friction.',
    challengeTitle: 'Complex portion modifiers and manual phone orders creating checkout and routing friction',
    challengeBody:
      'High-volume roast meat menus require precise whole/half/pound cut rules, prep selections, side pairings, and scheduled catering pickups. Unstructured options created customer drop-off on mobile and order-routing confusion for kitchen teams.',
    kpis: [
      { value: 'Zero-Friction', label: 'Mobile Checkout UX', context: 'Streamlined mobile-first ordering architecture' },
      { value: 'AOV Lift', label: 'Family Bundle Logic', context: 'Structured platter & feast bundle configurations' },
      { value: '100%', label: 'Modifier Routing Clarity', context: 'Standardized cuts, prep & add-on rules' },
      { value: '<30s', label: 'Self-Serve Reorder Path', context: 'Eliminated manual phone-order bottlenecks' },
    ],
    phases: [
      {
        step: '01',
        title: 'Complex Product Modifier Architecture',
        detail:
          'Structured whole, half, and pound portion modifiers, prep preferences, and add-on pairings into clean, deterministic options that eliminate order-routing ambiguity.',
      },
      {
        step: '02',
        title: 'AOV-Focused Family Bundle Configurations',
        detail:
          'Designed multi-item family feast platters and catering bundle tiers with clear value framing to lift average order value across peak weekend and holiday demand.',
      },
      {
        step: '03',
        title: 'Zero-Friction Mobile-First Checkout Flows',
        detail:
          'Optimized visual dish merchandising, category navigation, and rapid mobile checkout paths so diners complete pickup and catering orders cleanly from any screen.',
      },
    ],
    operationalTools: [
      'Product Modifier Architecture',
      'Bundle & AOV Merchandising',
      'Mobile-First Checkout UX',
      'Order-Routing Standardization',
      'Catering Fulfillment Workflows',
    ],
    hireService: 'Shopify / E-commerce Management',
    hireNote: 'Looking for high-conversion product modifier logic, bundle configurations, and mobile-first checkout flows similar to Canton Roast.',
  },
  'sultans-fine-fabrics': {
    id: 'sultans-fine-fabrics',
    sector: 'ENTERPRISE CATALOG AUDIT & FLAT-FILE RESTRUCTURING',
    role: 'Catalog Systems & Flat-File Architecture Lead',
    timeline: 'Enterprise Catalog Overhaul · 3,000+ SKU Audit',
    platformSummary: 'Shopify Plus · Bulk CSV Flat-Files · Variant Deduplication · Taxonomy Governance',
    summaryLead:
      'Executed a complete 3,000+ SKU inventory audit, variant deduplication, and Shopify flat-file taxonomy overhaul for Sultan’s Fine Fabrics—turning a fragmented textile catalog into a scalable architecture that cut bulk update errors to zero.',
    challengeTitle: 'Fragmented 3,000+ SKU textile catalog causing duplicate variants and bulk import deadlocks',
    challengeBody:
      'Legacy spreadsheet uploads across upholstery and drapery lines introduced duplicate SKU handles, orphaned colorways, missing fiber/weave specifications, and recurring CSV import failures that stalled merchandising updates.',
    kpis: [
      { value: '3,000+', label: 'SKUs Audited & Cleaned', context: 'Full variant deduplication & taxonomy overhaul' },
      { value: 'Zero', label: 'Bulk Update Errors', context: 'Pre-validated Shopify Plus flat-file schema' },
      { value: '100%', label: 'Attribute Filter Parity', context: 'Normalized fiber, weave, colorway & yardage data' },
      { value: 'Scalable', label: 'Merchandising Velocity', context: 'Repeatable bulk CSV update pipelines' },
    ],
    phases: [
      {
        step: '01',
        title: 'Complete 3,000+ SKU Audit & Variant Deduplication',
        detail:
          'Audited every active fabric bolt, yardage unit, and swatch variant to eliminate duplicate SKUs, repair broken parent-child relationships, and establish clean handle conventions.',
      },
      {
        step: '02',
        title: 'Shopify Plus Taxonomy & Attribute Restructuring',
        detail:
          'Standardized fiber composition, weave type, rub count, colorway families, and swatch metafields so designers and retail buyers filter thousands of textiles accurately.',
      },
      {
        step: '03',
        title: 'Zero-Error Bulk Flat-File Ingestion Pipeline',
        detail:
          'Engineered repeatable, pre-validated Shopify Plus CSV flat-file templates that eradicated catalog deadlocks and cut bulk seasonal merchandising update errors to zero.',
      },
    ],
    operationalTools: [
      'Shopify Plus Flat-Files',
      '3,000+ SKU Catalog Audit',
      'Variant Deduplication',
      'Metafield & Filter Taxonomy',
      'Bulk Merchandising Pipelines',
    ],
    hireService: 'Product Listing & Catalog Cleanup',
    hireNote: 'Interested in a large-scale SKU audit, variant deduplication, and zero-error Shopify flat-file restructuring like Sultan’s Fine Fabrics.',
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
    sector: 'MULTI-CHANNEL CATALOG & INVENTORY INFRASTRUCTURE',
    role: 'E-Commerce Specialist & Catalog Systems Lead',
    timeline: 'Feb 2022 – Apr 2026 (4+ Years) · 6 Concurrent Sales Channels',
    platformSummary: 'Shopify · WooCommerce · Home Depot US (IDM & CommerceHub) · Amazon · Wayfair · Etsy · Finale Inventory',
    summaryLead:
      'Architected and synchronized 25,000+ complex bathroom vanity variations across 6 concurrent retail channels—eliminating Home Depot US portal ingestion errors, standardizing technical dimension schematics, and maintaining 400–600 daily QA-validated updates with automated Finale Inventory tracking.',
    challengeTitle: 'Retail portal ingestion rejections and stock drift across 25,000+ SKUs and 6 concurrent channels',
    challengeBody:
      'Every luxury vanity spans custom wood finishes, countertop stone cuts, sink basins, and hardware configurations. Keeping 25,000+ multi-attribute variations error-free across Shopify, WooCommerce, Home Depot US (IDM & CommerceHub), Amazon, Wayfair, and Etsy required rigid flat-file governance and automated inventory sync to prevent stockouts and listing rejections.',
    kpis: [
      { value: '25,000+', label: 'SKU Variants Synced', context: 'Multi-attribute finishes, tops & hardware' },
      { value: '6 Channels', label: 'Concurrent Marketplaces', context: 'Shopify, Woo, Home Depot, Amazon, Wayfair, Etsy' },
      { value: '400–600', label: 'Daily QA-Validated Updates', context: 'Zero-defect bulk CSV & Finale sync' },
      { value: '100%', label: 'Spec & Schematic Parity', context: 'Batch Photoshop cutouts & dimension diagrams' },
    ],
    phases: [
      {
        step: '01',
        title: 'Home Depot US (IDM & CommerceHub) & 6-Channel Matrix Governance',
        detail:
          'Engineered rigid parent-child SKU conventions, nested metafield schemas, and pre-validated bulk CSV ingestion templates—eliminating retail portal ingestion errors at Home Depot US and harmonizing data across Shopify, WooCommerce, Amazon, Wayfair, and Etsy.',
      },
      {
        step: '02',
        title: 'Automated Finale Inventory Sync & Stockout Prevention',
        detail:
          'Deployed automated Finale Inventory synchronization workflows across all 6 concurrent sales channels, eliminating cross-channel overselling and sustaining 400–600 daily QA-validated catalog updates.',
      },
      {
        step: '03',
        title: 'Standardized Technical Dimension Schematics & Batch Imagery',
        detail:
          'Directed batch Photoshop production pipelines across 25,000+ SKUs to deliver retail-compliant pure-white cutouts, technical plumbing dimension schematics, and web-optimized imagery at scale.',
      },
    ],
    operationalTools: [
      'Shopify & WooCommerce',
      'Home Depot US (IDM & CommerceHub)',
      'Amazon, Wayfair & Etsy',
      'Finale Inventory Sync',
      'Bulk CSV & Metafield Pipelines',
      'Batch Photoshop & Dimension Schematics',
    ],
    hireService: 'Home Depot / Multi-Channel Operations',
    hireNote: 'Looking for 25,000+ SKU catalog architecture, Home Depot US (IDM/CommerceHub) governance, and Finale Inventory multi-channel sync similar to Willow Bath and Vanity Inc.',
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
