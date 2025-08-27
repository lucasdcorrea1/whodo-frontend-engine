import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Loading from '@/components/themes/default/Loading';
import { StoreThemeProvider } from '@/themes/default/Provider/ThemeProvider';
import DynamicApi from '@/service/api/DynamicApi';
import { PuckRenderer } from '@/components/Brillify/config/PuckRenderer';

const DynamicPage: React.FC = () => {
  const router = useRouter();
  const { page } = router.query;
  const [pageData, setPageData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    if (page) {
      const fullPath = Array.isArray(page) ? page.join('/') : page;

      DynamicApi.fetchPageBySlug(fullPath).then((res) => {
        setPageData(res);
      }).catch((err) => {
        router.push('/404');
      })

      setLoading(false);
    }
  }, [page, router]);

  if (loading) {
    return <Loading />;
  }

  if (!pageData) {
    return null;
  }

  return (
    <StoreThemeProvider>
      <PuckRenderer data={pageData}/>
    </StoreThemeProvider>
  );
};

export default DynamicPage; 