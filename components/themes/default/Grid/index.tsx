import React from 'react';
import { Grid as MuiGrid, Box } from '@mui/material';
// import RenderBlocks from '@/components/RenderBlocks';

interface GridProps {
  columns?: number;
  spacing?: number;
  children?: any[];
  style?: React.CSSProperties;
}

const Grid: React.FC<GridProps> = ({ columns = 12, spacing = 2, children = [], style = {} }) => {
  // Função para renderizar o conteúdo de uma coluna
  const renderColumnContent = (child: any) => {
    if (!child) return null;

    // Se for um array de blocos, usa o RenderBlocks
    // if (Array.isArray(child)) {
    //   return <RenderBlocks blocks={child} />;
    // }

    // Se for um objeto com type e props, é um componente do nosso sistema
    if (child.type && child.props) {
      const { type, props } = child;
      if (type === 'GridColumn') {
        return (
          <Box sx={{ 
            height: '100%',
            minHeight: '50px',
            border: props.isDropZone ? '2px dashed #ccc' : 'none',
            borderRadius: 1,
            p: 1,
          }}>
            {props.children && renderColumnContent(props.children)}
          </Box>
        );
      }
    }

    // Se for qualquer outro conteúdo, retorna como está
    return child;
  };

  return (
    <Box sx={{ width: '100%', ...style }}>
      <MuiGrid container spacing={spacing}>
        {children.map((child, index) => {
          const colWidth = child?.props?.width || Math.floor(12 / columns);
          
          return (
            <MuiGrid item xs={12} md={colWidth} key={index}>
              <Box sx={{ 
                minHeight: '50px',
                height: '100%',
                position: 'relative',
              }}>
                {renderColumnContent(child)}
              </Box>
            </MuiGrid>
          );
        })}
      </MuiGrid>
    </Box>
  );
};

export default Grid; 