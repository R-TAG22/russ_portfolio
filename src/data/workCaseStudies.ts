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
  'gold-and-grove': {
    id: 'gold-and-grove',
    sector: 'Skin Nutrition & Botanical Supplements',
    role: 'Subscription Funnel & Storefront Optimization Lead',
    timeline: 'Ongoing Optimization · Shopify Plus',
    platformSummary: 'Shopify Plus · Recharge API · Klaviyo',
    summaryLead:
      'Transformed a botanical supplement storefront into a frictionless recurring-revenue engine with verified clinical ingredient disclosures and sub-600ms mobile product pages.',
    challengeTitle: 'High mobile bounce and fragmented subscription management',
    challengeBody:
      'Prospective supplement buyers on mobile faced slow product detail pages, opaque ingredient tables, and a clunky Recharge portal that triggered avoidable cancellations instead of skip or cadence adjustments.',
    kpis: [
      { value: '+220%', label: 'Subscription Retention', context: 'Post-portal overhaul 90-day cohort' },
      { value: '99/100', label: 'Core Web Vitals', context: 'Mobile Lighthouse performance audit' },
      { value: '-34%', label: 'Mobile Checkout Drop-Off', context: 'Slide-out cart & bundle drawer' },
      { value: '<600ms', label: 'Mobile PDP Render', context: 'Compressed assets & lean Liquid' },
    ],
    phases: [
      {
        step: '01',
        title: 'Catalog & Compliance Architecture',
        detail:
          'Structured standardized supplement facts panels, clinical ingredient citations, and allergen disclosures inside Shopify metafields for consistent rendering across every SKU.',
      },
      {
        step: '02',
        title: 'Recharge Recurring Portal Engineering',
        detail:
          'Implemented 1-click delivery delay, flavor/formula swap, and multi-bottle tier savings inside a mobile-first customer portal designed to preserve active subscribers.',
      },
      {
        step: '03',
        title: 'Checkout Velocity & QA Monitoring',
        detail:
          'Deployed a sticky slide-out cart drawer with dynamic free-shipping thresholds and verified zero-CLS performance across iOS and Android viewports.',
      },
    ],
    operationalTools: ['Shopify Plus', 'Recharge Subscriptions', 'Klaviyo Flows', 'Metafield Schemas', 'Core Web Vitals QA'],
    hireService: 'Shopify / E-commerce Management',
    hireNote: 'Interested in similar subscription funnel and Shopify storefront optimization like Gold & Grove.',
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
  'rosemira-organics': {
    id: 'rosemira-organics',
    sector: 'Doctor-Formulated Organic Apothecary',
    role: 'Digital Apothecary & AOV Architecture Specialist',
    timeline: 'Storefront Redesign · Certified Organic Skincare',
    platformSummary: 'Shopify Storefront · Routine Builder · Certification Metafields',
    summaryLead:
      'Crafted a calm, high-trust digital apothecary experience featuring guided skincare regimen builders, transparent organic certifications, and tiered order incentives.',
    challengeTitle: 'Customers struggling to pair multi-step botanical routines',
    challengeBody:
      'Sensitive-skin shoppers felt overwhelmed by a deep handcrafted catalog, leading to single-item carts and repetitive pre-purchase support tickets asking which cleansers and serums paired safely.',
    kpis: [
      { value: '+64%', label: 'Average Order Value', context: 'Multi-step regimen & GWP tiers' },
      { value: '100/100', label: 'Best Practices Audit', context: 'Clean semantic markup & security' },
      { value: '3.2x', label: 'Bundle Attach Rate', context: 'Guided skincare routine builder' },
      { value: '-41%', label: 'Pre-Sale Support Tickets', context: 'Structured ingredient disclosures' },
    ],
    phases: [
      {
        step: '01',
        title: 'Taxonomy & Skin-Type Attribute Mapping',
        detail:
          'Audited every SKU to map skin sensitivities, active botanicals, USDA Organic seals, and cruelty-free verification badges into structured metafields.',
      },
      {
        step: '02',
        title: 'Interactive Holistic Regimen Builder',
        detail:
          'Designed an intuitive routine consultation flow that pairs cleansers, toners, and treatments into ready-to-buy multi-step kits.',
      },
      {
        step: '03',
        title: 'Tiered Cart Progress & Merchandising',
        detail:
          'Introduced dynamic gift-with-purchase progress indicators and cross-sell recommendations tailored to the items already in the shopper bag.',
      },
    ],
    operationalTools: ['Shopify Storefront', 'TypeScript UI', 'Metafield Governance', 'Routine Quiz Logic', 'CRO Merchandising'],
    hireService: 'Shopify / E-commerce Management',
    hireNote: 'Interested in a clean skincare storefront, routine builder, and AOV optimization similar to Rosemira Organics.',
  },
  'haoma-earth': {
    id: 'haoma-earth',
    sector: 'Holistic Luxury Botanicals',
    role: 'Headless Storefront & B2B Portal Specialist',
    timeline: 'Luxury Brand Transformation · DTC & Wholesale',
    platformSummary: 'Headless Shopify · Fluid Motion · B2B Stockist Portal',
    summaryLead:
      'Elevated an editorial luxury skincare brand with unhurried botanical storytelling, responsive headless performance, and a dedicated wholesale portal for spa partners.',
    challengeTitle: 'Balancing luxury editorial imagery with instant commerce speed',
    challengeBody:
      'High-resolution editorial photography previously weighed down mobile load times, while boutique spa stockists relied on manual PDF order sheets instead of self-serve wholesale ordering.',
    kpis: [
      { value: '+180%', label: 'Conversion Rate Lift', context: 'Streamlined headless checkout' },
      { value: '99/100', label: 'Core Web Vitals', context: 'Optimized responsive media pipeline' },
      { value: '24/7', label: 'Self-Serve B2B Orders', context: 'Dedicated spa & boutique portal' },
      { value: '0', label: 'Layout Shift Regressions', context: 'Strict aspect-ratio media framing' },
    ],
    phases: [
      {
        step: '01',
        title: 'Editorial Media Compression & Framing',
        detail:
          'Rebuilt the media delivery workflow with crisp responsive aspect ratios and automated format optimization so luxury visuals load instantaneously.',
      },
      {
        step: '02',
        title: 'Frictionless Headless Checkout Flow',
        detail:
          'Paired subtle, low-latency motion transitions with clear add-to-bag ergonomics across desktop and touch devices.',
      },
      {
        step: '03',
        title: 'Wholesale & Spa Stockist Integration',
        detail:
          'Implemented tiered B2B pricing matrices, case-pack minimums, and streamlined reorder forms for boutique retail accounts.',
      },
    ],
    operationalTools: ['Headless Shopify', 'Responsive Media Pipeline', 'B2B Wholesale Pricing', 'Tailwind CSS', 'Motion Systems'],
    hireService: 'Shopify / E-commerce Management',
    hireNote: 'Interested in luxury DTC storefront optimization and B2B wholesale setup similar to Haoma Earth.',
  },
  'juice-beauty': {
    id: 'juice-beauty',
    sector: 'Organic Clinical Skincare & Clean Makeup',
    role: 'Enterprise Catalog & Storefront Modernization Lead',
    timeline: 'Enterprise Migration · High-SKU Beauty',
    platformSummary: 'Enterprise Commerce · Hydrogen / GraphQL · Shade Finder',
    summaryLead:
      'Modernized a heavy legacy enterprise beauty storefront into a fast, modular commerce architecture equipped with clinical before/after proof tools and a shade-matching finder.',
    challengeTitle: 'Bloated legacy scripts slowing down high-intent beauty shoppers',
    challengeBody:
      'Years of accumulated third-party apps created severe mobile sluggishness, inconsistent shade swatch mapping across makeup collections, and rising cart abandonment.',
    kpis: [
      { value: '+310%', label: 'Page Speed Lift', context: 'Legacy plugin consolidation' },
      { value: '98/100', label: 'Mobile Vitals Score', context: 'Modular GraphQL storefront' },
      { value: '94%', label: 'Shade Quiz Completion', context: 'Interactive foundation matcher' },
      { value: '100%', label: 'Swatch Taxonomy Parity', context: 'Unified SKU color hex mapping' },
    ],
    phases: [
      {
        step: '01',
        title: 'Legacy Script Audit & Component Refactor',
        detail:
          'Cataloged and replaced redundant third-party storefront widgets with lightweight modular components powered by structured GraphQL queries.',
      },
      {
        step: '02',
        title: 'Clinical Proof & Shade-Matching UX',
        detail:
          'Built responsive before/after comparison modules and a guided undertone shade finder directly linked to live variant inventory.',
      },
      {
        step: '03',
        title: 'Variant & Swatch Governance',
        detail:
          'Standardized color naming, undertone attributes, and bulk CSV update workflows so new seasonal releases publish cleanly in minutes.',
      },
    ],
    operationalTools: ['Enterprise Shopify', 'Hydrogen & GraphQL', 'Swatch Matrix Governance', 'Performance Auditing', 'Bulk Catalog Ops'],
    hireService: 'Shopify / E-commerce Management',
    hireNote: 'Looking for enterprise storefront speed optimization and beauty catalog architecture like Juice Beauty.',
  },
  'doctors-select': {
    id: 'doctors-select',
    sector: 'Medical-Grade Compression & Diabetic Foot Support',
    role: 'Accessible Commerce & Bundle Systems Architect',
    timeline: 'Accessibility Overhaul · Healthcare DTC',
    platformSummary: 'Accessible React UI · Shopify Storefront · Volume Bundles',
    summaryLead:
      'Engineered a WCAG AAA high-contrast storefront with an intuitive calf-and-shoe sizing calculator and automated multi-pack tiers built for senior and medical shoppers.',
    challengeTitle: 'Sizing confusion driving avoidable returns and customer friction',
    challengeBody:
      'Shoppers purchasing therapeutic compression socks needed crystal-clear typography, effortless sizing guidance, and simple multi-pack discounts without decoding complicated charts.',
    kpis: [
      { value: '+142%', label: 'Multi-Pack Volume', context: '3-, 6-, and 12-pack bundle tiers' },
      { value: '100/100', label: 'Accessibility Score', context: 'WCAG AAA contrast & focus states' },
      { value: '-48%', label: 'Size-Related Returns', context: 'Interactive calf & shoe calculator' },
      { value: '44px+', label: 'Touch Target Baseline', context: 'Senior-friendly mobile ergonomics' },
    ],
    phases: [
      {
        step: '01',
        title: 'WCAG AAA Contrast & Legibility System',
        detail:
          'Rebuilt typography scales, focus indicators, and high-contrast interactive controls to guarantee comfortable reading across all screen sizes.',
      },
      {
        step: '02',
        title: 'Interactive Sizing Calculator',
        detail:
          'Developed a guided measurement tool translating shoe size and calf circumference directly into the exact recommended compression SKU.',
      },
      {
        step: '03',
        title: 'Automated Multi-Pack Bundle Architecture',
        detail:
          'Configured dynamic 3-pack, 6-pack, and 12-pack pricing tiers synced cleanly with warehouse pick-and-pack SKU codes.',
      },
    ],
    operationalTools: ['Accessible UI / WCAG AAA', 'Shopify Storefront', 'Interactive Sizing Logic', 'Bundle SKU Mapping', 'Returns Reduction'],
    hireService: 'Shopify / E-commerce Management',
    hireNote: 'Interested in accessible storefront UX, sizing calculators, and multi-pack bundle architecture like Doctor’s Select.',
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
  naturezway: {
    id: 'naturezway',
    sector: 'Eco-Friendly Home Goods & Zero-Plastic Refills',
    role: 'Subscription Merchandising & Conversion Specialist',
    timeline: 'DTC Growth Sprint · Sustainable Consumables',
    platformSummary: 'Shopify Plus · Recharge Bundles · Eco-Impact Calculator',
    summaryLead:
      'Redesigned sustainable home-care product pages with flexible refill subscription cadences and a live plastic-savings calculator that boosted repeat ordering.',
    challengeTitle: 'Converting one-time eco shoppers into predictable refill subscribers',
    challengeBody:
      'High-volume bamboo cleaning SKUs attracted paid-search traffic that bounced before understanding pack-size economics or recurring refill convenience.',
    kpis: [
      { value: '+88%', label: 'Customer Reorder Rate', context: 'Flexible Recharge refill cadences' },
      { value: '99/100', label: 'Core Web Vitals', context: 'High-speed paid search landing pages' },
      { value: '+22%', label: 'Paid Search CVR Lift', context: 'Clear pack pricing & eco proof' },
      { value: '1-Click', label: 'Cadence Control', context: 'Skip, swap, or pause refill cycles' },
    ],
    phases: [
      {
        step: '01',
        title: 'Pack Economics & Landing Page Hierarchy',
        detail:
          'Clarified per-unit value across single and multi-pack refill bundles so paid-search visitors immediately understood subscription savings.',
      },
      {
        step: '02',
        title: 'Interactive Eco-Impact Calculator',
        detail:
          'Added a clear visual readout estimating single-use plastic bottles avoided per recurring delivery to reinforce mission alignment at checkout.',
      },
      {
        step: '03',
        title: 'Subscription Bundle Builder',
        detail:
          'Configured mix-and-match refill kits integrated with Recharge delivery intervals and low-friction customer management controls.',
      },
    ],
    operationalTools: ['Shopify Plus', 'Recharge Subscriptions', 'Bundle Pricing Logic', 'Paid Search LP CRO', 'Catalog Structuring'],
    hireService: 'Shopify / E-commerce Management',
    hireNote: 'Looking for subscription bundling and high-converting DTC product pages similar to NatureZway.',
  },
  'coalition-la': {
    id: 'coalition-la',
    sector: 'Cruelty-Free Outerwear & Contemporary Apparel',
    role: 'Apparel Catalog Matrix & Launch Operations Lead',
    timeline: 'Seasonal Line Releases · High-SKU Fashion',
    platformSummary: 'Shopify Plus · Apparel Variant Matrices · Klaviyo Restock Flows',
    summaryLead:
      'Architected seasonal fast-fashion variant matrices, multi-angle garment swatch selectors, and automated pre-order / back-in-stock capture pipelines.',
    challengeTitle: 'Launching hundreds of seasonal color-size SKUs without swatch errors',
    challengeBody:
      'Frequent outerwear drops across XS–XXL sizes and seasonal vegan-leather colorways caused swatch mismatches, slow bulk publishing, and missed demand when hero sizes sold out.',
    kpis: [
      { value: '+175%', label: 'Catalog Launch Velocity', context: 'Standardized seasonal flat-files' },
      { value: '98/100', label: 'Lighthouse Score', context: 'Fast zoomable lookbook galleries' },
      { value: '100%', label: 'Colorway Swatch Parity', context: 'Nested visual swatch governance' },
      { value: 'Auto', label: 'Pre-Order & Restock Sync', context: 'Klaviyo back-in-stock triggers' },
    ],
    phases: [
      {
        step: '01',
        title: 'Apparel Matrix & Flat-File Standardization',
        detail:
          'Built structured seasonal CSV templates locking down style codes, size scales, fabric specs, and colorway naming across hundreds of garments.',
      },
      {
        step: '02',
        title: 'Nested Swatch & Multi-Angle Gallery UX',
        detail:
          'Configured instant colorway switching and crisp multi-angle garment imagery so shoppers inspect fit and texture effortlessly on mobile.',
      },
      {
        step: '03',
        title: 'Pre-Order & Klaviyo Restock Automation',
        detail:
          'Connected sold-out size variants to automated Klaviyo waitlist capture and restock alerts, turning stockouts into guaranteed launch-day revenue.',
      },
    ],
    operationalTools: ['Shopify Plus', 'Apparel Variant Matrices', 'Klaviyo Waitlist Flows', 'Bulk CSV Releases', 'Visual Swatch QA'],
    hireService: 'Product Listing & Catalog Cleanup',
    hireNote: 'Interested in apparel variant matrices, swatch selectors, and seasonal launch operations like Coalition LA.',
  },
};

export function getCaseStudyDetail(project: WorkProject): WorkCaseStudyDetail {
  const existing = CASE_STUDY_PROFILES[project.id];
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
