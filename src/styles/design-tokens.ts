/**
 * Design Tokens for the Portfolio.
 * Standardizes radius, spacing, and border treatments to ensure
 * consistency across all components.
 */



export const spacing = {
  card: "p-card",
  compact: "p-compact",
} as const;

export const animation = {
  fast: "duration-fast",
  normal: "duration-normal",
  smooth: "ease-smooth",
  // Framer Motion requires numeric arrays for JS-driven easing
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
  revealDistance: "var(--reveal-distance)",
} as const;

/**
 * Common Layout Primitives (encoded as Tailwind fragments)
 */
export const layout = {
  root: "flex min-h-screen bg-bg",
  navRail: "nav-rail hidden lg:flex flex-col justify-between min-h-screen sticky top-0",
  mobileHeader: "lg:hidden fixed top-0 left-0 right-0 h-16 bg-surface z-nav flex items-center justify-between px-8 border-b border-line w-full",
  panel: "panel h-full overflow-y-auto w-full",
} as const;


export const shadows = {
  topOverlay: "shadow-top-overlay",
  standard: "shadow-sm",
  glow: "shadow-glow",
} as const;


export const stroke = {
  thin: "stroke-thin",
  thick: "stroke-thick",
} as const;

export const iconSizes = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
} as const;

export const zIndex = {
  hide: "hide",
  base: "base",
  docked: "docked",
  dropdown: "dropdown",
  sticky: "sticky",
  overlay: "overlay",
  modal: "modal",
  popover: "popover",
  skipLink: "skip-link",
  toast: "toast",
  top: "top",
  nav: "nav",
  mobileMenu: "mobile-menu",
  search: "search",
} as const;

export const tracking = {
  tighter: "tracking-tighter",
  tight: "tracking-tight",
  normal: "tracking-normal",
  wide: "tracking-wide",
  wider: "tracking-wider",
  widest: "tracking-widest",
  "wide-editorial": "tracking-wide-editorial",
  emphasized: "tracking-widest",
  utility: "tracking-widest",
  label: "tracking-wider",
  wordmark: "tracking-wide",
} as const;

export const typography = {
  h1: "font-display font-black tracking-tighter leading-none",
  h2: "font-display font-bold tracking-tight leading-tight",
  h3: "font-display font-semibold tracking-tight leading-snug",
  headline: "font-display font-bold tracking-tighter leading-none",
  display: "font-display font-bold tracking-tight leading-none",
  hero: "font-serif font-black tracking-tight leading-tight break-words",
  body: "font-sans leading-relaxed text-text-body break-words",
  mono: "font-mono",
  label: "font-sans",
  sans: "font-sans",
} as const;

export const opacity = {
  none: "opacity-0",
  ghost: "opacity-10",
  low: "opacity-20",
  medium: "opacity-30",
  subtle: "opacity-40",
  muted: "opacity-50",
  dim: "opacity-60",
  high: "opacity-70",
  heavy: "opacity-80",
  solid: "opacity-90",
  full: "opacity-100",
} as const;

export const typeSizes = {
  micro: "text-micro",
  tiny: "text-tiny",
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
  "4xl": "text-4xl",
  "5xl": "text-5xl",
  "6xl": "text-6xl",
  "7xl": "text-7xl",
  "8xl": "text-8xl",
  "9xl": "text-9xl",
  "fluid-5": "text-3xl sm:text-4xl md:text-5xl",
  "fluid-6": "text-4xl sm:text-5xl md:text-6xl",
  "fluid-7": "text-5xl sm:text-6xl md:text-7xl",
  "fluid-8": "text-6xl sm:text-7xl md:text-8xl",
  "fluid-9": "text-7xl sm:text-8xl md:text-9xl",
} as const;
