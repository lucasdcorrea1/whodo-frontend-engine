import React from 'react';
import { useRouter } from 'next/router';
import { StoreThemeProvider } from '@/themes/default/Provider/ThemeProvider';
import { Button, Container, Typography } from '@mui/material';

const NotFound: React.FC = () => {
  const router = useRouter();
  
  return (
    <StoreThemeProvider>
      <Container
        maxWidth="md"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '80vh',
        }}
        >
        <Typography variant="h3">Pagina nao encontrada</Typography>
        <Typography variant="h4">A pagina que você está procurando não existe.</Typography>
        <Button variant="contained" color="primary" onClick={() => router.push('/')}>ir para o Início</Button>
      </Container>
    </StoreThemeProvider>
  );
};

export default NotFound; 