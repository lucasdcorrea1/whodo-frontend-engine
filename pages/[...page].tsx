import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { HomeProvider } from '@/contexts/HomeContext';
import { mockPageData } from '@/service/mockData';
import RenderBlocks from '@/components/RenderBlocks';
import Loading from '@/components/themes/default/Loading';
import { StoreThemeProvider } from '@/themes/default/Provider/ThemeProvider';

const DynamicPage: React.FC = () => {
  const router = useRouter();
  const { page } = router.query;
  const [pageData, setPageData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (page) {
      const fullPath = Array.isArray(page) ? page.join('/') : page;

      setTimeout(() => {
        const data = mockPageData[fullPath as keyof typeof mockPageData];
        if (data) {
          setPageData(data);
        } else {
          router.push('/404');
        }
        setLoading(false);
      }, 500);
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
      <RenderBlocks blocks={pageData.components} />
    </StoreThemeProvider>
  );
};

export default DynamicPage; 