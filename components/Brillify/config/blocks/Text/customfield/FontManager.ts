export interface FontOption {
  value: string;
  label: string;
  cssValue?: string; // Valor CSS real para injeção
  fontUrl?: string; // URL para carregar a fonte dinamicamente
  fallback?: string; // Fonte de fallback
}

export interface FontManagerConfig {
  defaultFonts: FontOption[];
  customFonts: FontOption[];
  loadedFonts: Set<string>;
}

class FontManagerClass {
  private config: FontManagerConfig = {
    defaultFonts: [
      { value: "Hero Section", label: "Hero Section" },
      { value: "Roboto", label: "Roboto", cssValue: "Roboto, sans-serif" },
      { value: "Open Sans", label: "Open Sans", cssValue: "Open Sans, sans-serif" },
      { value: "Montserrat", label: "Montserrat", cssValue: "Montserrat, sans-serif" },
      { value: "Lato", label: "Lato", cssValue: "Lato, sans-serif" },
      { value: "Poppins", label: "Poppins", cssValue: "Poppins, sans-serif" },
      { value: "Inter", label: "Inter", cssValue: "Inter, sans-serif" },
      { value: "Playfair Display", label: "Playfair Display", cssValue: "Playfair Display, serif" },
      { value: "Source Sans Pro", label: "Source Sans Pro", cssValue: "Source Sans Pro, sans-serif" },
      { value: "Raleway", label: "Raleway", cssValue: "Raleway, sans-serif" },
    ],
    customFonts: [],
    loadedFonts: new Set(),
  };

  private styleElement: HTMLStyleElement | null = null;

  constructor() {
    this.initializeStyleElement();
  }

  private initializeStyleElement() {
    if (typeof document !== 'undefined') {
      // Verifica se já existe um elemento de estilo
      let existingStyle = document.getElementById('font-manager-styles');
      
      if (!existingStyle) {
        this.styleElement = document.createElement('style');
        this.styleElement.id = 'font-manager-styles';
        document.head.appendChild(this.styleElement);
      } else {
        this.styleElement = existingStyle as HTMLStyleElement;
      }
    }
  }

  /**
   * Adiciona uma nova fonte ao gerenciador
   */
  addFont(font: FontOption): void {
    // Verifica se a fonte já existe
    const existingFont = [...this.config.defaultFonts, ...this.config.customFonts]
      .find(f => f.value === font.value);
    
    if (!existingFont) {
      this.config.customFonts.push(font);
      
      // Se tem URL, carrega a fonte dinamicamente
      if (font.fontUrl) {
        this.loadFont(font);
      }
    }
  }

  /**
   * Remove uma fonte customizada
   */
  removeFont(fontValue: string): void {
    this.config.customFonts = this.config.customFonts.filter(f => f.value !== fontValue);
    this.config.loadedFonts.delete(fontValue);
  }

  /**
   * Carrega uma fonte dinamicamente
   */
  private async loadFont(font: FontOption): Promise<void> {
    if (!font.fontUrl || this.config.loadedFonts.has(font.value)) {
      return;
    }

    try {
      // Se a fonte é uma variável CSS, não precisa criar @font-face
      if (font.value.startsWith('var(')) {
        // Apenas adiciona um estilo que usa a variável
        const cssRule = `
          .font-${font.value.replace(/[^a-zA-Z0-9]/g, '-')} {
            font-family: ${font.cssValue || font.value};
            font-display: swap;
          }
        `;

        if (this.styleElement) {
          if (!this.styleElement.textContent?.includes(cssRule)) {
            this.styleElement.textContent += cssRule;
          }
        }
      } else {
        // Para outras fontes, cria @font-face rule
        const fontFaceRule = `
          @font-face {
            font-family: '${font.value}';
            src: url('${font.fontUrl}');
            font-display: swap;
          }
        `;

        if (this.styleElement && !this.styleElement.textContent?.includes(fontFaceRule)) {
          this.styleElement.textContent += fontFaceRule;
        }
      }

      // Marca como carregada
      this.config.loadedFonts.add(font.value);

      // Se estamos no editor do Puck, força um refresh do estilo
      if (typeof document !== 'undefined' && document.querySelector('.puck-editor')) {
        const event = new CustomEvent('puck:fonts-updated');
        document.dispatchEvent(event);
      }
    } catch (error) {
      console.warn(`Erro ao carregar fonte ${font.label}:`, error);
    }
  }

