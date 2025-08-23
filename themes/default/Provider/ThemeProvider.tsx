import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ThemeProvider, createTheme, ThemeOptions } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import { Public_Sans } from 'next/font/google';

import Footer from '@/components/shared/Footer';
import { CheckoutProvider } from '@/contexts/CheckoutContext';
import { SessionProvider } from 'next-auth/react';
import ThemeApi from '@/service/api/ThemeApi';
import { Banner } from '@/models/BannerInterface';
import { useThemeContext } from '@/contexts/ThemeContexts';

// 1) Defina a variável CSS com um nome estável
const publicaSans = Public_Sans({
  weight: ['100','200','300','400','500','600','700','800','900'],
  style: ['normal','italic'],
  subsets: ['latin'],
  variable: '--font-public-sans', // <— nome simples e estável
  display: 'swap',
});

type Theme = 'dark' | 'light';

type StoreThemeContextType = {
  theme: Theme;
  toggleTheme: (theme: Theme) => void;
  fetchBanners: () => Promise<Banner[]>;
};

const StoreThemeContext = createContext<StoreThemeContextType | undefined>(undefined);

interface StoreThemeProviderProps {
  children: ReactNode;
}

// 2) Mapeie tokens amigáveis do seu JSON -> var(--font-*)
const FONT_TOKENS: Record<string, string> = {
  Publica_Sans: 'var(--font-public-sans)',
  // Adicione outras famílias aqui:
  // Roboto: 'var(--font-roboto)',
  // Inter: 'var(--font-inter)',
};

// 3) Função para substituir strings em qualquer lugar do JSON
function replaceFontTokensDeep(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(replaceFontTokensDeep);

  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = replaceFontTokensDeep(v);
    return out;
  }

  if (typeof value === 'string') {
    let out = value;
    for (const [token, cssVar] of Object.entries(FONT_TOKENS)) {
      // substitui tokens inteiros (evita pegar partes de palavras)
      out = out.replace(new RegExp(`\\b${token}\\b`, 'g'), cssVar);
    }
    return out;
  }

  return value;
}

export const StoreThemeProvider: React.FC<StoreThemeProviderProps> = ({ children }) => {
  const [themeName, setThemeName] = useState<Theme>('light');
  const { themeJson } = useThemeContext();

  const toggleTheme = (theme: Theme) => setThemeName(theme);

  // 4) Parseia e troca tokens por variáveis CSS
  function parseAndAdjustTheme(themeJsonString: string) {
    try {
      const parsed = JSON.parse(themeJsonString);
      const replaced = replaceFontTokensDeep(parsed);

      // Garante fallback de font-family caso o JSON traga só o token
      if (
        replaced &&
        typeof replaced === 'object' &&
        'typography' in replaced &&
        replaced.typography &&
        typeof (replaced as any).typography === 'object'
      ) {
        const t = (replaced as any).typography;
        if (typeof t.fontFamily === 'string' && t.fontFamily.includes('var(--font-')) {
          // acrescente fallbacks padrões
          t.fontFamily = `${t.fontFamily}, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"`;
        }
      }

      return replaced;
    } catch (error) {
      console.error('Erro ao fazer parse do themeJson:', error);
      return {};
    }
  }

  const muiThemeConfig = themeJson ? replaceFontTokensDeep(themeJson) as ThemeOptions : {};
  const theme = createTheme(muiThemeConfig);

  const fetchBanners = async () => {
    const banners = await ThemeApi.fetchBanners();
    return banners;
  };

  return (
    <StoreThemeContext.Provider value={{ theme: themeName, toggleTheme, fetchBanners }}>
      <SessionProvider>
        {/* 5) Aplique as variáveis CSS no escopo da árvore com as .variable classes */}
        <div className={publicaSans.variable}>
          <ThemeProvider theme={theme}>
            <CssBaseline enableColorScheme />
            <CheckoutProvider>
              {children}
              <Footer />
            </CheckoutProvider>
          </ThemeProvider>
        </div>
      </SessionProvider>
    </StoreThemeContext.Provider>
  );
};

export const useStoreTheme = () => {
  const context = useContext(StoreThemeContext);
  if (!context) throw new Error('useStoreTheme must be used within a StoreThemeProvider');
  return context;
};
