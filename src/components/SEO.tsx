import { useMemo, useLayoutEffect } from "react";
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useAdSenseLoader } from '@/hooks/useAdSenseLoader';
import { BASE_URL, SITE_NAME, GOOGLE_SITE_VERIFICATION, ASSET_PREFIX } from '@/config/constants';
import { getRouteMetadataOverride, resolvePageTitle } from '@/config/route-metadata';

type SchemaType = Record<string, unknown> | unknown;

interface SEOProps {
  title: string;
  seoTitle?: string;
  description: string;
  keywords?: string;
  type?: 'website' | 'article' | 'profile';
  image?: string;
  canonical?: string | false;
  noindex?: boolean;
  schema?: SchemaType | SchemaType[];
  jsonLd?: SchemaType | SchemaType[];
  googleVerification?: string;
}

export function SEO({
  title,
  seoTitle,
  description,
  keywords,
  type = 'website',
  image,
  canonical,
  noindex,
  schema,
  jsonLd,
  googleVerification = GOOGLE_SITE_VERIFICATION
}: SEOProps) {
  const { pathname } = useLocation();
  useAdSenseLoader(noindex !== true);

  // Normalize pathname to prevent trailing slash inconsistencies in canonical URLs (except root "/")
  const normalizedPathname = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
  const url = canonical === false ? undefined : canonical || `${BASE_URL}${normalizedPathname}`;
  const metadata = getRouteMetadataOverride(normalizedPathname);
  const displayTitle = resolvePageTitle(normalizedPathname, title, seoTitle);
  const displayDescription = metadata?.description ?? description;

  const defaultImage = `${BASE_URL}${ASSET_PREFIX}/assets/home/wcs-travel-pack.webp`;

  // Use a dynamic OG image generator if no specific image is provided for articles
  // Removed Vercel logos to better align with TechDancer brand
  const seoImage = image || (type === 'article'
    ? `https://og-image.vercel.app/${encodeURIComponent(title)}.png?theme=light&md=1&fontSize=100px`
    : defaultImage);

  const combinedSchema = useMemo(() => {
    if (!schema && !jsonLd) return null;
    const schemas: unknown[] = [];

    if (schema) {
      if (Array.isArray(schema)) {
        schemas.push(...schema);
      } else {
        schemas.push(schema);
      }
    }
    if (jsonLd) {
      if (Array.isArray(jsonLd)) {
        schemas.push(...jsonLd);
      } else {
        schemas.push(jsonLd);
      }
    }

    return JSON.stringify(schemas.length === 1 ? schemas[0] : schemas);
  }, [schema, jsonLd]);

  // Clean up static pre-rendered head tags upon client-side mount / navigation
  // to avoid duplication with client-side Helmet tags.
  useLayoutEffect(() => {
    const prerendered = document.querySelectorAll('head [data-prerendered="true"]');
    prerendered.forEach(el => el.remove());
  }, [pathname]);

  return (
    <Helmet>
      {/* Standard metadata */}
      {googleVerification && <meta data-rh="true" name="google-site-verification" content={googleVerification} />}
      {noindex && <meta data-rh="true" name="robots" content="noindex, nofollow" />}
      <title data-rh="true">{displayTitle}</title>
      <meta data-rh="true" name="description" content={displayDescription} />
      {keywords && <meta data-rh="true" name="keywords" content={keywords} />}
      {url && <link data-rh="true" rel="canonical" href={url} />}

      {/* Open Graph / Facebook */}
      <meta data-rh="true" property="og:site_name" content={SITE_NAME} />
      <meta data-rh="true" property="og:type" content={type} />
      {url && <meta data-rh="true" property="og:url" content={url} />}
      <meta data-rh="true" property="og:title" content={displayTitle} />
      <meta data-rh="true" property="og:description" content={displayDescription} />
      <meta data-rh="true" property="og:image" content={seoImage} />

      {/* Twitter */}
      <meta data-rh="true" name="twitter:card" content="summary_large_image" />
      {url && <meta data-rh="true" name="twitter:url" content={url} />}
      <meta data-rh="true" name="twitter:title" content={displayTitle} />
      <meta data-rh="true" name="twitter:description" content={displayDescription} />
      <meta data-rh="true" name="twitter:image" content={seoImage} />

      {/* Structured Data */}
      {combinedSchema && (
        <script data-rh="true" type="application/ld+json">
          {combinedSchema}
        </script>
      )}
    </Helmet>
  );
}
