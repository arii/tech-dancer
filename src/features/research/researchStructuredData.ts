import { BASE_URL } from '@/config/constants';
import { AUTHOR_ARIEL_ANDERS, formatIsoDate, generateArticleMediaSchema, generateBreadcrumbSchema } from '@/utils/schema';
import type { getStudies } from '@/lib/content';
import type { ResearchTool } from '@/config/research-tools';

type Study = Awaited<ReturnType<typeof getStudies>>[number];

export const buildStudySchema = (study: Study) => {
  const studyImageUrl = study.authorImage || `${BASE_URL}/assets/home/wcs-travel-pack.webp`;

  const isAriel = !study.author || study.author === 'Ariel Anders' || study.author.includes('Ariel');
  const authorName = study.author || "Ariel Anders";
  const authorSchema = isAriel
    ? AUTHOR_ARIEL_ANDERS
    : {
        "@type": "Person" as const,
        "name": study.author,
        "url": `${BASE_URL}/about`
      };

  const techArticleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "name": study.title,
    "headline": study.title,
    "description": study.excerpt,
    "inLanguage": "en-US",
    "proficiencyLevel": "Expert",
    "articleSection": "Technical Deep Dive",
    "dependencies": study.tags || ["React", "TypeScript", "Playwright", "FastAPI"],
    "keywords": study.tags?.join(', ') || "DevAI, Playwright, RAG, Software Engineering",
    "author": authorSchema,
    "datePublished": formatIsoDate(study.date),
    "dateModified": formatIsoDate(study.date),
    ...generateArticleMediaSchema({ imageUrl: studyImageUrl, imageName: study.title, authorName }),
    "mainEntityOfPage": {
      "@type": "WebPage",
      "name": study.title,
      "@id": `${BASE_URL}/research/${study.slug}`
    }
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Research", path: "/research" },
    { name: study.title, path: `/research/${study.slug}` }
  ]);

  return [techArticleSchema, breadcrumbSchema];
};

export const buildToolSchema = (tool: ResearchTool) => {
  const toolSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": tool.title,
    "description": tool.description,
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "All",
    "inLanguage": "en-US",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock"
    },
    "browserRequirements": "Requires JavaScript and HTML5 canvas/WebGL support. Works in Chrome, Firefox, Safari, Edge.",
    "featureList": tool.tags,
    "codeRepository": tool.sourceUrl || "https://github.com/arii/tech-dancer"
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Research", path: "/research" },
    { name: tool.title, path: tool.canonicalPath || `/research/${tool.id}` }
  ]);

  return [toolSchema, breadcrumbSchema];
};
