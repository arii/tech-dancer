import { Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { Box, Stack, Text } from '@/layouts/Primitives';
import { Logo } from '@/components/ui/Logo';
import { TOP_NAV_ROUTES } from '@/config/routes';
import { useGlobalSearch } from '@/hooks/useGlobalSearch';
import { useSearchShortcut } from '@/hooks/useSearchShortcut';
import { MobileBottomNav } from './MobileBottomNav';
import { MobileMenuOverlay } from './navigation/MobileMenuOverlay';
import { cn } from '@/lib/utils';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { open: openSearch, close: closeSearch, isOpen: isSearchOpen } = useGlobalSearch();
  const searchShortcut = useSearchShortcut();

  const handleSearchClick = () => {
    setIsOpen(false);
    if (isSearchOpen) closeSearch();
    else openSearch();
  };

  const topRoutes = TOP_NAV_ROUTES;

  return (
    <>
      <MobileBottomNav />
      <Box as="nav" aria-label="Main Navigation" zIndex="nav" position="fixed" inset="top" height={16} width="full" border="b" isolation="isolate" className="bg-bg/95 backdrop-blur-xl">
        <Box display="flex" align="center" justify="between" paddingX={{ base: 4, lg: 8 }} width="full" maxWidth="full" minWidth={0} height="full">
          <Stack direction="row" align="center" gap={8}>
            <Box as={NavLink} to="/" onClick={() => setIsOpen(false)} height={{ base: 8, md: 9 }} width="auto" className="group">
              <Logo className="text-white transition-opacity group-hover:opacity-80" />
            </Box>
            <Box as="ul" display={{ base: 'none', lg: 'flex' }} align="center" gap={8}>
              {topRoutes.map((item) => (
                <Box as="li" key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) => cn('relative text-xs font-semibold transition-colors hover:text-accent px-3 py-2 inline-block', isActive ? 'text-accent' : 'text-text-dim')}
                  >
                    {item.label}
                  </NavLink>
                </Box>
              ))}
            </Box>
          </Stack>

          <Stack direction="row" align="center" gap={{ base: 2, lg: 6 }}>
            <Box
              as="button"
              type="button"
              onClick={handleSearchClick}
              paddingX={3}
              paddingY={2}
              display={{ base: 'none', lg: 'flex' }}
              align="center"
              gap={2}
              radius="md"
              border
              className="group bg-surface text-text-dim transition-colors hover:border-accent hover:text-accent"
              aria-label="Search"
              aria-keyshortcuts={searchShortcut ? (searchShortcut === '⌘K' ? 'Meta+K' : 'Control+K') : undefined}
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <Text variant="label" size="sm" color="main" weight="font-bold">Search</Text>
              {searchShortcut && (
                <Text variant="label" size="xs" color="dim" paddingX={1.5} paddingY={0.5} radius="sm" border className="hidden xl:inline border-line">
                  {searchShortcut}
                </Text>
              )}
            </Box>


            <Box
              as="button"
              display={{ base: 'flex', lg: 'none' }}
              onClick={() => setIsOpen(!isOpen)}
              padding={3}
              align="center"
              justify="center"
              radius="sm"
              className="hover:bg-bg/50 active:bg-accent/10 transition-colors"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              whileTap={{ scale: 0.95 }}
            >
              {isOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </Box>
          </Stack>
        </Box>
      </Box>

      <AnimatePresence mode="wait">
        {isOpen && <MobileMenuOverlay isOpen={isOpen} onClose={() => setIsOpen(false)} onSearchClick={handleSearchClick} />}
      </AnimatePresence>
    </>
  );
}
