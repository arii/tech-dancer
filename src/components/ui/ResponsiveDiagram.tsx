import React, { useState, useEffect, useMemo } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import { Box, Stack, Text, Button } from '@/layouts/Primitives';
import { buildMermaidUrl } from './mermaidUrl';
import { DiagramOverlay } from './DiagramOverlay';

interface ResponsiveDiagramProps {
  chart: string;
  title?: string;
  className?: string;
}

export const ResponsiveDiagram: React.FC<ResponsiveDiagramProps> = ({
  chart,
  title,
  className = '',
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [zoomScale, setZoomScale] = useState(1.2);
  const [isMobile, setIsMobile] = useState(false);

  // Generate the mermaid.ink URL with dark theme and 24px font size payload
  const diagramUrl = useMemo(() => buildMermaidUrl(chart), [chart]);

  useEffect(() => {
    let ticking = false;
    const checkMobile = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsMobile(window.innerWidth < 768);
          ticking = false;
        });
        ticking = true;
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Escape key listener to close overlay
  useEffect(() => {
    if (!isExpanded) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsExpanded(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isExpanded]);

  const handleToggleExpand = () => {
    setIsExpanded((prev) => {
      const next = !prev;
      if (next) {
        setZoomScale(isMobile ? 1.4 : 1.2);
      }
      return next;
    });
  };

  // Close overlay when clicking outer background area
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      setIsExpanded(false);
    }
  };

  if (!diagramUrl) {
    return null;
  }

  return (
    <Box marginY={6} radius="xl" border borderColor="line" surface="surface" padding={4} shadow="lg" className={className}>
      {/* Header Bar */}
      <Stack direction="row" align="center" justify="between" marginBottom={3} paddingBottom={2} border="b" borderColor="line">
        <Text size="xs" weight="font-semibold" color="dim">
          {title ?? 'Workflow Diagram'}
        </Text>
        <Button
          onClick={handleToggleExpand}
          aria-label={isExpanded ? 'Collapse diagram' : 'Expand diagram'}
          variant="secondary"
          size="sm"
        >
          <Stack direction="row" align="center" gap={1.5}>
            {isExpanded ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" />
                <Text size="xs" weight="font-medium">Close</Text>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" />
                <Text size="xs" weight="font-medium">Full Screen</Text>
              </>
            )}
          </Stack>
        </Button>
      </Stack>

      {/* Embedded Render View */}
      <Box width="full" overflow="auto" paddingY={2} display="flex" justify="center">
        <Box
          onClick={handleToggleExpand}
          cursor="pointer"
          className="transition-opacity hover:opacity-90 w-full text-center"
          title="Click/Tap to view full screen"
          aria-label="Click/Tap diagram to expand & zoom"
        >
          <Box
            as="img"
            src={diagramUrl}
            alt={title ?? "Workflow Diagram"}
            maxWidth="full"
            height="auto"
          />
        </Box>
      </Box>

      {/* Full-Screen Modal Overlay */}
      {isExpanded && typeof document !== 'undefined' && (
        <DiagramOverlay
          diagramUrl={diagramUrl}
          title={title}
          zoomScale={zoomScale}
          onZoomChange={setZoomScale}
          onResetZoom={() => setZoomScale(isMobile ? 1.4 : 1.2)}
          onClose={handleToggleExpand}
          onOverlayClick={handleOverlayClick}
        />
      )}
    </Box>
  );
};
