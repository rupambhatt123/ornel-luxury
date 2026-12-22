"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData, NavLinkItem } from "@/types/website";

const websiteData = rawData as OrnelWebsiteData;
const header =
  websiteData.categories.FashionLuxury.sections.Header.variants.OrnelHeader1;

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const leftNav = header.navLinks.slice(0, 4);
  const rightNav = header.navLinks.slice(4);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <nav className="hidden lg:flex items-center gap-6 text-sm text-neutral-800">
          {leftNav.map((item: NavLinkItem) => {
            const active = pathname === item.path;
            return (
              <div key={item.path} className="relative group">
                <Link
                  href={item.path}
                  className={`inline-flex items-center gap-1 py-1 font-[var(--font-serif)] text-[15px] ${
                    active ? "border-b border-neutral-900 font-medium" : "hover:text-neutral-500"
                  }`}
                >
                  {item.title}
                  {item.children && <ChevronDown className="h-3.5 w-3.5" />}
                </Link>
                {item.children && (
                  <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all absolute left-0 top-full pt-2 w-56">
                    <div className="bg-white border border-neutral-200 shadow-sm py-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.path}
                          href={child.path}
                          className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50"
                        >
                          {child.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <Link href="/" className="flex items-center px-4">
          <img
            src={header.logo}
            alt={websiteData.common.siteName}
            className="h-12 w-auto object-contain"
          />
        </Link>

        <div className="hidden lg:flex items-center gap-6">
          {rightNav.map((item: NavLinkItem) => {
            const active = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`font-[var(--font-serif)] text-[15px] py-1 ${
                  active ? "border-b border-neutral-900 font-medium" : "text-neutral-800 hover:text-neutral-500"
                }`}
              >
                {item.title}
              </Link>
            );
          })}
          <Link
            href={header.ctaButton.path}
            className="bg-[#2c2c2c] text-white font-[var(--font-serif)] text-sm px-5 py-2.5 hover:bg-neutral-800 transition-colors"
          >
            {header.ctaButton.text}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 text-neutral-800"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-neutral-200 bg-white px-4 py-4 space-y-3">
          {header.navLinks.map((item: NavLinkItem) => (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => setMobileOpen(false)}
              className="block py-1.5 font-[var(--font-serif)] text-base text-neutral-800"
            >
              {item.title}
            </Link>
          ))}
          <Link
            href={header.ctaButton.path}
            onClick={() => setMobileOpen(false)}
            className="inline-block bg-[#2c2c2c] text-white text-sm px-5 py-2.5"
          >
            {header.ctaButton.text}
          </Link>
        </div>
      )}
    </header>
  );
}
