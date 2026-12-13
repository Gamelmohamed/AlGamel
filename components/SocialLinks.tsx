import { COMPANY } from '@/lib/company';

interface SocialLinksProps {
  variant?: 'topbar' | 'footer' | 'contact';
}

const SOCIAL_ITEMS = [
  {
    name: 'LinkedIn',
    href: COMPANY.social.linkedin,
    brandBg: 'bg-[#0A66C2]',
    hoverBg: 'hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:shadow-[#0A66C2]/35',
    ringColor: 'ring-[#0A66C2]/30',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: COMPANY.social.facebook,
    brandBg: 'bg-[#1877F2]',
    hoverBg: 'hover:bg-[#1877F2] hover:border-[#1877F2] hover:shadow-[#1877F2]/35',
    ringColor: 'ring-[#1877F2]/30',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: COMPANY.social.youtube,
    brandBg: 'bg-[#FF0000]',
    hoverBg: 'hover:bg-[#FF0000] hover:border-[#FF0000] hover:shadow-[#FF0000]/35',
    ringColor: 'ring-[#FF0000]/30',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: 'WhatsApp',
    href: COMPANY.whatsappUrl,
    brandBg: 'bg-[#25D366]',
    hoverBg: 'hover:bg-[#25D366] hover:border-[#25D366] hover:shadow-[#25D366]/35',
    ringColor: 'ring-[#25D366]/30',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M12.031 2C6.51 2 2.02 6.49 2.02 12.011c0 1.763.46 3.485 1.335 5.002L2 22l5.125-1.344a9.97 9.97 0 0 0 4.906 1.279h.004c5.52 0 10.01-4.49 10.01-10.011C22.045 6.403 17.552 2 12.031 2zm5.826 14.132c-.246.693-1.44 1.324-1.992 1.404-.508.075-1.153.107-1.863-.119-.43-.137-.983-.32-1.69-.626-2.976-1.284-4.918-4.294-5.066-4.492-.148-.198-1.21-1.611-1.21-3.073s.766-2.181 1.038-2.478c.272-.297.594-.371.792-.371.198 0 .396.002.569.01.182.009.427-.069.668.51.247.594.841 2.054.915 2.202.074.148.124.322.025.52-.099.198-.148.322-.297.495-.148.173-.312.387-.445.52-.149.148-.304.309-.13.606.173.297.769 1.269 1.652 2.056 1.135 1.012 2.092 1.326 2.389 1.474.297.149.47.124.644-.074.173-.198.742-.866.94-1.163.198-.297.396-.248.668-.149.272.099 1.732.817 2.029.965.297.149.495.223.569.347.074.124.074.718-.173 1.411z" />
      </svg>
    ),
  },
];

export default function SocialLinks({ variant = 'footer' }: SocialLinksProps) {
  if (variant === 'topbar') {
    return (
      <div className="flex items-center gap-2">
        {SOCIAL_ITEMS.map((item) => (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.name}
            title={item.name}
            className={`group inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 hover:shadow-md ${item.hoverBg}`}
          >
            {item.icon}
          </a>
        ))}
      </div>
    );
  }

  if (variant === 'contact') {
    return (
      <div className="grid grid-cols-2 gap-2.5">
        {SOCIAL_ITEMS.map((item) => (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex items-center gap-2.5 rounded-xl border border-[#173D2B]/10 bg-[#F5F3EC]/70 px-3.5 py-2.5 text-sm font-semibold text-[#173D2B] transition-all duration-200 hover:-translate-y-0.5 hover:text-white hover:shadow-md ${item.hoverBg}`}
          >
            <span
              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:bg-white/20 ${item.brandBg}`}
            >
              {item.icon}
            </span>
            <span>{item.name}</span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {SOCIAL_ITEMS.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.name}
          title={item.name}
          className={`group inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/35 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-lg ${item.hoverBg}`}
        >
          <span
            className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-white transition-transform duration-200 group-hover:scale-110 group-hover:bg-white/20 ${item.brandBg}`}
          >
            {item.icon}
          </span>
          <span>{item.name}</span>
        </a>
      ))}
    </div>
  );
}
