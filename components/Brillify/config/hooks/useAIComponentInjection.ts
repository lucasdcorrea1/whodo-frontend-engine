import { useEffect, useCallback } from 'react';

interface ComponentToInject {
  type: string;
  props: Record<string, any>;
}

interface PuckDataStructure {
  content: any[];
  root?: {
    type: string;
    props: Record<string, any>;
  };
  zones?: Record<string, any[]>;
}

interface InjectionEvent {
  components?: ComponentToInject[];
  puckData?: PuckDataStructure;
  generatorId?: string;
  zone?: string;
  replaceMode?: boolean;
}

/**
 * Hook para injetar componentes ou estrutura completa gerada pela IA no Puck Editor
 * 
 * @param onInsert - Callback que recebe os dados processados
 * @param generateId - Função para gerar IDs únicos
 */
export function useAIComponentInjection(
  onInsert: (data: any, replaceMode: boolean) => void,
  generateId: () => string
) {
  const processComponent = useCallback((component: any): any => {
    const processed: any = {
      type: component.type,
      props: { ...component.props }
    };

    // Gera ID único se não existir
    if (!processed.props.id) {
      processed.props.id = generateId();
    }

    // Processa items (slot children) recursivamente
    if (component.props.items && Array.isArray(component.props.items)) {
      processed.props.items = component.props.items.map((child: any) => 
        processComponent(child)
      );
    }

    return processed;
  }, [generateId]);

  const processPuckData = useCallback((puckData: PuckDataStructure): PuckDataStructure => {
    console.log('🔄 [AI Injection] Processando estrutura completa do Puck...');
    
    const processed: PuckDataStructure = {
      content: puckData.content?.map(comp => processComponent(comp)) || [],
      root: puckData.root || { type: "root", props: { type: "root" } },
      zones: {}
    };

    // Processa as zones
    if (puckData.zones) {
      for (const [zoneName, zoneComponents] of Object.entries(puckData.zones)) {
        if (Array.isArray(zoneComponents)) {
          processed.zones![zoneName] = zoneComponents.map(comp => processComponent(comp));
        }
      }
    }

    console.log('✅ [AI Injection] Estrutura processada:', processed);
    return processed;
  }, [processComponent]);

  const handlePuckDataInsertion = useCallback((event: CustomEvent<InjectionEvent>) => {
    const { puckData, replaceMode = false } = event.detail;
    
    if (!puckData) {
      console.warn('[AI Injection] Nenhum dado Puck para inserir');
      return;
    }

    console.log('🎨 [AI Injection] Processando estrutura Puck completa');
    console.log(`📋 [AI Injection] Modo: ${replaceMode ? 'SUBSTITUIR' : 'ADICIONAR'}`);

    const processedData = processPuckData(puckData);
    
    console.log('✅ [AI Injection] Dados prontos para inserção');
    onInsert(processedData, replaceMode);
  }, [onInsert, processPuckData]);

  const handleComponentsInsertion = useCallback((event: CustomEvent<InjectionEvent>) => {
    const { components, replaceMode = false } = event.detail;
    
    if (!components || !Array.isArray(components) || components.length === 0) {
      console.warn('[AI Injection] Nenhum componente para inserir');
      return;
    }

    console.log('🎨 [AI Injection] Processando componentes:', components);
    console.log(`📋 [AI Injection] Modo: ${replaceMode ? 'SUBSTITUIR' : 'ADICIONAR'}`);

    const processedComponents = components.map(comp => processComponent(comp));
    
    console.log('✅ [AI Injection] Componentes processados:', processedComponents);
    onInsert({ content: processedComponents }, replaceMode);
  }, [onInsert, processComponent]);

  useEffect(() => {
    // Escuta eventos de inserção de estrutura completa
    const puckDataListener = (event: Event) => {
      handlePuckDataInsertion(event as CustomEvent<InjectionEvent>);
    };

    // Escuta eventos de inserção de componentes (backward compatibility)
    const componentsListener = (event: Event) => {
      handleComponentsInsertion(event as CustomEvent<InjectionEvent>);
    };

    window.addEventListener('puck:insert-puck-data', puckDataListener);
    window.addEventListener('puck:insert-components', componentsListener);
    
    console.log('🎧 [AI Injection] Hook registrado para ambos os eventos');

    return () => {
      window.removeEventListener('puck:insert-puck-data', puckDataListener);
      window.removeEventListener('puck:insert-components', componentsListener);
      console.log('🔇 [AI Injection] Hooks removidos');
    };
  }, [handlePuckDataInsertion, handleComponentsInsertion]);
}

/**
 * Função auxiliar para converter componentes da IA no formato do Puck
 */
export function convertAIComponentsToPuck(
  components: ComponentToInject[],
  generateId: () => string
): any[] {
  const convert = (component: ComponentToInject): any => {
    const puckComponent: any = {
      type: component.type,
      props: { ...component.props }
    };

    if (!puckComponent.props.id) {
      puckComponent.props.id = generateId();
    }

    if (component.props.items && Array.isArray(component.props.items)) {
      puckComponent.props.items = component.props.items.map((child: any) => 
        convert(child)
      );
    }

    return puckComponent;
  };

  return components.map(comp => convert(comp));
}



