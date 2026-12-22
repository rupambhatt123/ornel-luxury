import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type {
  OrnelWebsiteData,
  FooterColumn,
  FooterLinkItem,
  FooterSocialItem,
} from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const footer = websiteData.categories.FashionLuxury.sections.Footer.variants
  .OrnelFooter1 as typeof websiteData.categories.FashionLuxury.sections.Footer.variants.OrnelFooter1 & {
  poweredBy?: {
    label: string;
    name: string;
    href: string;
  };
};

const headingClass =
  "text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-900 sm:text-xs";
const ruleClass = "mt-2 mb-3 block h-px w-9 bg-neutral-400";

function SocialIcon({ platform }: { platform: FooterSocialItem["platform"] }) {
  if (platform === "instagram") {
    return (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  if (platform === "facebook") {
    return (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    );
  }
  if (platform === "youtube") {
    return (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.9 28.9 0 0 0 2 12a28.9 28.9 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.9 28.9 0 0 0 22 12a28.9 28.9 0 0 0-.42-4.81zM10 15.1V8.9l5.2 3.1L10 15.1z" />
      </svg>
    );
  }
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.18-5.01 1.18-5.01s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.42 0 .86-.55 2.15-.83 3.35-.24 1 .5 1.82 1.49 1.82 1.79 0 3.16-1.89 3.16-4.61 0-2.41-1.73-4.1-4.21-4.1-2.87 0-4.55 2.15-4.55 4.37 0 .87.33 1.79.75 2.3.08.1.09.19.07.29-.08.31-.25 1-.28 1.14-.04.19-.15.23-.34.14-1.26-.59-2.05-2.43-2.05-3.91 0-3.18 2.31-6.11 6.67-6.11 3.5 0 6.22 2.49 6.22 5.83 0 3.48-2.19 6.28-5.23 6.28-1.02 0-1.98-.53-2.31-1.16l-.63 2.4c-.23.88-.84 1.98-1.25 2.65.94.29 1.94.45 2.98.45 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-neutral-200/80 bg-[#faf7f5] pb-4 pt-6 text-neutral-800 sm:pb-5 sm:pt-8 lg:pt-10">
      <svg
        aria-hidden="true"
        viewBox="0 0 960 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 right-0 h-28 w-[72%] sm:h-36 lg:w-[55%]"
      >
        <defs>
          <linearGradient id="footerSilkA" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#efe7df" stopOpacity="0.1" />
            <stop offset="0.55" stopColor="#e5d8cb" stopOpacity="0.65" />
            <stop offset="1" stopColor="#dccbc0" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="footerSilkB" x1="0.1" y1="1" x2="0.9" y2="0.1">
            <stop offset="0" stopColor="#f5efe9" stopOpacity="0.2" />
            <stop offset="1" stopColor="#dfd1c4" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <path
          fill="url(#footerSilkA)"
          d="M0 220C110 175 215 130 340 135C465 140 545 170 670 120C780 76 865 32 960 22V220Z"
        />
        <path
          fill="url(#footerSilkB)"
          d="M260 220C390 165 510 155 630 165C750 175 850 110 960 88V220Z"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1520px] px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 pb-5 sm:gap-7 sm:pb-6 lg:grid-cols-[260fr_1fr_980fr] lg:items-start lg:gap-0">
          <div className="lg:pr-6">
            <Link href="/" className="inline-block">
              <img
                src={footer.logo}
                alt={websiteData.common.siteName}
                className="h-16 w-auto object-contain sm:h-20 lg:h-24"
              />
            </Link>
            <p className="mt-2.5 max-w-[280px] text-xs leading-relaxed text-neutral-700 sm:text-[13px]">
              {footer.about}
            </p>
            <div className="mt-3.5 flex items-center gap-2.5">
              {footer.socials.map((item: FooterSocialItem) => (
                <a
                  key={item.platform}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.platform}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-500/80 text-neutral-800 transition-all duration-300 hover:-translate-y-0.5 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                >
                  <SocialIcon platform={item.platform} />
                </a>
              ))}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="hidden h-full min-h-[180px] w-px bg-neutral-300/80 lg:mx-2 lg:block"
          />

          <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4 lg:gap-x-6 lg:pl-8 lg:pt-1">
            {footer.columns.map((col: FooterColumn) => (
              <div key={col.heading}>
                <h3 className={headingClass}>{col.heading}</h3>
                <span className={ruleClass} />
                <ul className="space-y-1.5 sm:space-y-2">
                  {col.links.map((link: FooterLinkItem) => (
                    <li key={link.title}>
                      <Link
                        href={link.path}
                        className="inline-block text-xs text-neutral-800 transition-all duration-300 hover:translate-x-1 hover:text-black sm:text-[13px]"
                      >
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="col-span-2 sm:col-span-1">
              <h3 className={headingClass}>{footer.contactHeading}</h3>
              <span className={ruleClass} />
              <ul className="space-y-2.5 text-xs text-neutral-800 sm:text-[13px]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neutral-800" strokeWidth={1.6} />
                  <span className="leading-snug">
                    {footer.addressLines.map((line: string) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-neutral-800" strokeWidth={1.6} />
                  <a href={`tel:${footer.phone.replace(/\s+/g, "")}`} className="hover:underline">
                    {footer.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-neutral-800" strokeWidth={1.6} />
                  <a href={`mailto:${footer.email}`} className="break-all hover:underline">
                    {footer.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-neutral-300/90 pt-3.5 text-center text-[11px] text-neutral-700 sm:flex-row sm:text-left sm:text-xs">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 sm:justify-start">
            <span>{footer.copyright}</span>
            {footer.poweredBy && (
              <>
                <span className="hidden text-neutral-400 sm:inline">|</span>
                <span>
                  {footer.poweredBy.label}{" "}
                  <a
                    href={footer.poweredBy.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-neutral-900 underline underline-offset-2 transition-colors hover:text-[#8b6b47]"
                  >
                    {footer.poweredBy.name}
                  </a>
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden h-4 w-px bg-neutral-300 sm:inline-block" />
            <span className="uppercase tracking-[0.28em] text-neutral-800">
              {footer.tagline}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
