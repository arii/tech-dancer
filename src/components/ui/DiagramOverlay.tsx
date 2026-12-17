import type { CSSProperties, MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { Minimize2, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { Box, Stack, Text, Button } from '@/layouts/Primitives';

interface DiagramOverlayProps {
  diagramUrl: string;
  title?: string;
  zoomScale: number;
  onZoomChange: (updater: (previous: number) => number) => void;
  onResetZoom: () => void;
  onClose: () => void;
  onOverlayClick: (e: MouseEvent<HTMLDivElement>) => void;
}

export function DiagramOverlay({ diagramUrl, title, zoomScale, onZoomChange, onResetZoom, onClose, onOverlayClick }: DiagramOverlayProps) {
  return createPortal(
    <Stack
      position="fixed"
      inset
      zIndex="search"
      direction="col"
      justify="between"
      padding={{ base: 4, sm: 6 }}
      onClick={onOverlayClick}
      role="dialog"
      aria-modal="true"
      width="screen"
      height="screen"
      overflow="hidden"
      className="bg-bg/95 backdrop-blur-md text-text-main"
    >
      <Stack direction="row" align="center" justify="between" border="b" borderColor="line" paddingBottom={3} shrink={0}>
        <Text size="base" weight="font-semibold" color="main">{title ?? 'Diagram View'}</Text>
        <Stack direction="row" align="center" gap={2}>
          {/* Zoom Out */}
          <Button
            onClick={() => onZoomChange((prev) => Math.max(0.5, prev - 0.25))}
            aria-label="Zoom out"
            title="Zoom Out"
            variant="secondary"
            size="sm"
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          {/* Reset Zoom */}
          <Button
            onClick={onResetZoom}
            aria-label="Reset zoom"
            title="Reset Zoom"
            variant="secondary"
            size="sm"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
          {/* Zoom In */}
          <Button
            onClick={() => onZoomChange((prev) => Math.min(3.0, prev + 0.25))}
            aria-label="Zoom in"
            title="Zoom In"
            variant="secondary"
            size="sm"
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Box height={5} width={1} className="bg-line" marginX={1} />
          {/* Close Overlay */}
          <Button
            onClick={onClose}
            aria-label="Close full screen view"
            variant="secondary"
            size="sm"
          >
            <Minimize2 className="h-4 w-4" />
          </Button>
        </Stack>
      </Stack>

      {/* Scrollable Diagram Viewer */}
      <Box
        flex={1}
        width="full"
        height="full"
        minHeight={0}
        minWidth={0}
        overflow="auto"
        padding={4}
        display="flex"
        align="center"
        justify="center"
        cursor="pointer"
        onClick={onOverlayClick}
        className="select-none"
      >
        <Stack
          align="center"
          justify="center"
          width="full"
          maxWidth="5xl"
          padding={4}
          radius="lg"
          border
          borderColor="line"
          surface="surface"
          shadow="2xl"
          onClick={(e) => e.stopPropagation()}
          className="transition-transform duration-150 ease-out"
          style={
            {
              transform: `scale(${zoomScale})`,
              transformOrigin: 'center center',
            } as CSSProperties
          }
        >
          <Box
            as="img"
            src={diagramUrl}
            alt={title ?? "Workflow Diagram"}
            width="full"
            maxHeight="screen"
            radius="sm"
            className="object-contain block"
          />
        </Stack>
      </Box>
    </Stack>,
    document.body
  );
}
