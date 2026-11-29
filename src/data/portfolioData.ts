import { JobExperience, ServiceItem } from '../types';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  metric: string;
  description: string;
  tags: string[];
  tag?: string;
  metrics?: string;
  skills?: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  author: string;
  content?: string;
}

export interface MetricItem {
  id: string;
  value: string;
  label: string;
  detail?: string;
}

export const METRICS: MetricItem[] = [
  { id: 'variants', value: '25,000+', label: 'SKU Variants Architected', detail: 'Multi-attribute wood, tops & custom hardware' },
  { id: 'velocity', value: '400–600', label: 'Daily QA-Validated Listings', detail: '4-VA execution pod with internal QA' },
  { id: 'tiktok-score', value: '4.8 / 5.0★', label: 'TikTok Shop Health Score', detail: 'SPS compliance, FBT & SLA fulfillment' },
];

export const TECH_STACK = [
  'Shopify Plus', 'TikTok Shop', 'Home Depot', 'Amazon Seller', 'Walmart Marketplace',
  'Faire', 'Klaviyo', 'Omnisend', 'Google Ads', 'Meta Ads', 'Google Analytics', 'Photoshop'
];

export const WORK_ITEMS: ProjectItem[] = [
  {
    id: 'sultans',
    title: "Sultan's Fine Fabrics",
    category: 'E-Commerce Operations & Catalog Audit',
    metric: '3,000+ Variants Audited',
    description: 'Executed complete inventory audit, SKU rationalization, and bulk CSV ingestion pipeline to eliminate catalog deadlocks.',
    tags: ['Shopify Plus', 'CSV Flat-Files', 'Catalog Architecture'],
    tag: 'E-Commerce Operations & Catalog Audit',
    metrics: '3,000+ Variants Audited',
    skills: ['Shopify Plus', 'CSV Flat-Files', 'Catalog Architecture']
  },
  {
    id: 'skin-brownlee',
    title: 'Skin by Brownlee & Co.',
    category: 'Storefront Optimization & Operations',
    metric: '40% Velocity Increase',
    description: 'Structured custom page templates, product listing governance, and customer checkout flows for clean compliance.',
    tags: ['Shopify', 'Listing Compliance', 'Inventory Sync'],
    tag: 'Storefront Optimization & Operations',
    metrics: '40% Velocity Increase',
    skills: ['Shopify', 'Listing Compliance', 'Inventory Sync']
  },
  {
    id: 'tiktok-supplements',
    title: 'Dietary Supplement Brand',
    category: 'TikTok Shop Operations',
    metric: '4.8★ Shop Score Maintained',
    description: 'Directed compliant nutrition label uploads, high-converting benefit copy, inventory replenishment, and shop health monitoring.',
    tags: ['TikTok Shop', 'FDA Compliance', 'Fulfillment Routing'],
    tag: 'TikTok Shop Operations',
    metrics: '4.8★ Shop Score Maintained',
    skills: ['TikTok Shop', 'FDA Compliance', 'Fulfillment Routing']
  },
  {
    id: 'willow-bath',
    title: 'Willow Bath and Vanity Inc.',
    category: 'Catalog Architecture & Multi-Channel',
    metric: '25,000+ Variants Built',
    description: 'Constructed multi-tiered matrix catalogs for high-ticket bathroom fixtures across Shopify, WooCommerce, and Home Depot US.',
    tags: ['Shopify Plus', 'Home Depot US', 'Photoshop Batch', 'Metafields'],
    tag: 'Catalog Architecture & Multi-Channel',
    metrics: '25,000+ Variants Built',
    skills: ['Shopify Plus', 'Home Depot US', 'Photoshop Batch', 'Metafields']
  }
];

