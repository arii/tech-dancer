import type { Root } from 'hast';
import { visit } from 'unist-util-visit';

export const AFFILIATE_REL = 'sponsored nofollow noopener';
export const AFFILIATE_DISCLOSURE_PATH = '/privacy#affiliate-disclosure';
export const DISCLOSURE_TEXT = 'As an Amazon Associate, I earn from qualifying purchases. I may also earn a referral bonus from Chase links.';

const NON_AFFILIATE_ORTHOTICS_URL = 'https://a.co/d/0gTM8HJ9';

export const getNonAffiliateUrl = (url: URL): string | undefined =>
  url.hostname === 'a.co' && url.pathname === '/d/0gTM8HJ9' ? NON_AFFILIATE_ORTHOTICS_URL : undefined;

export const isAffiliateLink = (href: string): boolean => {
  try {
    const url = new URL(href);
    if (!['https:', 'http:'].includes(url.protocol)) return false;
    if (getNonAffiliateUrl(url)) return false;
    const domains = ['amazon.com', 'a.co', 'amzn.to', 'referyourchasecard.com', 'printful.com', 'printful.me'];
    return domains.some(domain => url.hostname === domain || url.hostname.endsWith(`.${domain}`))
      || url.searchParams.has('tag') || url.searchParams.has('affiliate');
  } catch {
    return false;
  }
};

export const affiliateRel = (href: string): string => isAffiliateLink(href) ? AFFILIATE_REL : 'noopener noreferrer';

export const rehypeAffiliateLinks = (options?: { disclosurePath?: string }) => (tree: Root) => {
  let hasAffiliateLinks = false;
  visit(tree, 'element', node => {
    const { href } = node.properties;
    if (node.tagName === 'notice' && node.properties.type === 'affiliate' && node.properties.id) {
      hasAffiliateLinks = true;
    }
    if (node.tagName !== 'a' || typeof href !== 'string') return;
    if (/^https?:\/\/a\.co\/d\/0gTM8HJ9(?:[?#]|$)/i.test(href)) {
      node.properties.href = NON_AFFILIATE_ORTHOTICS_URL;
      node.properties.rel = ['noopener', 'noreferrer'];
      return;
    }
    if (!isAffiliateLink(href)) return;
    node.properties.rel = AFFILIATE_REL.split(' ');
    hasAffiliateLinks = true;
  });
  if (!hasAffiliateLinks) return;
  tree.children.unshift({
    type: 'element',
    tagName: 'p',
    properties: { className: ['affiliate-disclosure'] },
    children: [
      { type: 'text', value: `${DISCLOSURE_TEXT} ` },
      { type: 'element', tagName: 'a', properties: { href: options?.disclosurePath ?? AFFILIATE_DISCLOSURE_PATH }, children: [{ type: 'text', value: 'Affiliate disclosure' }] }
    ],
  });
};
