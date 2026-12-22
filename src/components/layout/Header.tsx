"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData } from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const header =
  websiteData.categories.FashionLuxury.sections.Header.variants.OrnelHeader1;

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const leftNav = header.navLinks.slice(0, 5);
  const rightNav = header.navLinks.slice(5);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200/80 bg-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 lg:grid lg:h-[72px] lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6 lg:px-8">
        <nav
          aria-label="Primary Left"
          className="hidden items-center justify-end gap-5 lg:flex"
        >
          {leftNav.map((item) => {
            const active = pathname === item.path;
            return (
              <div key={item.path} className="group relative">
                <Link
                  href={item.path}
                  className={`inline-flex items-center gap-1 whitespace-nowrap font-[family-name:var(--font-serif)] text-[14px] font-bold tracking-[0.01em] transition-colors ${
                    active
                      ? "border-b border-[#111216] pb-0.5 text-[#111216]"
                      : "text-[#111216] hover:text-neutral-600"
                  }`}
                >
                  {item.title}
                  {item.children && item.children.length > 0 && (
                    <ChevronDown className="h-3.5 w-3.5 stroke-[2.2]" />
                  )}
                </Link>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center justify-center lg:border-x lg:border-neutral-200 lg:px-6">
          <Link href="/" className="flex shrink-0 items-center">
            <img
              src={header.logo}
              alt={websiteData.common.siteName}
              className="h-10 w-auto object-contain lg:h-11"
            />
          </Link>
        </div>

        <div className="hidden items-center justify-start gap-5 lg:flex">
          <nav aria-label="Primary Right" className="flex items-center gap-5">
            {rightNav.map((item) => {
              const active = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`whitespace-nowrap font-[family-name:var(--font-serif)] text-[14px] font-bold tracking-[0.01em] transition-colors ${
                    active
                      ? "border-b border-[#111216] pb-0.5 text-[#111216]"
                      : "text-[#111216] hover:text-neutral-600"
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
          </nav>

          <Link
            href={header.ctaButton.path}
            className="whitespace-nowrap bg-[#262626] px-4 py-2 font-[family-name:var(--font-serif)] text-[13px] font-bold tracking-[0.02em] text-white shadow-[3px_3px_0_0_#d4d4d4] transition-colors hover:bg-[#111216]"
          >
            {header.ctaButton.text}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded border border-neutral-200 text-[#111216] lg:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
