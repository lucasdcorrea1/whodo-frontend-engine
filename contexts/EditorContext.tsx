import React, { createContext, useContext, useState, useCallback } from 'react';
import { BlockDefinition, FlowDefinition, Connection } from '@/types/BlockTypes';

interface EditorContextType {
  blocks: BlockDefinition[];
  flows: FlowDefinition[];
  selectedBlock: BlockDefinition | null;
  addBlock: (block: BlockDefinition) => void;
  removeBlock: (blockId: string) => void;
  updateBlock: (blockId: string, updates: Partial<BlockDefinition>) => void;
  addConnection: (connection: Connection) => void;
  removeConnection: (connectionId: string) => void;
  selectBlock: (block: BlockDefinition | null) => void;
}

const EditorContext = createContext<EditorContextType | undefined>(undefined);

export const EditorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [blocks, setBlocks] = useState<BlockDefinition[]>([]);
  const [flows, setFlows] = useState<FlowDefinition[]>([]);
  const [selectedBlock, setSelectedBlock] = useState<BlockDefinition | null>(null);

  const addBlock = useCallback((block: BlockDefinition) => {
    setBlocks(prev => [...prev, block]);
  }, []);

  const removeBlock = useCallback((blockId: string) => {
    setBlocks(prev => prev.filter(block => block.id !== blockId));
  }, []);

  const updateBlock = useCallback((blockId: string, updates: Partial<BlockDefinition>) => {
    setBlocks(prev =>
      prev.map(block => (block.id === blockId ? { ...block, ...updates } : block))
    );
  }, []);

  const addConnection = useCallback((connection: Connection) => {
    setFlows(prev => {
      const currentFlow = prev[0]; // Simplificado para um único fluxo
      if (!currentFlow) return prev;

      return [
        {
          ...currentFlow,
          connections: [...currentFlow.connections, connection],
        },
      ];
    });
  }, []);

  const removeConnection = useCallback((connectionId: string) => {
    setFlows(prev => {
      const currentFlow = prev[0];
      if (!currentFlow) return prev;

      return [
        {
          ...currentFlow,
          connections: currentFlow.connections.filter(conn => conn.id !== connectionId),
        },
      ];
    });
  }, []);

  const selectBlock = useCallback((block: BlockDefinition | null) => {
    setSelectedBlock(block);
  }, []);

  return (
    <EditorContext.Provider
      value={{
        blocks,
        flows,
        selectedBlock,
        addBlock,
        removeBlock,
        updateBlock,
        addConnection,
        removeConnection,
        selectBlock,
      }}
    >
      {children}
    </EditorContext.Provider>
  );
};

export const useEditor = () => {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error('useEditor must be used within an EditorProvider');
  }
  return context;
}; 