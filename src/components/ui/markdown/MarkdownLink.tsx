import type { AnchorHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';

export interface MarkdownLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  node?: unknown;
}

const isAffiliateOrCommercialUrl = (href: string | undefined): boolean => {
  if (!href) return false;
  try {
    const parsedUrl = new URL(href, 'https://localhost');
    const host = parsedUrl.hostname.toLowerCase();
    const isAffiliateDomain =
      host === 'amazon.com' ||
      host.endsWith('.amazon.com') ||
      host === 'amzn.to' ||
      host.endsWith('.amzn.to') ||
      host === 'printful.com' ||
      host.endsWith('.printful.com') ||
      host === 'printful.me' ||
      host.endsWith('.printful.me');

    const hasAffiliateParams =
      parsedUrl.searchParams.has('tag') ||
      parsedUrl.searchParams.has('affiliate');

    return isAffiliateDomain || hasAffiliateParams;
  } catch {
    return false;
  }
};

/** Internal links use the router; external links open in a new tab and are flagged `sponsored` when commercial. */
const MarkdownLink = ({ node: _node, href, ...props }: MarkdownLinkProps) => {
  if (href?.startsWith('/')) {
    return <Link to={href} {...props} />;
  }

  const rel = isAffiliateOrCommercialUrl(href)
    ? 'sponsored noopener noreferrer'
    : 'noopener noreferrer';

  return <a href={href} {...props} rel={rel} target="_blank" />;
};

export default MarkdownLink;
