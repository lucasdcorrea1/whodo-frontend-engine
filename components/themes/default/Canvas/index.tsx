import React, { useState, useRef } from 'react';
import { Box, IconButton } from '@mui/material';
import { Droppable } from 'react-beautiful-dnd';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import CanvasText from './components/CanvasText';
import CanvasImage from './components/CanvasImage';

interface CanvasProps {
  id: string;
  children?: any[];
  style?: React.CSSProperties;
  height?: number | string;
  background?: string;
}

interface Position {
  x: number;
  y: number;
}

const Canvas: React.FC<CanvasProps> = ({
  id,
  children = [],
  style = {},
  height = 500,
  background = '#f5f5f5'
}) => {
  const [positions, setPositions] = useState<Record<string, Position>>({});
  const [dragging, setDragging] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Função para calcular a posição relativa ao canvas
  const calculatePosition = (clientX: number, clientY: number): Position => {
    if (!canvasRef.current) return { x: 0, y: 0 };
    
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(clientX - rect.left, rect.width - 100)),
      y: Math.max(0, Math.min(clientY - rect.top, rect.height - 50))
    };
  };

  // Função para lidar com o drag do mouse
  const handleMouseMove = (e: React.MouseEvent, childId: string) => {
    if (dragging === childId) {
      const pos = calculatePosition(e.clientX, e.clientY);
      setPositions(prev => ({
        ...prev,
        [childId]: pos
      }));
    }
  };

  // Função para renderizar o componente correto
  const renderComponent = (child: any) => {
    switch (child.type) {
      case 'Text':
        return <CanvasText {...child.props} />;
      case 'Image':
        return <CanvasImage {...child.props} />;
      default:
        return null;
    }
  };

  return (
    <Box
      ref={canvasRef}
      sx={{
        position: 'relative',
        height,
        backgroundColor: background,
        border: '2px dashed rgba(0,0,0,0.1)',
        borderRadius: 2,
        overflow: 'hidden',
        transition: 'all 0.2s',
        '&:hover': {
          border: '2px dashed rgba(0,0,0,0.3)',
        },
        ...style
      }}
      onMouseMove={e => {
        if (dragging) {
          handleMouseMove(e, dragging);
        }
      }}
      onMouseUp={() => setDragging(null)}
      onMouseLeave={() => setDragging(null)}
    >
      <Droppable droppableId={id}>
        {(provided, snapshot) => (
          <Box
            ref={provided.innerRef}
            {...provided.droppableProps}
            sx={{
              height: '100%',
              width: '100%',
              position: 'relative',
              backgroundColor: snapshot.isDraggingOver ? 'rgba(0,0,0,0.05)' : 'transparent',
              transition: 'background-color 0.2s'
            }}
          >
            {Array.isArray(children) && children.map((child, index) => {
              const pos = positions[child.id] || {
                x: Math.max(0, (canvasRef.current?.clientWidth || 500) / 2 - 100),
                y: Math.max(0, ((index + 1) * 50))
              };
              
              return (
                <Box
                  key={child.id}
                  sx={{
                    position: 'absolute',
                    left: pos.x,
                    top: pos.y,
                    zIndex: dragging === child.id ? 1000 : 1,
                    '&:hover': {
                      '& .drag-handle': {
                        opacity: 1
                      }
                    }
                  }}
                >
                  <Box
                    className="drag-handle"
                    sx={{
                      position: 'absolute',
                      top: -20,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      opacity: 0,
                      transition: 'opacity 0.2s',
                      cursor: 'move',
                      zIndex: 1,
                      bgcolor: 'background.paper',
                      borderRadius: '4px',
                      boxShadow: 1
                    }}
                    onMouseDown={(e) => {
                      e.stopPropagation();
                      setDragging(child.id);
                    }}
                  >
                    <IconButton size="small">
                      <DragIndicatorIcon fontSize="small" />
                    </IconButton>
                  </Box>
                  <Box
                    onMouseDown={() => setDragging(child.id)}
                  >
                    {renderComponent(child)}
                  </Box>
                </Box>
              );
            })}
            {provided.placeholder}
          </Box>
        )}
      </Droppable>
    </Box>
  );
};

export default Canvas; 