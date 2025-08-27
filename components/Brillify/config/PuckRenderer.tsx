import React from 'react';
import { Render } from '@measured/puck';
import { conf } from './index';

interface PuckRendererProps {
  data: any;
}

export const PuckRenderer: React.FC<PuckRendererProps> = ({ data }) => {
  // Garantir que temos a estrutura correta dos dados
  const normalizedData = {
    root: data.root || {
      type: 'root',
      props: {
        title: data.title || 'Página',
        backgroundColor: data.backgroundColor || '#ffffff',
        headerMode: data.headerMode || 'editable'
      }
    },
    content: data.content || [],
    zones: data.zones || {}
  };

  // Debug: log dos dados
  console.log('PuckRenderer - dados normalizados:', normalizedData);

  try {
    return (
      <Render 
        config={conf}
        data={normalizedData}
      />
    );
  } catch (error) {
    console.error('Erro no PuckRenderer:', error);
    return (
      <div style={{ padding: '20px', border: '1px solid red', margin: '10px' }}>
        <h3>Erro na renderização</h3>
        <p>Verifique o console para mais detalhes.</p>
        <pre>{JSON.stringify(normalizedData, null, 2)}</pre>
      </div>
    );
  }
};
