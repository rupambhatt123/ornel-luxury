"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowRight,
  Diamond,
  Flower2,
  Gift,
  Mail,
  ShieldCheck,
} from "lucide-react";
import rawData from "@/data/websiteData.json";
import type { OrnelWebsiteData, ProductCatalogItem } from "@/types/website";

const websiteData = rawData as unknown as OrnelWebsiteData;
const productsSection = websiteData.categories.FashionLuxury.sections.Products
  .variants.OrnelProducts1 as typeof websiteData.categories.FashionLuxury.sections.Products.variants.OrnelProducts1 & {
  catalogItems?: ProductCatalogItem[];
};

const ease = [0.22, 1, 0.36, 1] as const;

const rise: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease },
  },
};

function FeatureIcon({ icon }: { icon: string }) {
  if (icon === "flower") {
    return <Flower2 className="h-5 w-5 text-[#2b2621]" strokeWidth={1.5} />;
  }
  if (icon === "shield") {
    return <ShieldCheck className="h-5 w-5 text-[#2b2621]" strokeWidth={1.5} />;
  }
  if (icon === "gift") {
    return <Gift className="h-5 w-5 text-[#2b2621]" strokeWidth={1.5} />;
  }
  return <Diamond className="h-5 w-5 text-[#2b2621]" strokeWidth={1.5} />;
}

export function ProductDetailSection({ slug }: { slug: string }) {
  const reduceMotion = useReducedMotion();

  const items = productsSection.catalogItems ?? [];
  const product = items.find((entry) => entry.slug === slug) ?? items[0];
  const gallery =
    product?.gallery && product.gallery.length > 0
      ? product.gallery
      : product
        ? [product.image]
        : [];

  const [activeIndex, setActiveIndex] = useState(0);

  if (!product) {
    return null;
  }

  const activeImage = gallery[activeIndex] ?? gallery[0] ?? product.image;

  return (
    <section className="overflow-hidden bg-white py-5 sm:py-8 lg:py-10">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-start gap-5 px-3 sm:gap-7 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={rise}
          className="flex flex-col-reverse gap-3 sm:flex-row sm:gap-4 lg:col-span-7"
        >
          <div className="flex gap-2.5 overflow-x-auto pb-1 sm:w-[84px] sm:shrink-0 sm:flex-col sm:overflow-visible sm:pb-0 lg:w-[96px]">
            {gallery.map((src, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View image ${idx + 1} of ${product.title}`}
                  className={`relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-md bg-[#f4efe9] transition-all sm:aspect-square sm:h-auto sm:w-full ${
                    isActive
                      ? "ring-2 ring-[#2b2c2f] ring-offset-2"
                      : "opacity-80 hover:opacity-100"
                  }`}
                >
                  <img
                    src={src}
                    alt={`${product.title} preview ${idx + 1}`}
                    className="h-full w-full object-cover object-center"
                  />
                </button>
              );
            })}
          </div>

          <div className="relative aspect-[4/3.8] w-full overflow-hidden rounded-md bg-[#f4efe9] sm:aspect-[4/4.2] lg:max-h-[540px]">
            <img
              src={activeImage}
              alt={product.title}
              className="h-full w-full object-cover object-center"
            />
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={rise}
          className="flex flex-col justify-center lg:col-span-5 lg:pt-2"
        >
          <p className="font-[family-name:var(--font-sans-accent)] text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8b6b47]">
            {product.collectionName || product.category}
          </p>

          <h1 className="mt-1.5 font-[family-name:var(--font-serif)] text-2xl font-bold leading-tight text-[#111216] sm:text-3xl lg:text-[2.25rem]">
            {product.title}
          </h1>

          <p className="mt-2.5 font-[family-name:var(--font-sans-accent)] text-sm leading-relaxed text-neutral-700 sm:text-[15px]">
            {product.description}
          </p>

          <div className="mt-5 divide-y divide-[#ece6de] border-t border-[#ece6de]">
            {product.features.map((feature) => (
              <div
                key={feature.id}
                className="flex items-center gap-3.5 py-2.5 sm:gap-4 sm:py-3"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#f4efe9] sm:h-11 sm:w-11">
                  <FeatureIcon icon={feature.icon} />
                </span>
                <span className="font-[family-name:var(--font-serif)] text-sm font-semibold text-[#111216] sm:text-base">
                  {feature.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 sm:mt-6">
            <Link
              href={`/enquire?product=${encodeURIComponent(product.slug)}`}
              className="inline-flex w-full items-center justify-center gap-3 rounded-md bg-[#2b2c2f] px-6 py-3.5 font-[family-name:var(--font-sans-accent)] text-sm font-medium text-white transition-colors hover:bg-[#111216] sm:w-auto sm:min-w-[230px]"
            >
              <Mail className="h-4 w-4 shrink-0" strokeWidth={1.7} />
              <span>Enquire Now</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.7} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
