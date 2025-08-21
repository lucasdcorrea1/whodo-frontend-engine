import React from 'react';
import { Box } from '@mui/material';
import { Droppable, Draggable } from 'react-beautiful-dnd';
// import RenderBlocks from '@/components/RenderBlocks';

interface ContainerProps {
  id: string;
  direction?: 'row' | 'column';
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around';
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  spacing?: number;
  padding?: number;
  background?: string;
  children?: any[];
  style?: React.CSSProperties;
}

const Container: React.FC<ContainerProps> = ({
  id,
  direction = 'column',
  justify = 'flex-start',
  align = 'stretch',
  spacing = 2,
  padding = 2,
  background,
  children = [],
  style = {}
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: direction,
        justifyContent: justify,
        alignItems: align,
        gap: spacing,
        p: padding,
        backgroundColor: background,
        minHeight: '100px',
        width: '100%',
        borderRadius: 1,
        border: '2px dashed rgba(0,0,0,0.1)',
        transition: 'all 0.2s',
        '&:hover': {
          border: '2px dashed rgba(0,0,0,0.3)',
        },
        ...style
      }}
    >
      <Droppable droppableId={id}>
        {(provided, snapshot) => (
          <Box
            ref={provided.innerRef}
            {...provided.droppableProps}
            sx={{
              minHeight: '50px',
              width: '100%',
              display: 'flex',
              flexDirection: direction,
              gap: spacing,
              backgroundColor: snapshot.isDraggingOver ? 'rgba(0,0,0,0.05)' : 'transparent',
              transition: 'background-color 0.2s'
            }}
          >
            {Array.isArray(children) && children.map((child, index) => (
              <Draggable key={child.id} draggableId={child.id} index={index}>
                {(provided, snapshot) => (
                  <Box
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    sx={{
                      flex: direction === 'row' ? 1 : 'unset',
                      width: '100%',
                      transform: snapshot.isDragging ? 'scale(1.02)' : 'none',
                      transition: 'transform 0.2s'
                    }}
                  >
                    {/* <RenderBlocks blocks={[child]} /> */}
                  </Box>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </Box>
        )}
      </Droppable>
    </Box>
  );
};

export default Container; 