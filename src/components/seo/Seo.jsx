import React from "react";
import { Helmet } from "react-helmet-async";
import { SITE_NAME, absoluteUrl } from "../../config/site";

function Seo({
  title,
  description,
  path = "/",
  type = "website",
  structuredData = [],
  noIndex = false,
}) {
  const canonicalUrl = absoluteUrl(path);
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const schemas = Array.isArray(structuredData) ? structuredData : [structuredData];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={
          noIndex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"
        }
      />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />

      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />

      {schemas.filter(Boolean).map((schema, index) => (
        <script type="application/ld+json" key={`${schema["@type"] || "schema"}-${index}`}>
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}

export default Seo;
