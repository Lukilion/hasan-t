import { FEATURED_PROJECTS } from "@/data/portfolio";

export const SITE_URL = "https://hasan.reliablzz.com";
export const OG_IMAGE_URL = `${SITE_URL}/images/og-preview.jpg`;
export const PORTRAIT_URL = `${SITE_URL}/images/hasan.jpg`;
export const LOGO_URL = `${SITE_URL}/images/reliablz-logo.png`;

export interface FaqItem {
  question: string;
  answer: string;
}

export const PORTFOLIO_FAQS: FaqItem[] = [
  {
    question: "Who is Hasan T. (Hasan Tareen)?",
    answer:
      "Hasan Tareen (Hasan T.) is a Full-Stack Developer, WordPress & Next.js Architect, Technical SEO Specialist, and the Founder & CEO of Reliablz (reliablzz.com). Based in Lahore, Pakistan, he holds Top Rated status with a 100% Job Success Score on Upwork and Level 2 Seller status with a 5.0-star rating across 113+ completed orders on Fiverr.",
  },
  {
    question: "What full-stack development and SEO services does Hasan T. offer?",
    answer:
      "Hasan specializes in custom Next.js, React, and TypeScript web applications; conversion-focused WordPress and WooCommerce development; comprehensive technical and local SEO audits (canonical restructuring, Schema.org JSON-LD, Core Web Vitals, and regional landing page architecture); and two-sided SaaS marketplaces with Stripe Connect, Payoneer, and local payment integrations.",
  },
  {
    question: "Where is Hasan T. based, and which regions does he serve?",
    answer:
      "Hasan T. and Reliablz operate out of Lahore, Punjab, Pakistan (PKT / UTC+5) and work remotely with founders, agencies, and local service businesses across Canada (British Columbia & Alberta), the United States (including Minnesota), the United Kingdom, Europe, and Southeast Asia.",
  },
  {
    question: "What verified client projects and SEO results has Hasan delivered?",
    answer:
      "Verified deliveries include 20+ localized British Columbia landing pages and ongoing WordPress SEO for Glass Project Solutions (glassprojectsolutions.ca), a technical audit and 42+ regional SEO guides for Window Project Solutions (windowprojectsolutions.ca), a 3,028-page technical SEO remediation for USA Excavators and Typhon Machinery, a Next.js + Stripe Checkout booking rebuild for CPR Partner (cprpartner.com), and Fortify Leadership Development (fortifyld.com).",
  },
  {
    question: "What platforms are part of the Reliablz ecosystem led by Hasan T.?",
    answer:
      "As CEO of Reliablz, Hasan architected and operates four connected platforms: the Reliablz digital agency hub (reliablzz.com), the two-sided freelance marketplace (marketplace.reliablzz.com), a privacy-first suite of 43 client-side browser utilities (tools.reliablzz.com), and the centralized Reliablz Brand System CDN (brand.reliablzz.com).",
  },
  {
    question: "How can I hire Hasan T. for a website, SaaS build, or technical SEO audit?",
    answer:
      "You can reach Hasan directly via email at contact@reliablzz.com, submit a project brief through reliablzz.com/contact/, or start a protected contract through his verified Top Rated Upwork profile or Level 2 Fiverr profile (@kashaf_005).",
  },
];

