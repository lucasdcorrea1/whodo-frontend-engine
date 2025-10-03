import React, { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/router';
import {
  Box,
  Alert,
  Snackbar,
  Tooltip,
  IconButton,
  Button,
} from '@mui/material';
import { ActionBar, Puck } from '@measured/puck';
import { conf } from '@/components/Brillify/config';
import { brillifyStyles } from '@/components/Brillify/style';
import '@measured/puck/puck.css';
import '@/components/Brillify/config/styles/globalFonts.css';
import { FontProvider } from '@/components/Brillify/config/providers/FontProvider';
import { FieldList } from '@/components/fields/FieldList/FieldList';
import { AccordionProvider, CustomAccordion } from '@/components/fields/AccordeonField/AccordeonField';
import EditIcon from '@mui/icons-material/Edit';
import { ComponentItem } from '../../components/Brillify/config/components/ComponentItem';
import { api } from '@/service/api/Api';
import { BsEye } from 'react-icons/bs';
import { useAIComponentInjection } from '@/components/Brillify/config/hooks/useAIComponentInjection';
import { AIGeneratorModal } from '@/components/Brillify/config/components/AIGeneratorModal';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

const initialData = {
  root: {
    type: "root",
  },
  props: {},
  content: []
  }
;

interface PuckItem {
  id: string;
  type: string;
  props: Record<string, any>;
  content?: PuckItem[];
}

interface PuckData {
  content: PuckItem[];
}

const BrillifyEditor: React.FC = () => {
  const { url, token } = useRouter().query;

  const normalizeUrl = (url: string) => url.replace('/', '');

  const [editorData, setEditorData] = useState<any>({});
  const [puckKey, setPuckKey] = useState(0); // Chave para forçar re-render do Puck
  const [notification, setNotification] = useState({
    open: false,
    message: '',
    type: 'success' as 'success' | 'error'
  });
  const [aiModalOpen, setAiModalOpen] = useState(false);

  const generateUniqueId = () => {
    return `component-${Math.random().toString(36).substr(2, 9)}`;
  };

  const addUniqueIdsToData = (data: any) => {
    if (!data) return data;

    const newData = { ...data };

    if (newData.data?.content) {
      newData.data.content = newData.data.content.map((item: any) => {
        const newItem = { ...item };
        if (!newItem.id) {
          newItem.id = generateUniqueId();
        }
        return addUniqueIdsToData(newItem);
      });
    }

    return newData;
  };

  // Remove prefixo "root:" dos nomes de zonas se existir
  const cleanZoneNames = (zones: Record<string, any[]>): Record<string, any[]> => {
    const cleanedZones: Record<string, any[]> = {};
    
    for (const [zoneName, components] of Object.entries(zones)) {
      // Remove "root:" do início do nome se existir
      const cleanName = zoneName.replace(/^root:/, '');
      cleanedZones[cleanName] = components;
      
      if (zoneName !== cleanName) {
        console.log(`🧹 [Clean] Zona renomeada: "${zoneName}" → "${cleanName}"`);
      }
    }
    
    return cleanedZones;
  };

  const prepareIncomingData = (incoming: any) => {
    console.log('🔧 [Prepare] Entrada:', {
      hasContent: !!incoming?.content,
      contentLength: incoming?.content?.length,
      hasZones: !!incoming?.zones,
      zonesKeys: Object.keys(incoming?.zones || {})
    });

    // Limpa os nomes das zonas (remove "root:" se existir) 
    const cleanedZones = incoming?.zones ? cleanZoneNames(incoming.zones) : {};

    // Valida componentes do content
    const validatedContent = Array.isArray(incoming?.content) 
      ? incoming.content.map(validateComponent).filter((c: any) => c !== null)
      : [];

    // Valida componentes das zones
    const validatedZones: Record<string, any[]> = {};
    for (const [zoneName, components] of Object.entries(cleanedZones)) {
      if (Array.isArray(components)) {
        validatedZones[zoneName] = components
          .map(validateComponent)
          .filter((c: any) => c !== null);
        console.log(`✅ [Prepare] Zona "${zoneName}" validada: ${validatedZones[zoneName].length} componentes`);
      }
    }

    console.log(`✅ [Prepare] Content validado: ${validatedContent.length} componentes`);

    return {
      ...incoming,
      content: validatedContent,
      zones: validatedZones
    };
  };

  // Valida e garante que cada componente tem a estrutura correta
  const validateComponent = (component: any): any => {
    if (!component || typeof component !== 'object') {
      console.warn('⚠️ [Validate] Componente inválido:', component);
      return null;
    }

    if (!component.type) {
      console.warn('⚠️ [Validate] Componente sem type:', component);
      return null;
    }

    // Garante que props existe e tem id
    const props = { ...(component.props || {}) };
    if (!props.id) {
      props.id = generateUniqueId();
      console.log(`🔑 [Validate] ID gerado para componente ${component.type}: ${props.id}`);
    }

    // Preserva todas as propriedades extras que possam existir
    return {
      ...component,
      type: component.type,
      props
    };
  };

  const handleAIComponentInsertion = useCallback((data: any, replaceMode: boolean) => {
    console.log('📥 [Editor] Recebendo dados da IA:', data);
    console.log(`📋 [Editor] Modo: ${replaceMode ? 'SUBSTITUIR' : 'ADICIONAR'}`);
    
    setEditorData((prevData: any) => {
      let newData = { ...prevData };
      let totalComponents = 0;

      // Prepara e valida os dados recebidos
      const preparedData = prepareIncomingData(data || {});
      
      if (replaceMode) {
        console.log('🔄 [Editor] Substituindo toda a estrutura da página...');

        // Merge do root
        const nextRoot = {
          type: 'root',
          props: {
            title: preparedData.root?.props?.title || prevData.root?.props?.title || 'Página',
            backgroundColor: preparedData.root?.props?.backgroundColor || prevData.root?.props?.backgroundColor || '#ffffff',
            headerMode: preparedData.root?.props?.headerMode || prevData.root?.props?.headerMode || 'editable',
            type: 'root'
          }
        };

        // Mescla zones: preserva zones existentes e adiciona/sobrescreve com as novas
        const mergedZones = { ...(prevData.zones || {}) };
        
        // Adiciona/sobrescreve zones que vieram da IA
        for (const [zoneName, components] of Object.entries(preparedData.zones || {})) {
          if (Array.isArray(components) && components.length > 0) {
            mergedZones[zoneName] = components;
            console.log(`📍 [Editor] Zona "${zoneName}" atualizada: ${components.length} componentes`);
          }
        }

        newData = {
          content: preparedData.content, // SUBSTITUI o content
          root: nextRoot,
          zones: mergedZones
        };

        totalComponents = preparedData.content.length;
        console.log(`✅ [Editor] Content substituído: ${totalComponents} componentes`);
        console.log(`🔍 [Editor] Preview:`, preparedData.content.map((c: any) => c.type));
      } else {
        console.log('➕ [Editor] Adicionando componentes ao final da página...');

        // ADICIONA ao content existente
        newData.content = [
          ...(prevData.content || []),
          ...preparedData.content
        ];

        // Mescla zones (adiciona novas, preserva existentes)
        if (!newData.zones) newData.zones = {};
        for (const [zoneName, components] of Object.entries(preparedData.zones || {})) {
          if (Array.isArray(components) && components.length > 0) {
            if (!newData.zones[zoneName]) newData.zones[zoneName] = [];
            newData.zones[zoneName] = [
              ...newData.zones[zoneName],
              ...components
            ];
            console.log(`📍 [Editor] Zona "${zoneName}": ${components.length} componentes adicionados`);
          }
        }

        // Garante root válido
        if (!newData.root) {
          newData.root = preparedData.root || prevData.root || { type: 'root', props: { type: 'root' } };
        }

        totalComponents = preparedData.content.length;
        console.log(`✅ [Editor] ${totalComponents} componentes adicionados ao content`);
        console.log(`📊 [Editor] Total no content: ${newData.content.length}`);
      }
      
      console.log('✅ [Editor] Dados processados no editor');
      console.log('📊 [Editor] Nova estrutura:', {
        content: newData.content?.length || 0,
        zones: Object.keys(newData.zones || {}).length
      });
      
      // Debug: Mostra a estrutura completa que será passada ao Puck
      console.log('🔍 [Editor] Estrutura completa a ser renderizada:', JSON.stringify(newData, null, 2).substring(0, 500));
      
      // Força re-render do Puck
      setPuckKey(prev => prev + 1);
      console.log('🔄 [Editor] Forçando re-render do Puck Editor...');
      
      setNotification({
        open: true,
        message: replaceMode 
          ? `Página substituída com sucesso! ${totalComponents} componente(s) gerado(s).`
          : `${totalComponents} componente(s) adicionado(s) com sucesso!`,
        type: 'success'
      });
      
      return newData;
    });
  }, []);

  // Registra o hook de injeção
  useAIComponentInjection(handleAIComponentInsertion, generateUniqueId);

  useEffect(() => {
    if (!token) return;

    const tokenUrl = token.toString().split('/');
    const tokenSite = tokenUrl[tokenUrl.length - 1];
    const tokenValue = tokenUrl[tokenUrl.length - 2];

    const fetchData = async () => {
      const response = await api.get(`/websites/${tokenSite}/url/${normalizeUrl(url as string)}`, {
        headers: {
          'X-Resource-Token': `${tokenValue}`,
        }
      });

      console.log('📡 [Editor] Dados recebidos do backend:', response);
      const parsedData = JSON.parse(response.data.page_config.json_config);
      console.log('📄 [Editor] Dados parseados da página:', parsedData);
      console.log('📊 [Editor] Estrutura inicial:', {
        hasContent: !!parsedData?.content,
        contentLength: parsedData?.content?.length,
        hasZones: !!parsedData?.zones,
        zonesKeys: Object.keys(parsedData?.zones || {}),
      });
      
      // NÃO normaliza dados iniciais - eles já vêm no formato correto do backend
      setEditorData(parsedData || initialData);
    }
    fetchData();
  }, [url, token]);

  // Aguarda os dados serem carregados
  if (!editorData.content) return <div>Carregando...</div>;

  const handlePublish = async (data: any) => {
    const dataWithIds = addUniqueIdsToData(data);

    if (!token) return;

    const tokenUrl = token.toString().split('/');
    const tokenSite = tokenUrl[tokenUrl.length - 1];
    const tokenValue = tokenUrl[tokenUrl.length - 2];

    api.post(`/websites/${tokenSite}/url/${url}`, dataWithIds, {
      headers: {
        'X-Resource-Token': `${tokenValue}`,
      }
    }).then((r) => {
      setEditorData(dataWithIds);
      setNotification({
        open: true,
        message: 'Página publicada com sucesso',
        type: 'success'
      });
    }).catch((error) => {
      console.log({ error })
      setNotification({
        open: true,
        message: 'Erro ao publicar página, atualize a página e tente novamente',
        type: 'error'
      });
    });
  }

  // useEffect(() => {
  //   const handleBeforeUnload = (event: BeforeUnloadEvent) => {
  //     event.preventDefault();
  //     event.returnValue = 'Tem certeza que deseja recarregar a página? Suas alterações podem ser perdidas.';
  //     return 'Tem certeza que deseja recarregar a página? Suas alterações podem ser perdidas.';
  //   };

  //   window.addEventListener('beforeunload', handleBeforeUnload);

  //   return () => {
  //     window.removeEventListener('beforeunload', handleBeforeUnload);
  //   };
  // }, []);

  return (
    <>
      <Box sx={brillifyStyles.editorArea}>
        <FontProvider>
        <AccordionProvider>
          <Puck
            key={puckKey}
            iframe={{
              enabled: false
            }}
            config={conf}
            data={editorData}
            headerPath={`/${(url as string)}`}
            headerTitle={`${(url as string)}`}
            onPublish={handlePublish}
            onChange={(data) => {
              const dataWithIds = addUniqueIdsToData(data);
              setEditorData(dataWithIds);
            }}
            overrides={{
              actionBar: ({ children, label, actions, selectedComponent }: {
                children: React.ReactNode;
                label?: string;
                actions?: {
                  setData: (updater: (data: PuckData) => PuckData) => void;
                  setUi: (ui: { editMode?: boolean; activeField?: string }) => void;
                };
                selectedComponent?: string;
              }) => {
                const isTextComponent = label === "Text";

                const handleEdit = (e: React.SyntheticEvent) => {
                  e.preventDefault();
                  e.stopPropagation();

                  if (!actions?.setUi) return;

                  // Abre o painel e ativa o campo de texto
                  actions.setUi({ 
                    editMode: true,
                    activeField: "text" // Isso abre o accordeon do campo específico
                  });
                };

                return (
                  <ActionBar>
                    {children}
                    {isTextComponent && (
                      <Tooltip title="Editar texto">
                        <ActionBar.Action
                          label="Editar texto"
                          onClick={handleEdit}
                        >
                          <EditIcon fontSize="small" />
                        </ActionBar.Action>
                      </Tooltip>
                    )}
                    
                  </ActionBar>
                );
              },
              headerActions: ({ children }) => (
                <>
                  <Button 
                    variant="contained"
                    onClick={() => setAiModalOpen(true)}
                    sx={{
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      color: "white",
                      fontWeight: 600,
                      textTransform: "none",
                      boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
                      "&:hover": {
                        background: "linear-gradient(135deg, #5568d3 0%, #6a3f8f 100%)",
                        boxShadow: "0 6px 16px rgba(102, 126, 234, 0.5)",
                      }
                    }}
                  >
                    <AutoAwesomeIcon sx={{ mr: 1, fontSize: 20 }} />
                    Gerador IA
                  </Button>
                  <Button 
                    variant="outlined"
                    onClick={() => {
                      window.open(url as string)
                    }}
                  >
                    <BsEye style={{marginRight: 12}}/>
                    Ver página
                  </Button>
                  {children}
                </>
              ),
              // actionBar: ({ children, label }) => (
              //   <ActionBar>
              //    
              //   </ActionBar>
              // ),
              components: ({ children }) => <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>{children}</Box>,
              componentItem: (props) => {
                const { children, name } = props;
                const fullName = React.isValidElement(children) 
                ? children.props?.children?.props?.children?.[0]?.props?.children 
                : '';

                return (
                  <>
                    <ComponentItem name={name} fullName={fullName}/>
                    {/* {props.children} */}
                  </>
                )
              }
              // fields: ({ children }) => {
              //   return <FieldList children={children}/>;
              // },
              // fieldLabel: ({ label, children, icon }) => (
              //   <CustomAccordion 
              //     label={label} 
              //     icon={icon}
              //     panelId={`panel-${label}`}
              //   >
              //     {children}
              //   </CustomAccordion>
              // ),
            }}
            viewports={[
              {
                width: 1440,
                height: "auto",
                label: "Desktop",
              },
              {
                width: 768,
                height: "auto",
                label: "Tablet",
              },
              {
                width: 375,
                height: "auto",
                label: "Mobile",
              }
            ]}
          />
        </AccordionProvider>
        </FontProvider>
      </Box>

      <Snackbar
        open={notification.open}
        autoHideDuration={6000}
        onClose={() => setNotification({ ...notification, open: false })}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert 
          onClose={() => setNotification({ ...notification, open: false })} 
          severity={notification.type}
          sx={{ width: '100%' }}
        >
          {notification.message}
        </Alert>
      </Snackbar>

      {/* Modal do Gerador IA */}
      <AIGeneratorModal 
        open={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
      />
    </>
  );
};

export default BrillifyEditor; 