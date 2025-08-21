import React, { useEffect } from 'react';
import { FontManager } from '../blocks/Text/customfield/FontManager';

// Carrega as fontes necessárias para o editor
const loadEditorFonts = () => {
  // Adiciona Public Sans com configuração específica
  FontManager.addFont({
    value: "var(--font-public-sans)",
    label: "Public Sans",
    cssValue: "var(--font-public-sans), sans-serif",
    // Carrega a fonte diretamente via CDN para garantir disponibilidade no editor
    fontUrl: "https://fonts.googleapis.com/css2?family=Public+Sans:wght@300;400;500;600;700&display=swap",
  });

  // Você pode adicionar outras fontes necessárias aqui
};

export const FontProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    loadEditorFonts();
  }, []);

  return <>{children}</>;
};

// HOC para envolver componentes que precisam das fontes
export const withFonts = <P extends object>(
  WrappedComponent: React.ComponentType<P>
): React.FC<P> => {
  const WithFontsComponent = (props: P) => (
    <FontProvider>
      <WrappedComponent {...props} />
    </FontProvider>
  );
  
  WithFontsComponent.displayName = `withFonts(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;
  
  return WithFontsComponent;
};

export default FontProvider;
