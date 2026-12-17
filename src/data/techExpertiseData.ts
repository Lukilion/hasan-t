export type TechCategoryId = 'fullstack' | 'seo' | 'cloud-payments' | 'wordpress-cms';

export interface TechCategory {
  id: TechCategoryId;
  title: string;
  shortLabel: string;
  description: string;
  codeChip: string;
  codeContext: string;
  accentHex: string;
  glowRgba: string;
  borderRgba: string;
  badgeBgRgba: string;
}

export interface TechTile {
  id: string;
  name: string;
  subtitle: string;
  iconKey: string;
  categories: TechCategoryId[];
  row: 0 | 1 | 2 | 3;
}

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'fullstack',
    title: 'Full-Stack & Next.js',
    shortLabel: 'Full-Stack',
    description:
      'Architect production Next.js 16, React 19, and strict TypeScript platforms — from two-sided SaaS marketplaces to 43 browser-native WASM utilities.',
    codeChip: 'GET /api/marketplace',
    codeContext: 'Next.js 16 · React 19 · TypeScript · REST APIs',
    accentHex: '#22D3EE',
    glowRgba: 'rgba(34, 211, 238, 0.24)',
    borderRgba: 'rgba(34, 211, 238, 0.45)',
    badgeBgRgba: 'rgba(13, 30, 38, 0.92)',
  },
  {
    id: 'seo',
    title: 'Technical & Local SEO',
    shortLabel: 'Technical SEO',
    description:
      'Resolve 3,000+ page crawl issues, canonical conflicts, Schema.org JSON-LD graphs, and Core Web Vitals bottlenecks for regional search dominance.',
    codeChip: '{ schema { localBusiness } }',
    codeContext: '3,028+ Title Tags · Canonicals · CWV · Yoast SEO',
    accentHex: '#E879F9',
    glowRgba: 'rgba(232, 121, 249, 0.24)',
    borderRgba: 'rgba(232, 121, 249, 0.45)',
    badgeBgRgba: 'rgba(36, 15, 42, 0.92)',
  },
  {
    id: 'cloud-payments',
    title: 'Payments, Cloud & Infra',
    shortLabel: 'Cloud & Payments',
    description:
      'Wire global & local payout rails — Stripe Connect Express, Payoneer, Raast IBAN, Vercel Edge, Firebase, and hardened DMARC/DKIM/SPF DNS.',
    codeChip: 'Connect Stripe & Payoneer',
    codeContext: '8+ Payment Rails · Vercel · Firebase · StackCP DNS',
    accentHex: '#10B981',
    glowRgba: 'rgba(16, 185, 129, 0.24)',
    borderRgba: 'rgba(16, 185, 129, 0.45)',
    badgeBgRgba: 'rgba(12, 34, 28, 0.92)',
  },
  {
    id: 'wordpress-cms',
    title: 'WordPress & CMS',
    shortLabel: 'WordPress CMS',
    description:
      'Engineer custom PHP 8.4 plugins, WooCommerce storefronts, reusable city landing blueprints, and sub-second StackCache CDN builds.',
    codeChip: 'reliablzShell.v2_2',
    codeContext: 'WordPress · PHP 8.4 · WooCommerce · Custom Plugins',
    accentHex: '#F59E0B',
    glowRgba: 'rgba(245, 158, 11, 0.24)',
    borderRgba: 'rgba(245, 158, 11, 0.45)',
    badgeBgRgba: 'rgba(38, 26, 10, 0.92)',
  },
];

