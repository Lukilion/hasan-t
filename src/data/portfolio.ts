import {
  AchievementCardData,
  ExperienceEntry,
  PortfolioProject,
  TechItem,
} from "./types";

const SI = (slug: string, hex?: string) =>
  hex
    ? `https://cdn.simpleicons.org/${slug}/${hex.replace("#", "")}`
    : `https://cdn.simpleicons.org/${slug}`;

const FAV = (domain: string) =>
  `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;

export const FEATURED_PROJECTS: PortfolioProject[] = [
  {
    id: "glass-project-solutions",
    title: "Glass Project Solutions",
    client: "Mr. Harrison Pyykko · Glass Project Solutions Ltd.",
    platform: "Fiverr & Upwork",
    location: "British Columbia & Alberta, Canada",
    tagline:
      "Commercial & architectural glazing platform featuring 20+ localized city landing pages, custom /railing/ blueprint templates, and technical SEO architecture.",
    description:
      "Long-term full-stack WordPress development and local SEO growth partnership for Glass Project Solutions Ltd. Engineered high-converting service pages modeled on the /railing/ layout across Kelowna, West Kelowna, Summerland, Penticton & Vernon, integrated site-wide menu navigation, implemented schema markup, and optimized rankings across BC & Alberta.",
    highlights: [
      "20+ City Landing Pages (BC)",
      "Custom /railing/ Blueprint",
      "Schema & Yoast SEO Optimization",
      "Ongoing Maintenance Partner",
    ],
    accent: "#FFA012",
    dateRange: "Jan 2025 – Present",
    duration: "Ongoing Multi-Milestone Partnership",
    liveUrl: "https://www.glassprojectsolutions.ca/",
    liveDomain: "glassprojectsolutions.ca",
    iconUrl: FAV("glassprojectsolutions.ca"),
    rating: "5.0",
    clientQuote:
      "Best Freelancer For Content Writing On Upwork. Outstanding Stuff from him and his team.",
    resources: [
      {
        label: "Glass Project Solutions",
        href: "https://www.glassprojectsolutions.ca/",
        icon: FAV("glassprojectsolutions.ca"),
      },
      {
        label: "Railing Showcase Page",
        href: "https://www.glassprojectsolutions.ca/railing/",
        icon: SI("wordpress", "21759B"),
      },
    ],
    technologies: [
      { name: "WordPress", icon: SI("wordpress", "21759B"), color: "#21759B" },
      { name: "Technical SEO", icon: SI("googlesearchconsole", "34A853"), color: "#34A853" },
      { name: "Schema Markup", icon: SI("json", "FFA012"), color: "#FFA012" },
      { name: "Yoast SEO", icon: SI("yoast", "A4286A"), color: "#A4286A" },
      { name: "HTML5 & CSS3", icon: SI("html5", "E34F26"), color: "#E34F26" },
    ],
  },
  {
    id: "window-project-solutions",
    title: "Window Project Solutions",
    client: "Mr. Harrison Pyykko · Glass Project Solutions Ltd.",
    platform: "Fiverr & Upwork",
    location: "British Columbia & Alberta, Canada",
    tagline:
      "Multi-family window & door packages platform with comprehensive technical SEO audit, canonical tag re-engineering, and 42+ published regional SEO guides.",
    description:
      "Executed a full technical site audit, canonical URL restructuring, internal linking architecture, and ongoing WordPress content engineering for Window Project Solutions. Delivered 42+ long-form, green-light SEO articles and service pages targeting multi-family residential and commercial window installations across Western Canada.",
    highlights: [
      "Comprehensive Technical Audit",
      "42+ SEO Articles Published",
      "Canonical Tag Re-Engineering",
      "Multi-Family BC & Alberta SEO",
    ],
    accent: "#14B8A6",
    dateRange: "Mar 2025 – Present",
    duration: "Ongoing Multi-Milestone Partnership",
    liveUrl: "https://www.windowprojectsolutions.ca/",
    liveDomain: "windowprojectsolutions.ca",
    iconUrl: FAV("windowprojectsolutions.ca"),
    rating: "5.0",
    clientQuote:
      "Very Good Writing Skills. Thanks To Hasan And His Team For Writing Blog Content For Us.",
    resources: [
      {
        label: "Window Project Solutions",
        href: "https://www.windowprojectsolutions.ca/",
        icon: FAV("windowprojectsolutions.ca"),
      },
    ],
    technologies: [
      { name: "WordPress", icon: SI("wordpress", "21759B"), color: "#21759B" },
      { name: "Site Audit & Canonicals", icon: SI("googlesearchconsole", "34A853"), color: "#34A853" },
      { name: "Core Web Vitals", icon: SI("speedtest", "14B8A6"), color: "#14B8A6" },
      { name: "Yoast SEO", icon: SI("yoast", "A4286A"), color: "#A4286A" },
      { name: "On-Page SEO", icon: SI("google", "4285F4"), color: "#4285F4" },
    ],
  },
  {
    id: "khmerdeals-typhon-usaexcavators",
    title: "USA Excavators & Typhon Machinery",
    client: "Mr. Tan · Khmerdeals",
    platform: "Fiverr",
    location: "Heavy Equipment & E-Commerce",
    tagline:
      "Dual heavy-machinery WordPress maintenance, 49+ published equipment articles, and a 3,028-page technical SEO audit & remediation roadmap.",
    description:
      "Managed and maintained two heavy-equipment e-commerce & content sites (USA Excavators & Typhon Machinery). Executed deep technical SEO audits resolving missing H1 tags, duplicate meta descriptions across 610 pages, 3,028 title tags, 450 thin pages, caching/speed bottlenecks, and 7 blocked crawl paths alongside scheduled WordPress publishing.",
    highlights: [
      "3,028 Title Tags Audited",
      "610 Duplicate Metas Mapped",
      "49+ Equipment Guides Live",
      "Dual-Site WP Maintenance",
    ],
    accent: "#22C55E",
    dateRange: "Sep 12, 2024 – Dec 11, 2024",
    duration: "3 Months · Dual-Site Retainer",
    liveUrl: "https://typhonmachinery.com/",
    liveDomain: "typhonmachinery.com",
    iconUrl: FAV("typhonmachinery.com"),
    rating: "5.0",
    resources: [
      {
        label: "Typhon Machinery",
        href: "https://typhonmachinery.com/",
        icon: FAV("typhonmachinery.com"),
      },
      {
        label: "USA Excavators",
        href: "https://usaexcavators.com/",
        icon: FAV("usaexcavators.com"),
      },
      {
        label: "Published Guide Sample",
        href: "https://usaexcavators.com/how-to-attach-a-hydraulic-auger-to-your-skid-steer-loader/",
        icon: SI("wordpress", "22C55E"),
      },
    ],
    technologies: [
      { name: "WordPress CMS", icon: SI("wordpress", "21759B"), color: "#21759B" },
      { name: "SEO Audits", icon: SI("googlesearchconsole", "34A853"), color: "#34A853" },
      { name: "Google Analytics", icon: SI("googleanalytics", "F9AB00"), color: "#F9AB00" },
      { name: "Speed & Caching", icon: SI("speedtest", "22C55E"), color: "#22C55E" },
      { name: "On-Page SEO", icon: SI("google", "4285F4"), color: "#4285F4" },
    ],
  },
  {
    id: "mark-nyemah-cprpartner",
    title: "CPR Partner",
    client: "Mark Nyemah II",
    platform: "Fiverr & Upwork",
    location: "Brooklyn Center & Brooklyn Park, MN · USA",
    tagline:
      "American Heart Association CPR, BLS, First Aid & AED training platform — live WordPress site plus a modern Next.js & Stripe Checkout booking application.",
    description:
      "Built and modernized CPR Partner (cprpartner.com) alongside its next-generation Next.js + Stripe Checkout web app (stage-cprpartner.vercel.app) for Mark Nyemah II in Minnesota. Engineered instant online class enrollment, automated registration workflows, same-day 2-year AHA eCard delivery positioning, and local Minnesota SEO.",
    highlights: [
      "Live AHA CPR & BLS Booking",
      "Next.js + Stripe Checkout App",
      "Same-Day 2-Yr eCard Flow",
      "Local MN Search Optimization",
    ],
    accent: "#3B82F6",
    dateRange: "2024 – 2026",
    duration: "WordPress + Next.js Rebuild",
    liveUrl: "https://cprpartner.com/",
    liveDomain: "cprpartner.com",
    iconUrl: FAV("cprpartner.com"),
    rating: "5.0",
    clientQuote:
      "Hired to do some website work, Did an outstanding job.",
    resources: [
      {
        label: "CPR Partner (Live)",
        href: "https://cprpartner.com/",
        icon: FAV("cprpartner.com"),
      },
      {
        label: "CPR Partner Next.js App",
        href: "https://stage-cprpartner.vercel.app/",
        icon: SI("vercel", "FFFFFF"),
      },
    ],
    technologies: [
      { name: "Next.js", icon: SI("nextdotjs", "FFFFFF"), color: "#E5E7EB" },
      { name: "Stripe Checkout", icon: SI("stripe", "635BFF"), color: "#635BFF" },
      { name: "WordPress", icon: SI("wordpress", "21759B"), color: "#21759B" },
      { name: "TypeScript", icon: SI("typescript", "3178C6"), color: "#3178C6" },
      { name: "Tailwind CSS", icon: SI("tailwindcss", "38BDF8"), color: "#38BDF8" },
      { name: "Vercel", icon: SI("vercel", "FFFFFF"), color: "#E5E7EB" },
    ],
  },
  {
    id: "mark-nyemah-fortifyld",
    title: "Fortify Leadership Development",
    client: "Mark Nyemah II",
    platform: "Fiverr & Upwork",
    location: "United States · Leadership & Coaching",
    tagline:
      "Executive leadership coaching & personal development web platform engineered on WordPress with clear membership positioning and conversion-focused architecture.",
    description:
      "Designed and developed the Fortify Leadership Development web platform (fortifyld.com) for Mark Nyemah II. Structured responsive landing pages, program enrollment journeys, brand styling, and fast WordPress hosting configuration tailored for executive and community leadership development.",
    highlights: [
      "Leadership & Coaching Platform",
      "Responsive WordPress Build",
      "Conversion-Focused UX",
      "Clean Brand Architecture",
    ],
    accent: "#EC4899",
    dateRange: "2024 – 2026",
    duration: "Full Website Delivery",
    liveUrl: "https://fortifyld.com/",
    liveDomain: "fortifyld.com",
    iconUrl: SI("wordpress", "EC4899"),
    rating: "5.0",
    resources: [
      {
        label: "Fortify Leadership Dev",
        href: "https://fortifyld.com/",
        icon: SI("wordpress", "EC4899"),
      },
    ],
    technologies: [
      { name: "WordPress", icon: SI("wordpress", "21759B"), color: "#21759B" },
      { name: "HTML5 & CSS3", icon: SI("html5", "E34F26"), color: "#E34F26" },
      { name: "JavaScript", icon: SI("javascript", "F7DF1E"), color: "#F7DF1E" },
      { name: "Responsive UI/UX", icon: SI("figma", "EC4899"), color: "#EC4899" },
      { name: "On-Page SEO", icon: SI("googlesearchconsole", "34A853"), color: "#34A853" },
    ],
  },
  {
    id: "reliablzz-marketplace",
    title: "Reliablzz Marketplace",
    client: "Reliablz Flagship Product",
    platform: "Reliablz Flagship",
    location: "Global SaaS · Vercel Edge",
    tagline:
      "Full-stack two-sided freelance services marketplace with 3-tier gigs, protected order rooms, custom offers, Stripe Connect Express, Payoneer & local PKR bank payouts.",
    description:
      "Architected and shipped Reliablz's proprietary Next.js 16 + TypeScript freelance marketplace featuring buyer & seller studio switching, 6-step gig builder, real-time inbox & custom offers, Stripe Connect Express integration, Payoneer Global Receiving Account configuration, and JazzCash / Easypaisa / SadaPay / NayaPay / Raast IBAN payouts.",
    highlights: [
      "Next.js 16 App Router",
      "Stripe Connect + Payoneer",
      "JazzCash / Easypaisa / Raast",
      "Buyer & Seller Studio",
    ],
    accent: "#A855F7",
    dateRange: "2026 – Present",
    duration: "Active Production Platform",
    liveUrl: "https://marketplace.reliablzz.com/",
    liveDomain: "marketplace.reliablzz.com",
    iconUrl: "/images/reliablz-logo.png",
    resources: [
      {
        label: "Live Marketplace",
        href: "https://marketplace.reliablzz.com/",
        icon: SI("vercel", "FFFFFF"),
      },
      {
        label: "How It Works",
        href: "https://marketplace.reliablzz.com/how-it-works",
        icon: SI("nextdotjs", "A855F7"),
      },
    ],
    technologies: [
      { name: "Next.js 16", icon: SI("nextdotjs", "FFFFFF"), color: "#E5E7EB" },
      { name: "TypeScript", icon: SI("typescript", "3178C6"), color: "#3178C6" },
      { name: "Tailwind CSS", icon: SI("tailwindcss", "38BDF8"), color: "#38BDF8" },
      { name: "Stripe Connect", icon: SI("stripe", "635BFF"), color: "#635BFF" },
      { name: "Payoneer", icon: SI("payoneer", "FF4800"), color: "#FF4800" },
      { name: "Vercel", icon: SI("vercel", "FFFFFF"), color: "#E5E7EB" },
    ],
  },
  {
    id: "reliablz-tools-suite",
    title: "Reliablz Tools (43-Tool Suite)",
    client: "Reliablz Flagship Product",
    platform: "Reliablz Flagship",
    location: "Privacy-First Client-Side Web App",
    tagline:
      "43 browser-native PDF, Image, OCR, QR, Calculator & Freelance utilities with zero server uploads and 15-minute local IndexedDB download caching.",
    description:
      "Built a comprehensive, ad-free suite of 43 privacy-first browser utilities covering PDF merge/split/compress/convert (pdf-lib + self-hosted PDF.js worker), high-DPI image/SVG/GIF conversion, Tesseract WASM OCR in 13+ languages, live world currency rates, invoice generation, and developer/SEO utilities.",
    highlights: [
      "43 Client-Side Tools",
      "Zero Server File Uploads",
      "PDF.js + Tesseract WASM OCR",
      "15-Min IndexedDB Caching",
    ],
    accent: "#14B8A6",
    dateRange: "Dec 2026 – Present",
    duration: "Active Production Suite",
    liveUrl: "https://tools.reliablzz.com/",
    liveDomain: "tools.reliablzz.com",
    iconUrl: "/images/reliablz-logo.png",
    resources: [
      {
        label: "Live Tools Suite",
        href: "https://tools.reliablzz.com/",
        icon: SI("vercel", "14B8A6"),
      },
    ],
    technologies: [
      { name: "Next.js 16", icon: SI("nextdotjs", "FFFFFF"), color: "#E5E7EB" },
      { name: "React 19", icon: SI("react", "61DAFB"), color: "#61DAFB" },
      { name: "TypeScript", icon: SI("typescript", "3178C6"), color: "#3178C6" },
      { name: "Tailwind CSS", icon: SI("tailwindcss", "38BDF8"), color: "#38BDF8" },
      { name: "PDF.js / pdf-lib", icon: SI("readthedocs", "EC1C24"), color: "#EC1C24" },
    ],
  },
  {
    id: "reliablz-agency-platform",
    title: "Reliablz Digital Agency Hub",
    client: "Reliablz Official Agency",
    platform: "Reliablz Flagship",
    location: "Lahore, Pakistan · Global Clients",
    tagline:
      "Custom WordPress shell plugin (reliablz-shell v2.2.0), Quotify interactive quote calculator, StackCache CDN, and hardened DMARC/DKIM/SPF email infrastructure.",
    description:
      "Engineered the flagship agency platform for Reliablz with a custom lightweight WordPress shell plugin, interactive multi-service Quotify pricing calculator, team & portfolio architecture, and full StackCP CDN/DNS authentication.",
    highlights: [
      "Custom WP Shell Plugin",
      "Quotify Quote Calculator",
      "DMARC + DKIM + SPF Secured",
      "Sub-Second Cached TTFB",
    ],
    accent: "#F59E0B",
    dateRange: "2024 – Present",
    duration: "2+ Years Active",
    liveUrl: "https://reliablzz.com/",
    liveDomain: "reliablzz.com",
    iconUrl: "/images/reliablz-logo.png",
    resources: [
      {
        label: "Live Agency Site",
        href: "https://reliablzz.com/",
        icon: FAV("reliablzz.com"),
      },
      {
        label: "Brand System CDN",
        href: "https://brand.reliablzz.com/",
        icon: SI("figma", "EC4899"),
      },
    ],
    technologies: [
      { name: "WordPress", icon: SI("wordpress", "21759B"), color: "#21759B" },
      { name: "PHP 8.4", icon: SI("php", "777BB4"), color: "#777BB4" },
      { name: "JavaScript", icon: SI("javascript", "F7DF1E"), color: "#F7DF1E" },
      { name: "Custom CSS", icon: SI("css", "3B82F6"), color: "#3B82F6" },
      { name: "StackCache CDN", icon: SI("cloudflare", "F38020"), color: "#F38020" },
    ],
  },
  {
    id: "sila-bos-orderla",
    title: "Sila Business OS & OrderLA",
    client: "Sila Business Management",
    platform: "Reliablz Flagship",
    location: "SaaS & Reseller Ordering Suite",
    tagline:
      "Full-stack wholesale operating system (Sila BOS) and dedicated reseller ordering platform (OrderLA) engineered in TypeScript & React.",
    description:
      "Designed and developed two companion business management applications: Sila BOS Wholesale Operating System (deployed live on Vercel) and OrderLA-App to streamline reseller order intake, tracking, and fulfillment workflows.",
    highlights: [
      "Wholesale Operating System",
      "Reseller Ordering Engine",
      "Full TypeScript Stack",
      "Vercel Production Deploy",
    ],
    accent: "#60A5FA",
    dateRange: "Aug 2026 – Sep 2026",
    duration: "2 Months",
    liveUrl: "https://sila-bos-repo.vercel.app/",
    liveDomain: "sila-bos-repo.vercel.app",
    iconUrl: SI("typescript", "60A5FA"),
    resources: [
      {
        label: "Sila BOS Live",
        href: "https://sila-bos-repo.vercel.app/",
        icon: SI("vercel", "FFFFFF"),
      },
    ],
    technologies: [
      { name: "TypeScript", icon: SI("typescript", "3178C6"), color: "#3178C6" },
      { name: "React", icon: SI("react", "61DAFB"), color: "#61DAFB" },
      { name: "Tailwind CSS", icon: SI("tailwindcss", "38BDF8"), color: "#38BDF8" },
      { name: "Firebase", icon: SI("firebase", "FFCA28"), color: "#FFCA28" },
      { name: "Vercel", icon: SI("vercel", "FFFFFF"), color: "#E5E7EB" },
    ],
  },
];

export const TOP_ACHIEVEMENTS: AchievementCardData[] = [
  {
    category: "UPWORK STATUS",
    metric: "TOP RATED",
    description:
      "Recognized in the top tier of global Upwork talent with 100% Job Success across multi-milestone web & SEO contracts.",
    accent: "#14A800",
    icon: SI("upwork", "14A800"),
    backSymbol: "U",
  },
  {
    category: "FIVERR LEVEL 2",
    metric: "113+ ORDERS",
    description:
      "Maintained a spotless 5.0-star rating across 113+ completed deliveries for Fiverr Pro & Select clients worldwide.",
    accent: "#1DBF73",
    icon: SI("fiverr", "1DBF73"),
    backSymbol: "5★",
  },
  {
    category: "UPWORK RELIABILITY",
    metric: "100% JSS",
    description:
      "100% Job Success Score backed by long-term repeat clients like Glass Project Solutions Ltd. across Canada.",
    accent: "#FFA012",
    icon: SI("checkmk", "FFA012"),
    backSymbol: "100",
  },
  {
    category: "TECHNICAL SEO SCALE",
    metric: "3,028+ PAGES",
    description:
      "Audited and optimized thousands of title tags, duplicate metas, canonical links, and Core Web Vitals for industrial & home-service brands.",
    accent: "#3B82F6",
    icon: SI("googlesearchconsole", "3B82F6"),
    backSymbol: "SEO",
  },
  {
    category: "RELIABLZ ECOSYSTEM",
    metric: "43+ TOOLS",
    description:
      "Architected and launched a 43-tool client-side web utility suite alongside a two-sided marketplace and agency hub.",
    accent: "#A855F7",
    icon: SI("nextdotjs", "A855F7"),
    backSymbol: "43",
  },
  {
    category: "CLIENT RETENTION",
    metric: "18+ ORDERS",
    description:
      "Single-client repeat partnerships spanning 18+ consecutive deliveries & ongoing web maintenance across Canada and the US.",
    accent: "#EC4899",
    icon: SI("starship", "EC4899"),
    backSymbol: "★",
  },
];

export const BOTTOM_ACHIEVEMENTS: AchievementCardData[] = [
  {
    category: "MULTI-GATEWAY FINTECH",
    metric: "8+ RAILS",
    description:
      "Integrated Stripe Connect, Payoneer, JazzCash, Easypaisa, SadaPay, NayaPay, Raast IBFT, and wire payouts.",
    accent: "#F59E0B",
    icon: SI("stripe", "F59E0B"),
    backSymbol: "$",
  },
  {
    category: "EXPRESS DELIVERY",
    metric: "24-HR SHIP",
    description:
      "Delivered complete multi-gigabyte website replications and DNS handovers in under 24 hours with 5.0★ feedback.",
    accent: "#14B8A6",
    icon: SI("speedtest", "14B8A6"),
    backSymbol: "24H",
  },
  {
    category: "GLOBAL REACH",
    metric: "4+ REGIONS",
    description:
      "Trusted by founders and enterprises across Canada, the United States, Europe (UK/Greece), and Southeast Asia.",
    accent: "#60A5FA",
    icon: SI("cloudflare", "60A5FA"),
    backSymbol: "🌐",
  },
];

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: "ceo-reliablz",
    role: "Founder, CEO & Lead Full-Stack Architect",
    organization: "Reliablz Digital Studio (reliablzz.com)",
    dateRange: "2024 – Present",
    duration: "2+ Years",
    mode: "Lahore, PK · Global Remote",
    accent: "#FFA012",
    intro:
      "Leading engineering, product strategy, and client delivery for Reliablz — building custom full-stack web apps, WordPress systems, and technical SEO growth engines.",
    bullets: [
      "Architected the Reliablz 4-domain ecosystem: agency hub (reliablzz.com), two-sided freelance marketplace (marketplace.reliablzz.com), 43-tool privacy suite (tools.reliablzz.com), and centralized Brand System CDN (brand.reliablzz.com).",
      "Engineered custom WordPress plugins (reliablz-shell v2.2.0, Quotify Quote Builder) and hardened StackCP DNS/email security with SPF, DKIM, and DMARC.",
      "Directed cross-functional web development, UI/UX, video, presentation, and SEO delivery teams for global clients in Canada, USA, UK, Greece, and Southeast Asia.",
    ],
    proofLinks: [
      { label: "Reliablz Agency", href: "https://reliablzz.com/" },
      { label: "Marketplace", href: "https://marketplace.reliablzz.com/" },
      { label: "43 Browser Tools", href: "https://tools.reliablzz.com/" },
      { label: "GitHub (@Lukilion)", href: "https://github.com/Lukilion" },
    ],
    technologies: [
      { name: "Next.js", icon: SI("nextdotjs", "FFFFFF"), color: "#E5E7EB" },
      { name: "TypeScript", icon: SI("typescript", "3178C6"), color: "#3178C6" },
      { name: "React", icon: SI("react", "61DAFB"), color: "#61DAFB" },
      { name: "WordPress / PHP", icon: SI("wordpress", "21759B"), color: "#21759B" },
      { name: "Stripe Connect", icon: SI("stripe", "635BFF"), color: "#635BFF" },
      { name: "Vercel", icon: SI("vercel", "FFFFFF"), color: "#E5E7EB" },
    ],
  },
  {
    id: "web-dev-seo-gps",
    role: "Web Developer & Technical SEO Specialist",
    organization: "Glass Project Solutions Ltd. (Canada · Freelance)",
    dateRange: "Jan 2025 – Present",
    duration: "1+ Year (Ongoing)",
    mode: "Remote · Upwork & Fiverr",
    accent: "#22C55E",
    intro:
      "Dedicated WordPress developer and SEO lead for Mr. Harrison Pyykko across both Glass Project Solutions and Window Project Solutions.",
    bullets: [
      "Built 20+ city-specific service pages (Kelowna, West Kelowna, Summerland, Penticton, Vernon) modeled on the high-converting /railing/ template.",
      "Executed comprehensive site audits fixing canonical tag conflicts, heading hierarchies, schema markup, and internal menu hyperlink integration.",
      "Published and Yoast-optimized 42+ long-form local SEO articles driving regional search visibility across British Columbia & Alberta.",
    ],
    proofLinks: [
      { label: "glassprojectsolutions.ca", href: "https://www.glassprojectsolutions.ca/" },
      { label: "windowprojectsolutions.ca", href: "https://www.windowprojectsolutions.ca/" },
      { label: "Upwork Profile", href: "https://www.upwork.com/freelancers/~01d420a534c350aa70" },
    ],
    technologies: [
      { name: "WordPress", icon: SI("wordpress", "21759B"), color: "#21759B" },
      { name: "Technical SEO", icon: SI("googlesearchconsole", "34A853"), color: "#34A853" },
      { name: "Yoast SEO", icon: SI("yoast", "A4286A"), color: "#A4286A" },
      { name: "Local SEO", icon: SI("google", "4285F4"), color: "#4285F4" },
    ],
  },
  {
    id: "freelance-fiverr-upwork",
    role: "Top-Rated Full-Stack & WordPress Consultant",
    organization: "Upwork (Top Rated) & Fiverr (Level 2 · @kashaf_005)",
    dateRange: "2023 – Present",
    duration: "3+ Years · 113+ Orders",
    mode: "Global Remote",
    accent: "#3B82F6",
    intro:
      "Delivering end-to-end web development, site migrations, technical SEO audits, and WordPress maintenance for global clients.",
    bullets: [
      "Maintained dual industrial equipment websites (usaexcavators.com & typhonmachinery.com) for Mr. Tan (Khmerdeals), auditing 3,028+ title tags and 610 meta descriptions.",
      "Built and modernized Mark Nyemah II's multi-brand US web platforms — CPR Partner (cprpartner.com + Next.js Stripe Checkout app at stage-cprpartner.vercel.app) and Fortify Leadership Development (fortifyld.com).",
      "Earned 100% Job Success on Upwork and 5.0★ rating across 113+ completed orders on Fiverr.",
    ],
    proofLinks: [
      { label: "Fiverr (@kashaf_005)", href: "https://www.fiverr.com/kashaf_005" },
      { label: "Upwork (Top Rated)", href: "https://www.upwork.com/freelancers/~01d420a534c350aa70" },
      { label: "Guru Profile", href: "https://www.guru.com/freelancers/hasan-tareen" },
    ],
    technologies: [
      { name: "Next.js", icon: SI("nextdotjs", "FFFFFF"), color: "#E5E7EB" },
      { name: "WordPress", icon: SI("wordpress", "21759B"), color: "#21759B" },
      { name: "JavaScript", icon: SI("javascript", "F7DF1E"), color: "#F7DF1E" },
      { name: "Google Analytics", icon: SI("googleanalytics", "F9AB00"), color: "#F9AB00" },
      { name: "Namecheap", icon: SI("namecheap", "DE3723"), color: "#DE3723" },
    ],
  },
];

export const CORE_SKILLS: TechItem[] = [
  { name: "Full-Stack Architecture", icon: SI("nextdotjs", "FFA012"), color: "#FFA012" },
  { name: "WordPress Engineering", icon: SI("wordpress", "3B82F6"), color: "#3B82F6" },
  { name: "Technical SEO & Audits", icon: SI("googlesearchconsole", "22C55E"), color: "#22C55E" },
  { name: "SaaS & Marketplaces", icon: SI("stripe", "A855F7"), color: "#A855F7" },
  { name: "Responsive UI/UX", icon: SI("tailwindcss", "38BDF8"), color: "#38BDF8" },
  { name: "Performance & CWV", icon: SI("speedtest", "F59E0B"), color: "#F59E0B" },
  { name: "DNS & Email Security", icon: SI("cloudflare", "F38020"), color: "#F38020" },
];

export const LANGUAGES_SKILLS: TechItem[] = [
  { name: "TypeScript", icon: SI("typescript", "3178C6"), color: "#3178C6" },
  { name: "JavaScript (ES6+)", icon: SI("javascript", "F7DF1E"), color: "#F7DF1E" },
  { name: "PHP 8", icon: SI("php", "777BB4"), color: "#777BB4" },
  { name: "HTML5", icon: SI("html5", "E34F26"), color: "#E34F26" },
  { name: "CSS3", icon: SI("css", "3B82F6"), color: "#3B82F6" },
  { name: "SQL", icon: SI("postgresql", "4169E1"), color: "#4169E1" },
];

export const FRAMEWORKS_SKILLS: TechItem[] = [
  { name: "Next.js 16", icon: SI("nextdotjs", "FFFFFF"), color: "#E5E7EB" },
  { name: "React 19", icon: SI("react", "61DAFB"), color: "#61DAFB" },
  { name: "Tailwind CSS", icon: SI("tailwindcss", "38BDF8"), color: "#38BDF8" },
  { name: "Node.js", icon: SI("nodedotjs", "5FA04E"), color: "#5FA04E" },
  { name: "WordPress", icon: SI("wordpress", "21759B"), color: "#21759B" },
  { name: "WooCommerce", icon: SI("woocommerce", "96588A"), color: "#96588A" },
  { name: "Vite", icon: SI("vite", "646CFF"), color: "#646CFF" },
  { name: "REST APIs", icon: SI("openapiinitiative", "6BA539"), color: "#6BA539" },
];

export const TOOLS_SKILLS: TechItem[] = [
  { name: "Vercel", icon: SI("vercel", "FFFFFF"), color: "#E5E7EB" },
  { name: "Git & GitHub", icon: SI("github", "E8EDF2"), color: "#E8EDF2" },
  { name: "Stripe Connect", icon: SI("stripe", "635BFF"), color: "#635BFF" },
  { name: "Payoneer", icon: SI("payoneer", "FF4800"), color: "#FF4800" },
  { name: "Firebase", icon: SI("firebase", "FFCA28"), color: "#FFCA28" },
  { name: "Search Console", icon: SI("googlesearchconsole", "34A853"), color: "#34A853" },
  { name: "Google Analytics", icon: SI("googleanalytics", "F9AB00"), color: "#F9AB00" },
  { name: "Figma", icon: SI("figma", "F24E1E"), color: "#F24E1E" },
];
