import React from 'react';
import { StoreThemeProvider } from '@/themes/default/Provider/ThemeProvider';
import { Container } from '@mui/material';
import RenderBlocks from '@/components/RenderBlocks';

const DronesPage: React.FC = () => {
  return (
    <StoreThemeProvider>
      <Container maxWidth="xl">
        <RenderBlocks
          blocks={[
            {
              type: 'BannerPrimary',
              theme: 'nex',
              props: {
                url: '/assets/images/banners/nex/primary.png',
              },
            },
            {
              type: 'ContentInfo',
              theme: 'nex',
              props: {
                title: 'Drones Profissionais',
                subtitle: 'Soluções avançadas para todas as necessidades',
                url: '/assets/images/banners/nex/dji_focus.png',
              },
            },
          ]}
        />
      </Container>
    </StoreThemeProvider>
  );
};

export default DronesPage; 