  /**
   * Retorna todas as fontes disponíveis
   */
  getAllFonts(): FontOption[] {
    return [...this.config.defaultFonts, ...this.config.customFonts];
  }

  /**
   * Retorna apenas fontes customizadas
   */
  getCustomFonts(): FontOption[] {
    return this.config.customFonts;
  }

  /**
   * Encontra uma fonte pelo valor
   */
  getFontByValue(value: string): FontOption | undefined {
    return this.getAllFonts().find(font => font.value === value);
  }

  /**
   * Retorna o valor CSS real para uma fonte
   */
  getFontCSSValue(fontValue: string): string {
    const font = this.getFontByValue(fontValue);
    
    if (!font) {
      return fontValue; // Retorna o valor original se não encontrar
    }

    // Se tem cssValue definido, usa ele
    if (font.cssValue) {
      return font.cssValue;
    }

    // Se é uma variável CSS, retorna como está
    if (fontValue.startsWith('var(')) {
      return fontValue;
    }

    // Para fontes customizadas, adiciona fallback
    if (this.config.customFonts.includes(font)) {
      return `'${fontValue}', ${font.fallback || 'sans-serif'}`;
    }

    // Para fontes padrão, adiciona fallback genérico
    return `'${fontValue}', sans-serif`;
  }

  /**
   * Injeta uma fonte no DOM para drag and drop
   */
  injectFontForDragDrop(fontValue: string): void {
    const font = this.getFontByValue(fontValue);
    
    if (font && font.fontUrl && !this.config.loadedFonts.has(fontValue)) {
      this.loadFont(font);
    }
  }

  /**
   * Cria referência serializada da fonte para salvar
   */
  createFontReference(fontValue: string): FontReference {
    const font = this.getFontByValue(fontValue);
    
    return {
      value: fontValue,
      label: font?.label || fontValue,
      cssValue: this.getFontCSSValue(fontValue),
      isCustom: this.config.customFonts.some(f => f.value === fontValue),
      fontUrl: font?.fontUrl,
      fallback: font?.fallback,
    };
  }

  /**
   * Restaura uma fonte a partir de uma referência
   */
  restoreFontFromReference(reference: FontReference): void {
    if (reference.isCustom && reference.fontUrl) {
      this.addFont({
        value: reference.value,
        label: reference.label,
        cssValue: reference.cssValue,
        fontUrl: reference.fontUrl,
        fallback: reference.fallback,
      });
    }
  }

  /**
   * Limpa todas as fontes customizadas
   */
  clearCustomFonts(): void {
    this.config.customFonts = [];
    this.config.loadedFonts.clear();
    
    if (this.styleElement) {
      this.styleElement.textContent = '';
    }
  }
}

export interface FontReference {
  value: string;
  label: string;
  cssValue: string;
  isCustom: boolean;
  fontUrl?: string;
  fallback?: string;
}

// Instância global do gerenciador
export const FontManager = new FontManagerClass();

// Hook para usar o gerenciador em componentes React
export const useFontManager = () => {
  return {
    addFont: FontManager.addFont.bind(FontManager),
    removeFont: FontManager.removeFont.bind(FontManager),
    getAllFonts: FontManager.getAllFonts.bind(FontManager),
    getCustomFonts: FontManager.getCustomFonts.bind(FontManager),
    getFontByValue: FontManager.getFontByValue.bind(FontManager),
    getFontCSSValue: FontManager.getFontCSSValue.bind(FontManager),
    injectFontForDragDrop: FontManager.injectFontForDragDrop.bind(FontManager),
    createFontReference: FontManager.createFontReference.bind(FontManager),
    restoreFontFromReference: FontManager.restoreFontFromReference.bind(FontManager),
    clearCustomFonts: FontManager.clearCustomFonts.bind(FontManager),
  };
};

export default FontManager;
