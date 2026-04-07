import { Helmet } from "../../lib/helmetAsync";
import { siteConfig } from "../../constants/site";

export default function Seo({ config }) {
  return (
    <Helmet>
      <title>{config.title}</title>
      <meta name="description" content={config.description} />
      <meta name="robots" content={config.robots || "index,follow,max-image-preview:large"} />
      <link rel="canonical" href={config.canonical} />
      {config.alternates?.map((alternate) => (
        <link key={alternate.hrefLang} rel="alternate" hrefLang={alternate.hrefLang} href={alternate.href} />
      ))}

      <meta property="og:title" content={config.openGraph.title} />
      <meta property="og:description" content={config.openGraph.description} />
      <meta property="og:type" content={config.openGraph.type || "website"} />
      <meta property="og:url" content={config.openGraph.url} />
      <meta property="og:image" content={config.openGraph.image} />
      <meta property="og:site_name" content={siteConfig.brand} />
      <meta property="og:locale" content={config.openGraph.locale === "ar" ? "ar_AE" : "en_US"} />

      <meta name="twitter:card" content={config.twitter.card} />
      <meta name="twitter:title" content={config.twitter.title} />
      <meta name="twitter:description" content={config.twitter.description} />
      <meta name="twitter:image" content={config.twitter.image} />

      {config.schemas.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
