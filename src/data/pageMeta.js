import { blogPostMeta, faqItems, productData } from "./index.js";
import { socialImages } from "../constants/site.js";
import {
  buildArticleSchema,
  buildBlogSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildMedicalWebPageSchema,
  buildOrganizationSchema,
  buildProductSchema
} from "../utils/schema.js";

export function getPageMeta(pageId) {
  const pages = {
    home: {
      path: "/",
      title: "The First Structured Follicle Recovery System",
      description:
        "R3 presents a new category in hair care: a structured follicle recovery system built around synchronized actives, protocol discipline, and clinical clarity.",
      image: socialImages.home,
      schemas: (locale) => [
        buildOrganizationSchema(),
        buildProductSchema(productData, locale),
        buildFaqSchema(faqItems),
        buildMedicalWebPageSchema({
          title: "R3 Follicle Recovery Platform",
          summary: "A medical-style product page describing follicle dormancy, synchronized actives, and recovery protocol logic.",
          path: "/",
          locale
        }),
        buildBreadcrumbSchema([{ name: "Home", path: "/" }], locale)
      ]
    },
    science: {
      path: "/science",
      title: "Science",
      description:
        "Science page for R3 featuring formulation architecture, synchronization logic, clear biological definitions, and extractable evidence blocks.",
      image: socialImages.science,
      schemas: (locale) => [
        buildOrganizationSchema(),
        buildMedicalWebPageSchema({
          title: "R3 Science",
          summary: "A medical-style explanation of the synchronized formulation logic behind R3.",
          path: "/science",
          locale
        }),
        buildArticleSchema(
          {
            title: "The Synchronization Standard",
            excerpt: "Why thermal stability and multi-pathway synergies define the next generation of follicle recovery.",
            author: "R3 Science Team",
            publishedAt: "2026-04-01"
          },
          { path: "/science", locale }
        ),
        buildBreadcrumbSchema(
          [
            { name: "Home", path: "/" },
            { name: "Science", path: "/science" }
          ],
          locale
        )
      ]
    },
    product: {
      path: "/product",
      title: "Structured Follicle Recovery System",
      description:
        "R3 product page focused on structured follicle recovery, protocol clarity, and differentiated category positioning.",
      image: socialImages.product,
      schemas: (locale) => [
        buildProductSchema(productData, locale),
        buildBreadcrumbSchema(
          [
            { name: "Home", path: "/" },
            { name: "Product", path: "/product" }
          ],
          locale
        )
      ]
    },
    professionals: {
      path: "/professionals",
      title: "Professionals",
      description:
        "Professional page for dermatologists and clinics featuring protocol clarity, contact signals, and clinical positioning.",
      image: socialImages.professionals,
      schemas: (locale) => [
        buildMedicalWebPageSchema({
          title: "R3 Professionals",
          summary: "A professional-facing page describing how R3 can be understood in clinical settings.",
          path: "/professionals",
          locale
        }),
        buildBreadcrumbSchema(
          [
            { name: "Home", path: "/" },
            { name: "Professionals", path: "/professionals" }
          ],
          locale
        )
      ]
    },
    blog: {
      path: "/blog",
      title: "Blog",
      description:
        "LLM-friendly blog hub covering follicle dormancy, active synchronization, R3 vs cosmetic serums, and hair regrowth science.",
      image: socialImages.blog,
      openGraphType: "website",
      schemas: (locale) => [
        buildBlogSchema(blogPostMeta, locale),
        buildBreadcrumbSchema(
          [
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" }
          ],
          locale
        )
      ]
    },
    authority: {
      path: "/authority",
      title: "Authority Hub",
      description:
        "Long-form authority content covering what R3 is, how the follicle recovery system works, and why the 90-day protocol matters.",
      image: socialImages.authority,
      schemas: (locale) => [
        buildMedicalWebPageSchema({
          title: "R3 Authority Hub",
          summary: "A long-form answer hub for the R3 follicle recovery platform.",
          path: "/authority",
          locale
        }),
        buildBreadcrumbSchema(
          [
            { name: "Home", path: "/" },
            { name: "Authority", path: "/authority" }
          ],
          locale
        )
      ]
    },
    contact: {
      path: "/contact",
      title: "Contact",
      description:
        "Contact page with clear organization signals and conversion-ready structured data support.",
      image: socialImages.contact,
      schemas: (locale) => [
        buildOrganizationSchema(),
        buildBreadcrumbSchema(
          [
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" }
          ],
          locale
        )
      ]
    },
    notFound: {
      path: "/404",
      title: "Page Not Found",
      description:
        "The requested R3 page could not be found. Continue to the product, science, or contact pathways.",
      image: socialImages.default,
      robots: "noindex,follow,max-image-preview:large",
      alternates: false,
      schemas: []
    }
  };

  return pages[pageId];
}

export function getBlogArticleMeta(article) {
  return {
    path: `/blog/${article.slug}`,
    title: article.title,
    description: article.excerpt,
    image: socialImages.blog,
    openGraphType: "article",
    schemas: (locale) => [
      buildArticleSchema(article, { path: `/blog/${article.slug}`, locale }),
      buildBreadcrumbSchema(
        [
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: article.title, path: `/blog/${article.slug}` }
        ],
        locale
      )
    ]
  };
}

export function getSeoEntries() {
  const staticPageEntries = [
    getPageMeta("home"),
    getPageMeta("science"),
    getPageMeta("product"),
    getPageMeta("professionals"),
    getPageMeta("blog"),
    getPageMeta("authority"),
    getPageMeta("contact")
  ];

  const articleEntries = blogPostMeta.map((article) => getBlogArticleMeta(article));

  return [...staticPageEntries, ...articleEntries]
    .filter(Boolean)
    .map((entry) => ({
      routePath: entry.path,
      ...entry
    }));
}
