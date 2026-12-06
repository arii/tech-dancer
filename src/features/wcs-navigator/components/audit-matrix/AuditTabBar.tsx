import { CheckCircle, XCircle, Layers, type LucideIcon } from 'lucide-react';
import { Box } from '@/layouts/Primitives';
import { Icon } from '@/components/ui/Icon';

export type AuditTab = 'all' | 'included' | 'filtered';

export interface AuditTabBarProps {
  activeTab: AuditTab;
  onTabChange: (tab: AuditTab) => void;
  counts: Record<AuditTab, number>;
}

interface TabDefinition {
  id: AuditTab;
  label: string;
  icon: LucideIcon;
  activeClass: string;
  inactiveClass: string;
}

const NEUTRAL_ACTIVE = 'border-text-main text-text-main font-bold';
const NEUTRAL_INACTIVE = 'border-transparent text-text-dim hover:text-text-main';

const TABS: TabDefinition[] = [
  { id: 'included', label: 'Matched', icon: CheckCircle, activeClass: NEUTRAL_ACTIVE, inactiveClass: NEUTRAL_INACTIVE },
  {
    id: 'filtered',
    label: 'Filtered Out',
    icon: XCircle,
    activeClass: 'border-text-dim text-text-dim font-bold',
    inactiveClass: 'border-transparent text-text-dim/60 hover:text-text-main',
  },
  { id: 'all', label: 'Full Schedule', icon: Layers, activeClass: NEUTRAL_ACTIVE, inactiveClass: NEUTRAL_INACTIVE },
];

/** Minimal tab bar with 44px (min-h-11) mobile ergonomics. */
const AuditTabBar = ({ activeTab, onTabChange, counts }: AuditTabBarProps) => (
  <Box
    display="flex"
    gap={2}
    paddingBottom={0}
    wrap
    className="border-b border-line/60 overflow-x-auto min-w-0"
    role="tablist"
    aria-label="Filter sessions by status"
  >
    {TABS.map((tab) => (
      <Box
        key={tab.id}
        as="button"
        type="button"
        role="tab"
        aria-selected={activeTab === tab.id}
        onClick={() => onTabChange(tab.id)}
        display="flex"
        align="center"
        gap={1.5}
        px={3}
        cursor="pointer"
        className={`font-semibold text-xs transition-all border-b-2 -mb-px min-h-11 tap-target ${
          activeTab === tab.id ? tab.activeClass : tab.inactiveClass
        }`}
      >
        <Icon icon={tab.icon} size="xs" />
        <span>{tab.label} ({counts[tab.id]})</span>
      </Box>
    ))}
  </Box>
);

export default AuditTabBar;
