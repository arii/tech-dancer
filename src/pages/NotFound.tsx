import { useNavigate } from 'react-router-dom';
import { Box, Button, Stack } from '@/layouts/Primitives';
import { PageHeader } from '@/components/ui/PageHeader';
import { SEO } from '@/components/SEO';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <Box>
      <SEO title="Page Not Found" description="The requested page does not exist." noindex canonical={false} />
      <Stack gap={12} paddingBottom={20}>
        <Box paddingX={{ base: 4, md: 16, lg: 20 }}>
          <PageHeader
            title="Page Not Found"
            description="The page you requested does not exist. You may have typed the wrong address, or the content moved to a new location."
            border="none"
            paddingBottom={0}
            titleSize="fluid-7"
            descriptionMaxWidth="prose"
            cta={
              <Button variant="primary" onClick={() => navigate('/')}>
                Return to home
              </Button>
            }
          />
        </Box>
      </Stack>
    </Box>
  );
}