export function buildPortfolioJsonLd() {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const profilePageId = `${SITE_URL}/#profilepage`;
  const orgId = "https://reliablzz.com/#organization";
  const localServiceId = `${SITE_URL}/#service`;
  const breadcrumbId = `${SITE_URL}/#breadcrumb`;
  const projectsListId = `${SITE_URL}/#projects`;
  const faqId = `${SITE_URL}/#faq`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${SITE_URL}/`,
        name: "Hasan T. — Full-Stack Developer & CEO, Reliablz",
        alternateName: "Hasan Tareen Portfolio",
        description:
          "Official portfolio of Hasan Tareen (Hasan T.), Full-Stack Next.js & WordPress Developer, Technical SEO Specialist, and Founder & CEO of Reliablz.",
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: `${SITE_URL}/`,
        name: "Hasan T. (Hasan Tareen) | Full-Stack Developer & CEO, Reliablz",
        description:
          "Verified portfolio, technical SEO case studies, work experience, and direct hiring channels for Hasan Tareen (Hasan T.), CEO of Reliablz.",
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
        },
        breadcrumb: { "@id": breadcrumbId },
        dateCreated: "2026-12-15",
        dateModified: "2026-12-17",
      },
      {
        "@type": "VideoObject",
        "@id": `${SITE_URL}/#intro-video`,
        name: "Hasan T. — Full-Stack Developer, WordPress & Technical SEO Specialist Introduction",
        description:
          "30-second introduction to Hasan Tareen (Hasan T.), Top-Rated Upwork & Level 2 Fiverr Full-Stack Developer, WordPress Engineer, Technical SEO Specialist, and CEO of Reliablz.",
        thumbnailUrl: OG_IMAGE_URL,
        contentUrl: `${SITE_URL}/videos/hasan-intro.mp4`,
        uploadDate: "2026-12-17T00:00:00Z",
        duration: "PT32S",
        creator: { "@id": personId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Reliablz",
            item: "https://reliablzz.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Hasan T. Portfolio",
            item: `${SITE_URL}/`,
          },
        ],
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Hasan Tareen",
        alternateName: ["Hasan T.", "Lukilion", "kashaf_005"],
        url: `${SITE_URL}/`,
        image: {
          "@type": "ImageObject",
          url: PORTRAIT_URL,
          caption: "Hasan Tareen (Hasan T.) — Full-Stack Developer & CEO, Reliablz",
        },
        jobTitle: "Full-Stack Developer & Chief Executive Officer",
        description:
          "Full-Stack Next.js & WordPress Developer, Technical & Local SEO Specialist, and Founder & CEO of Reliablz. Top Rated on Upwork (100% JSS) and Level 2 on Fiverr (5.0-star rating across 113+ orders).",
        email: "mailto:contact@reliablzz.com",
        worksFor: { "@id": orgId },
        founder: { "@id": orgId },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lahore",
          addressRegion: "Punjab",
          addressCountry: "PK",
        },
        homeLocation: {
          "@type": "Place",
          name: "Lahore, Pakistan",
          geo: {
            "@type": "GeoCoordinates",
            latitude: 31.5204,
            longitude: 74.3587,
          },
        },
        knowsLanguage: ["en", "ur"],
        knowsAbout: [
          "Full-Stack Web Development",
          "Next.js",
          "React",
          "TypeScript",
          "WordPress Development",
          "WooCommerce",
          "Technical SEO",
          "Local SEO",
          "Schema.org Structured Data",
          "Core Web Vitals Optimization",
          "Stripe Connect",
          "SaaS Architecture",
          "Freelance Marketplace Engineering",
          "DNS & Email Authentication (SPF, DKIM, DMARC)",
        ],
        award: [
          "Upwork Top Rated Freelancer — 100% Job Success Score",
          "Fiverr Level 2 Seller — 5.0-Star Rating across 113+ Completed Orders",
        ],
        sameAs: [
          "https://github.com/Lukilion",
          "https://www.upwork.com/freelancers/~01d420a534c350aa70",
          "https://www.fiverr.com/kashaf_005",
          "https://www.guru.com/freelancers/hasan-tareen",
          "https://reliablzz.com/",
          "https://marketplace.reliablzz.com/",
          "https://tools.reliablzz.com/",
          "https://brand.reliablzz.com/",
        ],
      },
      {
        "@type": "Organization",
        "@id": orgId,
        name: "Reliablz",
        url: "https://reliablzz.com/",
        logo: {
          "@type": "ImageObject",
          url: LOGO_URL,
        },
        slogan: "Bringing Visions to Life!",
        founder: { "@id": personId },
        email: "mailto:contact@reliablzz.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lahore",
          addressRegion: "Punjab",
          addressCountry: "PK",
        },
        sameAs: [
          "https://reliablzz.com/",
          "https://marketplace.reliablzz.com/",
          "https://tools.reliablzz.com/",
          "https://brand.reliablzz.com/",
          "https://github.com/Lukilion",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": localServiceId,
        name: "Hasan T. — Full-Stack Web Development & Technical SEO (Reliablz)",
        url: `${SITE_URL}/`,
        image: OG_IMAGE_URL,
        logo: LOGO_URL,
        email: "contact@reliablzz.com",
        priceRange: "$$",
        founder: { "@id": personId },
        parentOrganization: { "@id": orgId },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lahore",
          addressRegion: "Punjab",
          addressCountry: "PK",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 31.5204,
          longitude: 74.3587,
        },
        areaServed: [
          { "@type": "City", name: "Lahore" },
          { "@type": "Country", name: "Pakistan" },
          { "@type": "Country", name: "Canada" },
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "AdministrativeArea", name: "British Columbia" },
          { "@type": "AdministrativeArea", name: "Alberta" },
          { "@type": "AdministrativeArea", name: "Minnesota" },
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
            ],
            opens: "09:00",
            closes: "17:00",
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Full-Stack Web Engineering & SEO Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Full-Stack Next.js, React & TypeScript Development",
                description:
                  "Custom SaaS applications, two-sided marketplaces, Stripe Connect & Payoneer checkout integrations, and Vercel edge deployments.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "WordPress & WooCommerce Custom Engineering",
                description:
                  "Custom plugins, high-converting regional landing page systems, speed optimization, and ongoing site maintenance.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Technical, On-Page & Local SEO Audits",
                description:
                  "Large-scale canonical & metadata remediation, Schema.org JSON-LD implementation, Core Web Vitals tuning, and multi-city local SEO.",
              },
            },
          ],
        },
      },
      {
        "@type": "ItemList",
        "@id": projectsListId,
        name: "Featured Web Development & Technical SEO Portfolio by Hasan T.",
        numberOfItems: FEATURED_PROJECTS.length,
        itemListElement: FEATURED_PROJECTS.map((project, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.tagline,
            url: project.liveUrl || `${SITE_URL}/#projects`,
            creator: { "@id": personId },
            keywords: project.technologies.map((t) => t.name).join(", "),
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        mainEntity: PORTFOLIO_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