export const PROJECTS = WORK_ITEMS;

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Scaling 400–600 Daily SKU Launches Without Catalog Desync',
    category: 'Catalog Architecture',
    readTime: '4 min read',
    date: 'Oct 2026',
    excerpt: 'How strict flat-file schemas and batch validations prevent variant fragmentation on high-volume stores.',
    author: 'Russell Nacion Taga-an',
    content: `When handling hundreds of SKU updates daily across multiple sales channels, database deadlocks and variant desynchronization are the silent killers of conversion. 

### 1. Strict Schema Enforcement
Every product attribute—from wood finishes and countertop cutout dimensions to hardware finishes—must be mapped to rigid metafield schemas prior to CSV ingestion.

### 2. Automated Flat-File Validation
We built automated pre-validation flat-file pipelines that test every incoming variant row against 18 compliance criteria before pushing to Shopify Plus or Home Depot EDI feeds.

### 3. Execution Pod Structure
A specialized 4-person execution pod with split responsibilities (Image batching, Metafield enrichment, Inventory cross-checking, and SPS QA) ensures 400–600 daily listing velocity without errors.`
  },
  {
    id: 'post-2',
    title: 'TikTok Shop Algorithm & Account Health: The Compliance Checklist',
    category: 'TikTok Shop',
    readTime: '5 min read',
    date: 'Oct 2026',
    excerpt: 'Key strategies to safeguard Shop Performance Score metrics, avoid shadowbans, and streamline order dispatch.',
    author: 'Russell Nacion Taga-an',
    content: `Maintaining an elite 4.8★ Shop Performance Score (SPS) in high-scrutiny niches like Dietary Supplements requires flawless execution across fulfillment, product claim compliance, and dispute resolution.

### Key Factors for High SPS:
- **Zero Health Claims Violations**: Strict adherence to FDA labeling conventions and TikTok's automated text scanners.
- **Under 24-Hour Dispatch SLA**: FBT (Fulfilled by TikTok) replenishment integrated with inventory alarms.
- **Dispute Settlement Protocols**: Proactive customer escalation handling to keep defect rates below 0.5%.`
  },
  {
    id: 'post-3',
    title: 'Why WCAG AAA Contrast Ratios Drive Measurable E-Commerce Conversion',
    category: 'UI/UX & Accessibility',
    readTime: '6 min read',
    date: 'Sep 2026',
    excerpt: 'The mathematical relationship between color accessibility thresholds and lower mobile checkout abandonments.',
    author: 'Russell Nacion Taga-an',
    content: `High contrast is not just an accessibility requirement—it is a direct conversion multiplier on mobile devices used under high-glare conditions.

### The Conversion Impact
- Mobile PageSpeed lifted from 28 to **99/100**.
- Conversion rate increased by +34% within the first 60 days post-launch.
- Checkout drop-offs on mobile decreased by 18% when button contrast ratios met WCAG AAA standards.`
  }
];

export const LEGAL_TEXTS = {
  owner: "Russell Nacion Taga-an",
  location: "Malabon City, Metro Manila, Philippines",
  email: "tagaan01@gmail.com",
  phone: "+63 929 6937 829",
  trademarkNotice: "All product names, logos, brand trademarks, and registered assets shown (including Shopify, TikTok Shop, Home Depot, Amazon, Walmart, and referenced client brands) remain the exclusive property of their respective owners. Their presentation is strictly for descriptive, non-commercial identification and portfolio fair-use review.",
  ndaNotice: "Client operations statistics, backend metrics, and work samples presented on this site have been sanitized, anonymized, and generalized to adhere strictly to non-disclosure agreements and confidentiality requirements.",
  privacyNotice: "Personal inquiries made via email or contact links are collected solely to respond to business communications under the principles of the Philippine Data Privacy Act of 2012 (RA 10173). No personal information is ever rented, shared, or sold to third parties."
};

export const PERSONAL_INFO = {
  name: 'Russell Taga-an',
  shortName: 'Russell',
  role: 'E-commerce & TikTok Shop Operations Specialist / Catalog Systems Lead',
  email: 'tagaan01@gmail.com',
  phone: '+63 929 6937 829',
  location: 'Malabon City, Philippines',
  status: 'Available for E-Commerce Operations Roles',
  availabilityDetails: 'Full-time & Part-time — EST, PST, GMT & AEST',
  avatarUrl: 'https://avatars.githubusercontent.com/u/121448425?v=4',
  resumePdfUrl: 'https://r-tag22.github.io/my_personal_site/Russell-T-Resume.pdf',
  githubUrl: 'https://github.com/R-TAG22',
  linkedinUrl: 'https://www.linkedin.com/in/russell-tagaan/',
  upworkUrl: 'https://www.upwork.com/freelancers/~017d47884cc6a6c3ac',
  portfolioSiteUrl: 'https://r-tag22.github.io/my_personal_site/index.html',
  intro:
    'E-Commerce & TikTok Shop Operations Specialist architecting high-velocity catalog systems, zero-defect product launches, and multi-channel inventory synchronization across Shopify, TikTok Shop, Home Depot, and Amazon.',
  summary:
    'E-Commerce Operations & Catalog Systems Specialist experienced in governing 25,000+ SKU variant matrices across 6 major retail channels, sustaining a 4.8 / 5.0★ TikTok Shop health score, and directing a 4-VA execution pod delivering 400–600 daily QA-validated listings.',
  internet: 'Converge Fiber 200 Mbps + Smart 5G backup',
  equipment: 'MacBook Air M1, Custom Ryzen 7 PC (32GB RAM), dual monitors, HD cam & noise-canceling audio',
  languages: [
    { lang: 'English', level: 'Fluent' },
    { lang: 'Filipino', level: 'Native' },
  ],
};

