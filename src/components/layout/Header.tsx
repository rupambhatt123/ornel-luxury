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
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(
    null
  );

  const leftNav = header.navLinks.slice(0, 5);
  const rightNav = header.navLinks.slice(5);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200/80 bg-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 lg:grid lg:h-[72px] lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6 lg:px-8">
        <nav
          aria-label="Primary Left"
          className="hidden items-center justify-end gap-6 lg:flex"
        >
          {leftNav.map((item) => {
            const active = pathname === item.path;
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isOpen = openDropdown === item.path;

            return (
              <div
                key={item.path}
                className="relative"
                onMouseEnter={() => hasChildren && setOpenDropdown(item.path)}
                onMouseLeave={() => hasChildren && setOpenDropdown(null)}
              >
                <div className="inline-flex items-center gap-1">
                  <Link
                    href={item.path}
                    className={`inline-flex items-center gap-1 whitespace-nowrap text-[14px] font-medium tracking-[0.01em] transition-colors ${
                      active
                        ? "border-b border-[#111216] pb-0.5 text-[#111216]"
                        : "text-[#111216] hover:text-neutral-600"
                    }`}
                  >
                    {item.title}
                  </Link>
                  {hasChildren && (
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-label={`${item.title} menu`}
                      onClick={() =>
                        setOpenDropdown(isOpen ? null : item.path)
                      }
                      className="inline-flex items-center text-[#111216]"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 stroke-[1.75] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {hasChildren && isOpen && (
                  <div className="absolute left-0 top-full z-50 min-w-[220px] border border-neutral-200 bg-white py-2 shadow-lg">
                    {item.children!.map((child) => (
                      <Link
                        key={child.path}
                        href={child.path}
                        onClick={() => setOpenDropdown(null)}
                        className="block px-4 py-2 text-[13px] font-normal text-[#111216] transition-colors hover:bg-[#faf7f5]"
                      >
                        {child.title}
                      </Link>
                    ))}
                  </div>
                )}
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

        <div className="hidden items-center justify-start gap-6 lg:flex">
          <nav aria-label="Primary Right" className="flex items-center gap-6">
            {rightNav.map((item) => {
              const active = pathname === item.path;
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isOpen = openDropdown === item.path;

              return (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() => hasChildren && setOpenDropdown(item.path)}
                  onMouseLeave={() => hasChildren && setOpenDropdown(null)}
                >
                  <div className="inline-flex items-center gap-1">
                    <Link
                      href={item.path}
                      className={`whitespace-nowrap text-[14px] font-medium tracking-[0.01em] transition-colors ${
                        active
                          ? "border-b border-[#111216] pb-0.5 text-[#111216]"
                          : "text-[#111216] hover:text-neutral-600"
                      }`}
                    >
                      {item.title}
                    </Link>
                    {hasChildren && (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-label={`${item.title} menu`}
                        onClick={() =>
                          setOpenDropdown(isOpen ? null : item.path)
                        }
                        className="inline-flex items-center text-[#111216]"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 stroke-[1.75] transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {hasChildren && isOpen && (
                    <div className="absolute left-0 top-full z-50 min-w-[220px] border border-neutral-200 bg-white py-2 shadow-lg">
                      {item.children!.map((child) => (
                        <Link
                          key={child.path}
                          href={child.path}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2 text-[13px] font-normal text-[#111216] transition-colors hover:bg-[#faf7f5]"
                        >
                          {child.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <Link
            href={header.ctaButton.path}
            className="whitespace-nowrap bg-[#262626] px-4 py-2 text-[13px] font-medium tracking-[0.02em] text-white shadow-[3px_3px_0_0_#d4d4d4] transition-colors hover:bg-[#111216]"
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

      {mobileOpen && (
        <div className="border-t border-neutral-200 bg-white px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-2">
            {header.navLinks.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isOpen = openMobileDropdown === item.path;

              return (
                <div key={item.path} className="border-b border-neutral-100 pb-2">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.path}
                      onClick={() => setMobileOpen(false)}
                      className="text-sm font-medium text-[#111216]"
                    >
                      {item.title}
                    </Link>
                    {hasChildren && (
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMobileDropdown(isOpen ? null : item.path)
                        }
                        className="p-1 text-[#111216]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>
                  {hasChildren && isOpen && (
                    <div className="mt-1.5 flex flex-col gap-1 pl-3">
                      {item.children!.map((child) => (
                        <Link
                          key={child.path}
                          href={child.path}
                          onClick={() => setMobileOpen(false)}
                          className="py-1 text-xs font-normal text-neutral-700"
                        >
                          {child.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <Link
              href={header.ctaButton.path}
              onClick={() => setMobileOpen(false)}
              className="mt-2 bg-[#262626] px-4 py-2.5 text-center text-sm font-medium text-white"
            >
              {header.ctaButton.text}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
