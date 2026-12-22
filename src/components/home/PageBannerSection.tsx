"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData, PageBreadcrumbItem } from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const banner =
  websiteData.categories.FashionLuxury.sections.PageBanner.variants
    .OrnelPageBanner1;

const ease = [0.22, 1, 0.36, 1] as const;

const rise: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(5px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease },
  },
};

function formatSegment(segment: string): string {
  if (segment === "about") return "About Us";
  if (segment === "mission-vision" || segment === "vision-mission") {
    return "Vision and Mission";
  }
  if (segment === "faqs") return "FAQs";
  if (segment === "why-choose-us") return "Why Choose Us";
  if (segment === "privacy-policy") return "Privacy Policy";
  if (segment === "terms") return "Terms and Conditions";

  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function PageBannerInner({
  title,
  breadcrumbLabel,
  image,
}: {
  title?: string;
  breadcrumbLabel?: string;
  image?: string;
}) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const segments = pathname.split("/").filter(Boolean);
  const autoBreadcrumbs: PageBreadcrumbItem[] = [
    { label: "Home", href: "/" },
    ...segments.map((seg, idx) => {
      const isLast = idx === segments.length - 1;
      const href = `/${segments.slice(0, idx + 1).join("/")}`;
      return {
        label: formatSegment(seg),
        ...(isLast ? {} : { href }),
      };
    }),
  ];

  const breadcrumbs: PageBreadcrumbItem[] = breadcrumbLabel
    ? [{ label: "Home", href: "/" }, { label: breadcrumbLabel }]
    : segments.length > 0
      ? autoBreadcrumbs
      : banner.breadcrumbs;

  const displayTitle =
    title ??
    breadcrumbLabel ??
    (segments.length > 0
      ? formatSegment(segments[segments.length - 1])
      : banner.title);

  const displayImage = image ?? banner.image;

  return (
    <section className="relative flex min-h-[210px] w-full items-center justify-center overflow-hidden bg-[#121315] sm:min-h-[270px] lg:min-h-[340px]">
      <motion.img
        src={displayImage}
        alt={displayTitle}
        initial={reduceMotion ? false : { scale: 1.08, opacity: 0.75 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease }}
        className="absolute inset-0 h-full w-full object-cover object-[50%_20%]"
      />
      <div className="absolute inset-0 bg-black/55" />

      <motion.div
        initial={reduceMotion ? false : "hidden"}
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.12 } },
        }}
        className="relative z-10 px-4 py-10 text-center text-white sm:px-6"
      >
        <motion.nav
          variants={rise}
          aria-label="Breadcrumb"
          className="mb-2 flex flex-wrap items-center justify-center gap-2 font-[family-name:var(--font-sans-accent)] text-xs tracking-[0.06em] text-neutral-200 sm:text-sm"
        >
          {breadcrumbs.map((crumb: PageBreadcrumbItem, idx: number) => (
            <span
              key={`${crumb.label}-${idx}`}
              className="inline-flex items-center gap-2"
            >
              {idx > 0 && <span className="text-neutral-400">/</span>}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="transition-colors hover:text-white"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-medium text-white">{crumb.label}</span>
              )}
            </span>
          ))}
        </motion.nav>

        <motion.h1
          variants={rise}
          className="font-[family-name:var(--font-serif)] text-[clamp(2rem,4.5vw,3.85rem)] font-bold leading-tight tracking-[0.02em] text-white"
        >
          {displayTitle}
        </motion.h1>
      </motion.div>
    </section>
  );
}

export function PageBannerSection(props: {
  title?: string;
  breadcrumbLabel?: string;
  image?: string;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[210px] w-full bg-[#121315] sm:min-h-[270px] lg:min-h-[340px]" />
      }
    >
      <PageBannerInner {...props} />
    </Suspense>
  );
}
