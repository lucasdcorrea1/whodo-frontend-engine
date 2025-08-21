import React from 'react';
import { Box } from '@mui/material';
import { Droppable, Draggable } from 'react-beautiful-dnd';
// import RenderBlocks from '@/components/RenderBlocks';

interface GridColumnProps {
  id: string;
  width?: number;
  children?: any[];
  style?: React.CSSProperties;
  isDropZone?: boolean;
}

const GridColumn: React.FC<GridColumnProps> = ({ 
  id,
  width = 12,
  children = [],
  style = {},
  isDropZone = true
}) => {
  return (
    <Box
      sx={{
        height: '100%',
        minHeight: '100px',
        border: isDropZone ? '2px dashed rgba(0,0,0,0.1)' : 'none',
        borderRadius: 1,
        p: 1,
        transition: 'all 0.2s',
        '&:hover': {
          border: isDropZone ? '2px dashed rgba(0,0,0,0.3)' : 'none',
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
                      mb: 1,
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

export default GridColumn; 