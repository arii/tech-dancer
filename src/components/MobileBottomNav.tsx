
import { NavLink } from 'react-router-dom';
import { Box, Text } from '@/layouts/Primitives';
import { cn } from '@/lib/utils';
import { stroke } from '@/styles/design-tokens';
import { MOBILE_NAV_ROUTES } from '@/config/routes';

export function MobileBottomNav() {
  return (
    <Box
      as="nav"
      aria-label="Mobile Bottom Navigation"
      position="fixed"
      inset="bottom"
      zIndex="sticky"
      border="t"
      display={{ lg: 'none' }}
      className="bg-surface/90 backdrop-blur-xl safe-bottom"
    >
      <Box as="ul" display="flex" justify="around" align="center" width="full" minWidth={0} height={16}>
        {MOBILE_NAV_ROUTES.map((item) => {
          const Icon = item.icon;
          return (
            <Box as="li" key={item.path} flex={1} minWidth={0} className="min-w-0">
              <NavLink
                to={item.path}
                aria-label={item.label}
                title={item.label}
                className={({ isActive }) => cn(
                  "flex min-w-0 flex-col items-center justify-center h-full px-1 transition-colors tap-target",
                  isActive ? "text-accent" : "text-text-dim hover:text-accent"
                )}
              >
                <Icon className={cn("w-6 h-6", stroke.thick)} />
                <Text variant="label" size="xs" weight="font-bold" marginTop={1} className="max-w-full whitespace-nowrap">
                  {item.path === '/research' ? 'Tools' : item.label.split(' ')[0]}
                </Text>
              </NavLink>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
