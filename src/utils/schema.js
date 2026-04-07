import { siteConfig } from "../constants/site.js";
import { localizePath } from "./localeRouting.js";

function buildAbsoluteUrl(path = "/", locale = "en") {
  return `${siteConfig.baseUrl}${localizePath(path, locale)}`;
}

function buildEntityId(fragment) {
  return `${siteConfig.baseUrl}/#${fragment}`;
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": buildEntityId("organization"),
    name: siteConfig.organization.name,
    url: siteConfig.baseUrl,
    logo: `${siteConfig.baseUrl}/images/r3-logo.svg`,
    email: siteConfig.organization.email,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: siteConfig.organization.email
    }
  };
}

export function buildProductSchema(product, locale = "en") {
  const productUrl = buildAbsoluteUrl("/product", locale);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${productUrl}#product`,
    name: product.name,
    sku: product.sku,
    description: product.shortDescription,
    url: productUrl,
    image: [`${siteConfig.baseUrl}${product.image}`],
    brand: {
      "@type": "Brand",
      "@id": buildEntityId("brand"),
      name: siteConfig.shortBrand
    },
    manufacturer: {
      "@id": buildEntityId("organization")
    },
    offers: {
      "@type": "Offer",
      priceCurrency: product.currency,
      price: product.price,
      priceValidUntil: product.priceValidUntil,
      availability: "https://schema.org/InStock",
      url: productUrl,
      seller: {
        "@id": buildEntityId("organization")
      }
    }
  };
}

export function buildBlogSchema(posts, locale = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${buildAbsoluteUrl("/blog", locale)}#blog`,
    name: "R3 Blog",
    inLanguage: locale,
    url: buildAbsoluteUrl("/blog", locale),
    publisher: {
      "@id": buildEntityId("organization")
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${buildAbsoluteUrl(`/blog/${post.slug}`, locale)}#article`,
      headline: post.title,
      description: post.excerpt,
      url: buildAbsoluteUrl(`/blog/${post.slug}`, locale),
      datePublished: post.publishedAt,
      author: {
        "@type": "Person",
        name: post.author
      },
      isPartOf: {
        "@id": `${buildAbsoluteUrl("/blog", locale)}#blog`
      }
    }))
  };
}

export function buildFaqSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}

export function buildArticleSchema(article, { path = "/", locale = "en" } = {}) {
  const pageUrl = buildAbsoluteUrl(path, locale);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${pageUrl}#article`,
    headline: article.title,
    description: article.excerpt,
    inLanguage: locale,
    mainEntityOfPage: {
      "@id": `${pageUrl}#webpage`
    },
    url: pageUrl,
    author: {
      "@type": "Person",
      name: article.author
    },
    publisher: {
      "@id": buildEntityId("organization")
    },
    datePublished: article.publishedAt,
    isPartOf: {
      "@id": `${buildAbsoluteUrl("/blog", locale)}#blog`
    }
  };
}

export function buildBreadcrumbSchema(items, locale = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.path, locale)
    }))
  };
}

export function buildMedicalWebPageSchema({ title, summary, path = "/", locale = "en" }) {
  const pageUrl = buildAbsoluteUrl(path, locale);

  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": `${pageUrl}#webpage`,
    name: title,
    about: summary,
    inLanguage: locale,
    url: pageUrl,
    publisher: {
      "@id": buildEntityId("organization")
    }
  };
}
