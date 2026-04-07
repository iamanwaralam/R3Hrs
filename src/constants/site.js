export const siteConfig = {
  brand: "R3 Follicle Recovery System",
  productName: "R3 Hair Revitalizing Spray",
  shortBrand: "R3",
  baseUrl: "https://r3hair.com",
  description:
    "R3 is a structured follicle recovery system built around synchronized actives, protocol discipline, and clinical clarity.",
  locales: {
    default: "en",
    supported: ["en", "ar"],
    published: ["en"]
  },
  organization: {
    name: "AK Pharma, Inc.",
    email: "info@akpharmausa.com",
    phone: "+1-305-000-0000",
    address: "91000 S Dedeland 1500-MBP #150006, Miami, FL 33156, USA"
  },
  social: {
    twitter: "@r3hair",
    instagram: "https://instagram.com/r3hair",
    linkedin: "https://linkedin.com/company/r3hair"
  }
};

const env = typeof import.meta !== "undefined" && import.meta.env ? import.meta.env : {};

function buildSource(type, srcSet, sizes) {
  return srcSet ? { type, srcSet, sizes } : null;
}

export const assetDelivery = {
  logo: {
    src: env.VITE_R3_LOGO_URL || "/images/r3-logo.svg",
    srcSet: env.VITE_R3_LOGO_SRCSET || undefined,
    sizes: "96px",
    sources: [
      buildSource("image/svg+xml", env.VITE_R3_LOGO_SVG_SRCSET || env.VITE_R3_LOGO_SVG_URL, "96px")
    ].filter(Boolean),
    width: 160,
    height: 56,
    alt: "R3 logo"
  },
  product: {
    src: env.VITE_R3_PRODUCT_URL || "/images/r3-product.jpeg",
    srcSet: env.VITE_R3_PRODUCT_SRCSET || undefined,
    sources: [
      buildSource("image/avif", env.VITE_R3_PRODUCT_AVIF_SRCSET || env.VITE_R3_PRODUCT_AVIF_URL),
      buildSource("image/webp", env.VITE_R3_PRODUCT_WEBP_SRCSET || env.VITE_R3_PRODUCT_WEBP_URL)
    ].filter(Boolean),
    width: 768,
    height: 768,
    alt: "R3 Follicle Recovery System bottle and pack shot on a clean white clinical background."
  }
};

export const imageAssets = {
  logo: assetDelivery.logo.src,
  product: assetDelivery.product.src
};

export const socialImages = {
  default: env.VITE_R3_SOCIAL_DEFAULT_URL || imageAssets.product,
  home: env.VITE_R3_SOCIAL_HOME_URL || imageAssets.product,
  science: env.VITE_R3_SOCIAL_SCIENCE_URL || imageAssets.product,
  product: env.VITE_R3_SOCIAL_PRODUCT_URL || imageAssets.product,
  professionals: env.VITE_R3_SOCIAL_PROFESSIONALS_URL || imageAssets.product,
  blog: env.VITE_R3_SOCIAL_BLOG_URL || imageAssets.product,
  authority: env.VITE_R3_SOCIAL_AUTHORITY_URL || imageAssets.product,
  contact: env.VITE_R3_SOCIAL_CONTACT_URL || imageAssets.product
};
