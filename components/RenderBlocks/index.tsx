// components/RenderBlocks.tsx

import React from 'react';
import { Box } from '@mui/material';
import componentsMap from '../componentsMap';
import { conf } from '../Brillify/config';

interface BlockItem {
  id: string;
  type: string;
  theme: string;
  props: Record<string, any>;
}

interface RenderBlocksProps {
  blocks: BlockItem[];
}

const RenderBlocks: React.FC<RenderBlocksProps> = ({ blocks }) => {
  const renderSlot = (childrenBlocks: BlockItem[] | undefined) => {
    const SlotComponent: React.FC<any> = ({ style, className }) => (
      <Box style={style} className={className}>
        <RenderBlocks blocks={childrenBlocks || []} />
      </Box>
    );
    return SlotComponent;
  };

  const transformProps = (block: BlockItem) => {
    const props = { ...(block.props || {}) } as Record<string, any>;

    // Aliases de tipos
    const type = block.type === 'Flex' ? 'Container' : block.type;

    // Ajustes específicos por tipo para compatibilidade
    if (type === 'Space') {
      if (!('size' in props) && 'height' in props) props.size = props.height;
    }

    if (type === 'Grid') {
      if (!('numColumns' in props) && 'columns' in props) props.numColumns = props.columns;
    }

    if (type === 'BannerPrimary') {
      if (typeof props.fullWidth === 'boolean') props.fullWidth = props.fullWidth ? 'true' : 'false';
    }

    // Slots: sempre fornecemos renderizadores recursivos quando houver conteúdo
    props.items = renderSlot(block.content);
    props.content = renderSlot(block.content);

    // Propriedades esperadas pelo render do puck (mínimo necessário)
    props.puck = props.puck || { isEditing: false, dragRef: undefined };

    return { type, props } as { type: string; props: Record<string, any> };
  };

  return (
    <>
      {blocks.map((block) => {
        const { type, props } = transformProps(block);

        // 1) Tenta pelo mapeamento legado por tema
        const LegacyComponent = componentsMap[block.theme]?.[type];
        if (LegacyComponent) {
          return (
            <Box key={block.id}>
              <LegacyComponent {...props} />
            </Box>
          );
        }

        // 2) Fallback: usa novo mapeamento do Brillify (config) chamando o render do componente
        const PuckComponent = (conf as any)?.components?.[type];
        if (PuckComponent && typeof PuckComponent.render === 'function') {
          return (
            <Box key={block.id}>
              {PuckComponent.render(props)}
            </Box>
          );
        }

        console.warn(`Componente não encontrado: ${block.theme}.${type}`);
        return null;
      })}
    </>
  );
};

export default RenderBlocks;
