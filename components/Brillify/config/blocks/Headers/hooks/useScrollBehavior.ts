import { useState, useEffect, useCallback } from 'react';

export type ScrollBehavior = 'static' | 'fixed' | 'hybrid';

interface UseScrollBehaviorProps {
  behavior: ScrollBehavior;
  threshold?: number; // Pixels para ativar o comportamento híbrido
  hideThreshold?: number; // Pixels para esconder no híbrido
}

interface ScrollState {
  isVisible: boolean;
  isFixed: boolean;
  shouldShow: boolean;
  scrollY: number;
  lastScrollY: number;
}

export const useScrollBehavior = ({
  behavior,
  threshold = 100,
  hideThreshold = 150
}: UseScrollBehaviorProps) => {
  const [scrollState, setScrollState] = useState<ScrollState>({
    isVisible: true,
    isFixed: false,
    shouldShow: true,
    scrollY: 0,
    lastScrollY: 0
  });

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    
    setScrollState(prevState => {
      const newState = { ...prevState };
      newState.scrollY = currentScrollY;
      
      switch (behavior) {
        case 'static':
          // Header sempre estático, nunca fixed
          newState.isFixed = false;
          newState.isVisible = true;
          newState.shouldShow = true;
          break;
          
        case 'fixed':
          // Header sempre fixed
          newState.isFixed = true;
          newState.isVisible = true;
          newState.shouldShow = true;
          break;
          
        case 'hybrid':
          // Comportamento híbrido complexo
          const scrollDiff = currentScrollY - prevState.lastScrollY;
          
          if (currentScrollY <= threshold) {
            // No topo: estático
            newState.isFixed = false;
            newState.isVisible = true;
            newState.shouldShow = true;
          } else {
            // Após threshold: comportamento dinâmico
            newState.isFixed = true;
            
            if (scrollDiff > 0 && currentScrollY > hideThreshold) {
              // Scrollando para baixo: esconder
              newState.shouldShow = false;
              newState.isVisible = false;
            } else if (scrollDiff < -5) {
              // Scrollando para cima: mostrar
              newState.shouldShow = true;
              newState.isVisible = true;
            }
          }
          break;
      }
      
      newState.lastScrollY = currentScrollY;
      return newState;
    });
  }, [behavior, threshold, hideThreshold]);

  useEffect(() => {
    // Throttle do scroll para performance
    let ticking = false;
    
    const throttledScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', throttledScroll, { passive: true });
    
    // Executar uma vez no mount
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', throttledScroll);
    };
  }, [handleScroll]);

  // Calcular estilos baseados no estado
  const getHeaderStyles = () => {
    const baseStyles: React.CSSProperties = {
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      zIndex: 1000,
      width: '100%',
    };

    if (scrollState.isFixed) {
      baseStyles.position = 'fixed';
      baseStyles.top = 0;
      baseStyles.left = 0;
      baseStyles.right = 0;
    } else {
      baseStyles.position = 'static';
    }

    if (behavior === 'hybrid') {
      if (scrollState.isFixed && !scrollState.shouldShow) {
        baseStyles.transform = 'translateY(-100%)';
        baseStyles.opacity = 0;
      } else {
        baseStyles.transform = 'translateY(0)';
        baseStyles.opacity = 1;
      }
    }

    return baseStyles;
  };

  return {
    ...scrollState,
    getHeaderStyles,
    behavior
  };
};