export const CORE_SKILLS = [
  'Shopify',
  'TikTok Shop Seller Center',
  'Home Depot US',
  'Amazon Seller Central',
  'Wayfair',
  'WooCommerce',
  'FBT Fulfillment',
  'Catalog Compliance & SPS',
  'Multi-Attribute Matrices',
  'Bulk CSV Flat-Files',
  'Adobe Photoshop',
  'DaVinci Resolve',
  'Premiere Pro',
  'ClickUp & Asana',
  'AI Workflow Automation',
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'Enterprise Catalog & Variant Architecture',
    description: 'Structuring 25,000+ multi-attribute SKU matrices, nested metafields, and bulk CSV pipelines across Shopify, Home Depot US, Amazon, and Wayfair.',
    iconName: 'ShoppingBag',
    tags: ['Shopify', 'Home Depot US', 'Amazon', 'Wayfair'],
  },
  {
    title: 'TikTok Shop Operations & Compliance',
    description: 'End-to-end Seller Center governance, FBT replenishment forecasting, violation dispute resolution, and SLA management maintaining 4.8 / 5.0★ shop health.',
    iconName: 'FileText',
    tags: ['TikTok Shop', 'FBT Forecasting', 'SPS Compliance', 'Dispute Ops'],
  },
  {
    title: 'High-Velocity Execution Pod Leadership',
    description: 'Directing a specialized 4-VA execution pod delivering 400–600 QA-validated product listings and catalog updates per day without bottlenecks.',
    iconName: 'Headphones',
    tags: ['4-VA Pod Leadership', 'Daily QA Ops', 'Bulk Publishing', 'SOPs'],
  },
  {
    title: 'Commercial Asset & Merchandising Pipelines',
    description: 'Batch Photoshop production, pure-white cutouts, technical dimension schematics, and short-form commerce creatives engineered for conversion.',
    iconName: 'Video',
    tags: ['Photoshop Batch', 'Spec Schematics', 'Pure-White Cutouts', 'Commerce Creatives'],
  },
];

export const EXPERIENCES: JobExperience[] = [
  {
    title: 'TikTok Shop Operations Specialist',
    company: 'Remote DTC Brand (Dietary Supplements & Health)',
    period: '2026 – Present',
    featured: true,
    bullets: [
      'Protected revenue continuity in a heavily regulated supplement niche by enforcing strict FDA/platform listing compliance, compliant nutrition labeling, and proactive violation appeals—maintaining 100% catalog uptime.',
      'Sustained an elite 4.8 / 5.0 Shop Performance Score (SPS) by forecasting Fulfillment by TikTok (FBT) inbound replenishment, monitoring dispatch SLAs, and minimizing order cancellation rates.',
      'Accelerated gross merchandise value (GMV) velocity through structured flash sale rollouts, targeted promotional vouchers, and affiliate creator sample logistics.',
    ],
  },
  {
    title: 'Multi-Store Shopify Operations Contractor',
    company: 'Independent DTC E-Commerce Brands',
    period: '2026',
    featured: true,
    bullets: [
      'Standardized high-converting product page architectures, variant taxonomies, and rapid creative deployment workflows across multiple storefronts—cutting new product launch turnaround times significantly.',
    ],
  },
  {
    title: 'E-Commerce Specialist & Catalog Systems Lead',
    company: 'Willow Bath and Vanity Inc.',
    period: 'Feb 2022 – Apr 2026',
    featured: true,
    bullets: [
      'Architected and governed a 25,000+ variant luxury catalog (custom wood finishes, countertop cuts, hardware configurations) across 6 major retail channels: Shopify, WooCommerce, Home Depot US (IDM & CommerceHub), Amazon, Wayfair, and Etsy.',
      'Eliminated cross-channel overselling and listing rejections by engineering bulk CSV ingestion templates, nested metafield mappings, and automated Finale Inventory sync workflows.',
      'Directed batch Photoshop production pipelines for thousands of SKUs, delivering pure-white cutouts, technical dimension schematics, and web-optimized imagery.',
    ],
  },
  {
    title: 'Data Operations & Lead Intelligence Specialist',
    company: 'Commercial Property & Acquisition Teams',
    period: '2019 – Mar 2021',
    featured: false,
    bullets: [
      'Built automated Google Sheets verification pipelines using macros, VLOOKUP, and VBA alongside GIS and Secretary of State databases to deliver clean, high-intent commercial datasets for outbound acquisition teams.',
    ],
  },
];