export const TECH_TILES: TechTile[] = [
  // Row 0
  { id: 'nextjs', name: 'Next.js 16', subtitle: 'App Router & Edge', iconKey: 'nextjs', categories: ['fullstack', 'cloud-payments'], row: 0 },
  { id: 'wordpress', name: 'WordPress', subtitle: 'Custom CMS & Plugins', iconKey: 'wordpress', categories: ['wordpress-cms', 'seo'], row: 0 },
  { id: 'typescript', name: 'TypeScript', subtitle: 'Strict Full-Stack', iconKey: 'typescript', categories: ['fullstack'], row: 0 },
  { id: 'stripe', name: 'Stripe Connect', subtitle: 'Express & Checkout', iconKey: 'stripe', categories: ['cloud-payments', 'fullstack'], row: 0 },
  { id: 'schema', name: 'Schema.org', subtitle: 'JSON-LD Structured', iconKey: 'schema', categories: ['seo'], row: 0 },
  { id: 'vercel', name: 'Vercel Edge', subtitle: 'Zero-Downtime Deploy', iconKey: 'vercel', categories: ['cloud-payments', 'fullstack'], row: 0 },

  // Row 1
  { id: 'react', name: 'React 19', subtitle: 'Interactive UI', iconKey: 'react', categories: ['fullstack'], row: 1 },
  { id: 'yoast', name: 'Yoast SEO', subtitle: 'On-Page Architecture', iconKey: 'seo', categories: ['seo', 'wordpress-cms'], row: 1 },
  { id: 'php', name: 'PHP 8.4', subtitle: 'WP Shell & APIs', iconKey: 'php', categories: ['wordpress-cms'], row: 1 },
  { id: 'payoneer', name: 'Payoneer', subtitle: 'Global Payouts', iconKey: 'payoneer', categories: ['cloud-payments'], row: 1 },
  { id: 'tailwind', name: 'Tailwind CSS', subtitle: 'Design Systems', iconKey: 'tailwind', categories: ['fullstack', 'wordpress-cms'], row: 1 },
  { id: 'searchconsole', name: 'Search Console', subtitle: 'Crawl & Canonicals', iconKey: 'searchconsole', categories: ['seo'], row: 1 },

  // Row 2
  { id: 'woocommerce', name: 'WooCommerce', subtitle: 'E-Commerce Stores', iconKey: 'woocommerce', categories: ['wordpress-cms', 'cloud-payments'], row: 2 },
  { id: 'nodejs', name: 'Node.js', subtitle: 'Server & REST APIs', iconKey: 'nodejs', categories: ['fullstack'], row: 2 },
  { id: 'firebase', name: 'Firebase', subtitle: 'Cloud & Realtime', iconKey: 'firebase', categories: ['cloud-payments', 'fullstack'], row: 2 },
  { id: 'cwv', name: 'Core Web Vitals', subtitle: 'Sub-Second TTFB', iconKey: 'cwv', categories: ['seo', 'wordpress-cms'], row: 2 },
  { id: 'postgresql', name: 'PostgreSQL / SQL', subtitle: 'Relational Data', iconKey: 'sql', categories: ['fullstack', 'cloud-payments'], row: 2 },
  { id: 'raast', name: 'Raast & PKR', subtitle: 'JazzCash · Easypaisa', iconKey: 'raast', categories: ['cloud-payments'], row: 2 },

  // Row 3
  { id: 'pdflib', name: 'PDF.js & WASM', subtitle: '43 Client-Side Tools', iconKey: 'wasm', categories: ['fullstack'], row: 3 },
  { id: 'stackcp', name: 'StackCP DNS', subtitle: 'DMARC · DKIM · SPF', iconKey: 'dns', categories: ['cloud-payments', 'wordpress-cms'], row: 3 },
  { id: 'analytics', name: 'Google Analytics', subtitle: 'Conversion Tracking', iconKey: 'analytics', categories: ['seo'], row: 3 },
  { id: 'javascript', name: 'JavaScript ES6+', subtitle: 'Client & Interactive', iconKey: 'javascript', categories: ['fullstack', 'wordpress-cms'], row: 3 },
  { id: 'vite', name: 'Vite & GitHub', subtitle: 'CI/CD & Tooling', iconKey: 'github', categories: ['fullstack', 'cloud-payments'], row: 3 },
  { id: 'figma', name: 'Figma UI/UX', subtitle: 'Responsive Blueprints', iconKey: 'figma', categories: ['fullstack', 'wordpress-cms'], row: 3 },
];

export const SKILL_TAXONOMY = [
  {
    group: 'Core Disciplines',
    items: [
      'Full-Stack Architecture',
      'WordPress Engineering',
      'Technical SEO & Audits',
      'SaaS & Marketplaces',
      'Responsive UI/UX',
      'Performance & CWV',
      'DNS & Email Security',
    ],
  },
  {
    group: 'Programming Languages',
    items: ['TypeScript', 'JavaScript (ES6+)', 'PHP 8', 'HTML5', 'CSS3', 'SQL'],
  },
  {
    group: 'Frameworks & CMS',
    items: ['Next.js 16', 'React 19', 'Tailwind CSS', 'Node.js', 'WordPress', 'WooCommerce', 'Vite', 'REST APIs'],
  },
  {
    group: 'Cloud, Payments & SEO',
    items: [
      'Vercel',
      'Git & GitHub',
      'Stripe Connect',
      'Payoneer',
      'Firebase',
      'Search Console',
      'Google Analytics',
      'Figma',
    ],
  },
];

export const STACK_TREE_LAYERS = [
  {
    layer: 'Layer 01',
    role: 'Application Core',
    items: ['Next.js', 'React', 'TypeScript'],
  },
  {
    layer: 'Layer 02',
    role: 'CMS, Runtime & Styling',
    items: ['WordPress', 'Node.js', 'Tailwind CSS', 'PHP'],
  },
  {
    layer: 'Layer 03',
    role: 'Payments, Data & Edge',
    items: ['Stripe Connect', 'PostgreSQL', 'Firebase', 'REST APIs', 'Vercel'],
  },
  {
    layer: 'Layer 04',
    role: 'Search, Speed & Security',
    items: ['Technical SEO', 'Core Web Vitals', 'WooCommerce', 'StackCP DNS'],
  },
];

export function stepIndex(currentIndex: number, delta: number, length: number): number {
  if (length <= 0) return 0;
  return (((currentIndex + delta) % length) + length) % length;
}

export function isTileHighlighted(tile: TechTile, activeCategory: TechCategoryId): boolean {
  return tile.categories.includes(activeCategory);
}
