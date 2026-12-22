export interface NavLinkItem {
  title: string;
  path: string;
  children?: { title: string; path: string }[];
}

export interface CollectionItem {
  id: string;
  slug: string;
  title: string;
  image: string;
}

export type CollectionValueIconKey =
  | "diamond"
  | "hanger"
  | "award"
  | "leaf"
  | string;

export interface CollectionValueItem {
  id: string;
  labelLines: string[];
  icon: CollectionValueIconKey;
}

export interface ProductItem {
  id: string;
  slug: string;
  category: string;
  title: string;
  image: string;
}

export interface ProductFeatureItem {
  id: string;
  label: string;
  icon: string;
}

export interface ProductCatalogItem extends ProductItem {
  collectionName: string;
  description: string;
  gallery: string[];
  features: ProductFeatureItem[];
}

export interface BrandItem {
  id: string;
  name: string;
  subtitle: string;
  logo: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  featured?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface AwardItem {
  id: string;
  year: string;
  title: string;
  description: string;
  image: string;
}

export interface BlogItem {
  id: string;
  slug: string;
  category: string;
  date: string;
  title: string;
  image: string;
  excerpt: string;
}

export type BlogArticleItem = BlogItem;
export type BlogPointIconKey = "calendar" | "dress" | "diamond" | string;

export interface BlogDetailPoint {
  id: string;
  title: string;
  description: string;
  icon: BlogPointIconKey;
}

export interface BlogRecentItem {
  id: string;
  slug: string;
  title: string;
  date: string;
  image: string;
}

export interface BlogDetailData {
  heading: string;
  title: string;
  date: string;
  author: string;
  tag: string;
  image: string;
  paragraphs: string[];
  points: BlogDetailPoint[];
  quote: string;
  conclusion: string;
  shareHeading: string;
  recentHeading: string;
  recentItems: BlogRecentItem[];
}

export type TeamIconKey = "diamond" | "users" | "award" | "leaf" | string;

export interface TeamHighlightItem {
  id: string;
  labelLines: string[];
  icon: TeamIconKey;
}

export interface TeamMemberItem {
  id: string;
  slug: string;
  firstName: string;
  name: string;
  role: string;
  image: string;
  summary: string;
  bio: string;
  highlights: TeamHighlightItem[];
  socials: {
    linkedin?: string;
    instagram?: string;
    facebook?: string;
  };
}

export type VisionMissionIconKey =
  | "diamond"
  | "badge"
  | "users"
  | "handshake"
  | "leaf"
  | "trending"
  | string;

export interface VisionMissionPillar {
  id: string;
  labelLines: string[];
  icon: VisionMissionIconKey;
}

export interface VisionMissionBlock {
  badge: string;
  titleLines: string[];
  description: string;
  primaryImage: string;
  secondaryImage: string;
  pillars: VisionMissionPillar[];
}

export interface PageBreadcrumbItem {
  label: string;
  href?: string;
}

export type WhyChooseUsIconKey = "diamond" | "hammer" | "award" | string;

export interface WhyChooseUsFeatureItem {
  id: string;
  title: string;
  description: string;
  icon: WhyChooseUsIconKey;
}

export interface PolicySectionItem {
  id: string;
  heading: string;
  body: string;
}

export interface PolicyData {
  badge: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: PolicySectionItem[];
}

export interface FooterLinkItem {
  title: string;
  path: string;
}

export interface FooterColumn {
  heading: string;
  links: FooterLinkItem[];
}

export interface FooterSocialItem {
  platform: "instagram" | "facebook" | "youtube" | "pinterest" | string;
  href: string;
}

export interface OrnelWebsiteData {
  common: {
    siteName: string;
    tagline: string;
    phone: string;
    email: string;
    address: string;
    socialLinks: {
      youtube: string;
      instagram: string;
      whatsapp: string;
    };
  };
  categories: {
    FashionLuxury: {
      templateComponents: Record<string, unknown>;
      sections: {
        Header: {
          variants: {
            OrnelHeader1: {
              logo: string;
              navLinks: NavLinkItem[];
              ctaButton: { text: string; path: string };
            };
          };
        };
        Banner: {
          variants: {
            OrnelBanner1: {
              eyebrow: string;
              titleLines: string[];
              ctaLabel: string;
              ctaHref: string;
              backgroundImage: string;
            };
          };
        };
        PageBanner: {
          variants: {
            OrnelPageBanner1: {
              title: string;
              image: string;
              breadcrumbs: PageBreadcrumbItem[];
            };
          };
        };
        About: {
          variants: {
            OrnelAbout1: {
              badge: string;
              titleLines: string[];
              description: string;
              ctaLabel: string;
              ctaHref: string;
              primaryImage: string;
              secondaryImage: string;
            };
          };
        };
        VisionMission: {
          variants: {
            OrnelVisionMission1: {
              vision: VisionMissionBlock;
              mission: VisionMissionBlock;
            };
          };
        };
        Collections: {
          variants: {
            OrnelCollections1: {
              badge: string;
              title: string;
              subtitle: string;
              description?: string;
              ctaLabel: string;
              ctaHref: string;
              items: CollectionItem[];
              detailItems: CollectionItem[];
              values: CollectionValueItem[];
            };
          };
        };
        Products: {
          variants: {
            OrnelProducts1: {
              badge: string;
              title: string;
              subtitle: string;
              catalogTitle?: string;
              catalogSubtitle?: string;
              items: ProductItem[];
              catalogItems?: ProductCatalogItem[];
            };
          };
        };
        Brands: {
          variants: {
            OrnelBrands1: {
              badge: string;
              title: string;
              subtitle: string;
              items: BrandItem[];
            };
          };
        };
        Testimonials: {
          variants: {
            OrnelTestimonials1: {
              badge: string;
              title: string;
              subtitle: string;
              items: TestimonialItem[];
            };
          };
        };
        Gallery: {
          variants: {
            OrnelGallery1: {
              badge: string;
              title: string;
              subtitle: string;
              items: GalleryItem[];
            };
          };
        };
        Faq: {
          variants: {
            OrnelFaq1: {
              badge: string;
              title: string;
              subtitle: string;
              image: string;
              items: FaqItem[];
            };
          };
        };
        CtaBanner: {
          variants: {
            OrnelCtaBanner1: {
              badge: string;
              titleLines: string[];
              description: string;
              ctaLabel: string;
              ctaHref: string;
              backgroundImage: string;
            };
          };
        };
        Awards: {
          variants: {
            OrnelAwards1: {
              badge: string;
              title: string;
              subtitle: string;
              items: AwardItem[];
            };
          };
        };
        Blog: {
          variants: {
            OrnelBlog1: {
              badge: string;
              title: string;
              subtitle: string;
              items: BlogItem[];
              detail: BlogDetailData;
            };
          };
        };
        WhyChooseUs: {
          variants: {
            OrnelWhyChooseUs1: {
              badge: string;
              titleLines: string[];
              description: string;
              image: string;
              features: WhyChooseUsFeatureItem[];
            };
          };
        };
        Team: {
          variants: {
            OrnelTeam1: {
              badge: string;
              title: string;
              subtitle: string;
              aboutHeadingPrefix: string;
              connectHeadingPrefix: string;
              items: TeamMemberItem[];
            };
          };
        };
        Contact: {
          variants: {
            OrnelContact1: {
              badge: string;
              title: string;
              subtitle: string;
              image: string;
              form: {
                nameLabel: string;
                namePlaceholder: string;
                emailLabel: string;
                emailPlaceholder: string;
                phoneLabel: string;
                phonePlaceholder: string;
                subjectLabel: string;
                subjectPlaceholder: string;
                subjects: string[];
                messageLabel: string;
                messagePlaceholder: string;
                submitLabel: string;
              };
              thankYou: {
                badge: string;
                title: string;
                description: string;
                ctaLabel: string;
                secondaryLabel: string;
                secondaryHref: string;
              };
              info: {
                badge: string;
                title: string;
                subtitle: string;
                items: {
                  id: string;
                  label: string;
                  value: string;
                  icon: string;
                }[];
                mapLabel: string;
                mapEmbedUrl: string;
              };
            };
          };
        };
        PrivacyPolicy: {
          variants: {
            OrnelPrivacyPolicy1: PolicyData;
          };
        };
        TermsAndConditions: {
          variants: {
            OrnelTermsAndConditions1: PolicyData;
          };
        };
        Disclaimer: {
          variants: {
            OrnelDisclaimer1: PolicyData;
          };
        };
        Enquire: {
          variants: {
            OrnelEnquire1: {
              badge: string;
              title: string;
              subtitle: string;
              image: string;
              formTitle: string;
              form: {
                nameLabel: string;
                namePlaceholder: string;
                emailLabel: string;
                emailPlaceholder: string;
                phoneLabel: string;
                phonePlaceholder: string;
                collectionLabel: string;
                collectionPlaceholder: string;
                collections: string[];
                messageLabel: string;
                messagePlaceholder: string;
                submitLabel: string;
              };
              thankYou: {
                badge: string;
                title: string;
                description: string;
                ctaLabel: string;
              };
              highlights: {
                id: string;
                title: string;
                icon: string;
              }[];
            };
          };
        };
        Footer: {
          variants: {
            OrnelFooter1: {
              logo: string;
              about: string;
              socials: FooterSocialItem[];
              columns: FooterColumn[];
              contactHeading: string;
              addressLines: string[];
              phone: string;
              email: string;
              copyright: string;
              poweredBy?: {
                label: string;
                name: string;
                href: string;
              };
              tagline: string;
            };
          };
        };
      };
    };
  };
}
