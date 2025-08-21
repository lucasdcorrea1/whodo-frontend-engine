# Sistema de Fontes com Drag and Drop

Este sistema permite gerenciar fontes de forma global e usar drag and drop com suporte completo a fontes customizadas.

## Componentes Principais

### 1. FontManager
Gerenciador global de fontes que permite:
- Adicionar/remover fontes customizadas
- Injeção dinâmica de fontes no DOM
- Criação de referências serializadas para salvar/carregar
- Suporte a Google Fonts e fontes customizadas

### 2. TypographyField
Campo de configuração de tipografia atualizado que:
- Usa o FontManager para obter fontes disponíveis
- Cria automaticamente referências de fonte
- Suporta injeção automática para drag and drop

### 3. useDragDropFonts
Hook que facilita o uso de fontes em sistemas de drag and drop:
- Prepara configurações para arrastar
- Restaura configurações ao soltar
- Aplica estilos dinamicamente

## Como Usar

### Uso Básico do TypographyField

```tsx
import { TypographyField, TypographyConfig } from './customfield';

const [typography, setTypography] = useState<TypographyConfig>({
  fontFamily: "Hero Section",
  weight: "Medium",
  size: "24px",
  color: "#000000",
  align: "left",
});

return (
  <TypographyField
    value={typography}
    onChange={setTypography}
  />
);
```

### Adicionando Fontes Customizadas

```tsx
import { useFontManager } from './customfield';

const fontManager = useFontManager();

// Adicionar uma fonte do Google Fonts
fontManager.addFont({
  value: "Dancing Script",
  label: "Dancing Script",
  fontUrl: "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&display=swap",
  cssValue: "Dancing Script, cursive",
  fallback: "cursive"
});
```

### Drag and Drop

```tsx
import { useDragDropFonts, DragDropFontConfig } from './customfield';

const { prepareFontForDragDrop, restoreFontFromDragDrop } = useDragDropFonts();

// Ao iniciar o drag
const handleDragStart = (e: React.DragEvent) => {
  const config = prepareFontForDragDrop(typography);
  e.dataTransfer.setData('application/font-config', JSON.stringify(config));
};

// Ao fazer drop
const handleDrop = (e: React.DragEvent) => {
  const configData = e.dataTransfer.getData('application/font-config');
  const config: DragDropFontConfig = JSON.parse(configData);
  const restoredTypography = restoreFontFromDragDrop(config);
  setTypography(restoredTypography);
};
```

### Salvando e Carregando Configurações

```tsx
import { useDragDropFonts } from './customfield';

const { prepareFontForDragDrop, restoreFontFromDragDrop } = useDragDropFonts();

// Salvar
const saveConfig = () => {
  const config = prepareFontForDragDrop(typography);
  localStorage.setItem('font-config', JSON.stringify(config));
};

// Carregar
const loadConfig = () => {
  const saved = localStorage.getItem('font-config');
  if (saved) {
    const config = JSON.parse(saved);
    const typography = restoreFontFromDragDrop(config);
    setTypography(typography);
  }
};
```

## Estrutura de Dados

### TypographyConfig
```tsx
{
  fontFamily: string;           // Nome da fonte
  weight: string;              // Peso da fonte
  size: string;                // Tamanho da fonte
  color: string;               // Cor da fonte
  align: "left" | "center" | "right" | "justify";
  fontReference?: FontReference; // Referência completa da fonte
}
```

### FontReference
```tsx
{
  value: string;        // Valor identificador da fonte
  label: string;        // Nome para exibição
  cssValue: string;     // Valor CSS real
  isCustom: boolean;    // Se é uma fonte customizada
  fontUrl?: string;     // URL para carregar a fonte
  fallback?: string;    // Fonte de fallback
}
```

### DragDropFontConfig
```tsx
{
  fontFamily: string;      // Nome da fonte
  fontReference: FontReference; // Referência completa
  cssValue: string;        // Valor CSS pronto para uso
}
```

## Benefícios

1. **Injeção Dinâmica**: Fontes são carregadas automaticamente quando necessário
2. **Serialização Completa**: Todas as informações necessárias são salvas na referência
3. **Compatibilidade com Drag and Drop**: Sistema preparado para arrastar e soltar
4. **Gerenciamento Global**: Uma única fonte de verdade para todas as fontes
5. **Fallbacks Automáticos**: Sistema de fallback para fontes não carregadas
6. **Performance**: Fontes são carregadas apenas quando necessário

## Exemplo Completo

Veja o arquivo `DragDropFontExample.tsx` para um exemplo completo de implementação.
