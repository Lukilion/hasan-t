interface TechIconProps {
  iconKey: string;
  className?: string;
}

export function TechIcon({ iconKey, className = 'w-6 h-6' }: TechIconProps) {
  switch (iconKey) {
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8.5 16V8.5L16.8 18.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8.5V13.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'wordpress':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6.2 9.2L9.2 17.4L12 10.2L14.8 17.4L17.8 9.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7.5 10.5H12.5M10 10.5V16.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M16.8 11.4C16.3 10.8 15.5 10.5 14.8 10.5C13.8 10.5 13.2 11.1 13.2 11.9C13.2 12.7 13.9 13.1 15 13.4C16.2 13.7 16.9 14.1 16.9 15.1C16.9 16 16.1 16.6 15 16.6C14 16.6 13.3 16.2 12.9 15.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'stripe':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M3 9.5H21" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 14.5H12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'schema':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M8 6C6.5 6 6 7 6 8.5V10.2C6 11.3 5.2 12 4.2 12C5.2 12 6 12.7 6 13.8V15.5C6 17 6.5 18 8 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M16 6C17.5 6 18 7 18 8.5V10.2C18 11.3 18.8 12 19.8 12C18.8 12 18 12.7 18 13.8V15.5C18 17 17.5 18 16 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="12" r="1.6" fill="currentColor" />
        </svg>
      );
    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 4.5L20.5 19H3.5L12 4.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'seo':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6" stroke="currentColor" strokeWidth="1.6" />
          <path d="M15 15L20 20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M8.5 11.5L10 13L13 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="9.5" ry="6" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7.5 14V10H9.3C10.1 10 10.5 10.5 10.5 11.2C10.5 11.9 10.1 12.4 9.3 12.4H7.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12.5 10V14M15.5 10V14M12.5 12H15.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'payoneer':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M6.5 10.5C7.3 7.5 9.2 6.5 11.8 7.5C13.2 8 14 9.2 15.4 9.5C16.8 9.8 18 9.2 18.8 7.8C18 10.8 16.1 11.8 13.5 10.8C12.1 10.3 11.3 9.1 9.9 8.8C8.5 8.5 7.3 9.1 6.5 10.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M4.5 16C5.3 13 7.2 12 9.8 13C11.2 13.5 12 14.7 13.4 15C14.8 15.3 16 14.7 16.8 13.3C16 16.3 14.1 17.3 11.5 16.3C10.1 15.8 9.3 14.6 7.9 14.3C6.5 14 5.3 14.6 4.5 16Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'searchconsole':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 18V6M4 18H20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M7.5 14.5L11 10.5L14 12.8L18.5 7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'woocommerce':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="5.5" width="17" height="11.5" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8.5 17L7 20L11 17" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M7 9.5L8.5 13.5L10.3 10.5L12 13.5L13.5 9.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="16.5" cy="11.5" r="1.4" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3.5L19.5 7.8V16.2L12 20.5L4.5 16.2V7.8L12 3.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12 8.5V15.5M9 10.2L15 13.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M6.5 17.5L8.2 5.5L12.5 11.2L15.8 7.5L18 17.5L12 20.5L6.5 17.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'cwv':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4.5 16.5A8.5 8.5 0 1 1 19.5 16.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M12 13L16 8.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="13.5" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 6.5V17.5C5 19 8.1 20.2 12 20.2C15.9 20.2 19 19 19 17.5V6.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 12C5 13.5 8.1 14.7 12 14.7C15.9 14.7 19 13.5 19 12" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'raast':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5 8.5H19M15.5 5L19 8.5L15.5 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M19 15.5H5M8.5 12L5 15.5L8.5 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'wasm':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 9.5H16M8 14.5H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="15.8" cy="14.5" r="1.2" fill="currentColor" />
        </svg>
      );
    case 'dns':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3.5L18.5 6.2V11.8C18.5 15.8 15.8 18.8 12 20.5C8.2 18.8 5.5 15.8 5.5 11.8V6.2L12 3.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M9.5 12L11.2 13.7L14.8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'analytics':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="13" width="3.5" height="6.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="10.25" y="9" width="3.5" height="10.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="15.5" y="5" width="3.5" height="14.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10.5 10V15C10.5 16 9.8 16.5 8.8 16.5C8 16.5 7.5 16.1 7.2 15.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16.6 11C16.2 10.4 15.5 10.1 14.8 10.1C13.9 10.1 13.3 10.6 13.3 11.4C13.3 12.2 14 12.5 15 12.8C16 13.1 16.7 13.6 16.7 14.6C16.7 15.6 15.9 16.3 14.7 16.3C13.8 16.3 13.1 15.9 12.7 15.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="7" cy="7" r="2.2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="17" cy="7" r="2.2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="7" cy="17" r="2.2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 9.2V14.8M17 9.2C17 12.5 14 13 7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'figma':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="7" y="4" width="5" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="12" y="4" width="5" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="7" y="9" width="5" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="14.5" cy="11.5" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 16.5C7 15.1 8.1 14 9.5 14H12V16.5C12 17.9 10.9 19 9.5 19C8.1 19 7 17.9 7 16.5Z" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}
