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
  const [notification, setNotification] = useState({
    open: false,
    message: '',
    type: 'success' as 'success' | 'error'
  });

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

      console.log({ response })
      const parsedData = JSON.parse(response.data.page_config.json_config);
      setEditorData(parsedData || initialData);
    }
    fetchData();
  }, [url, token]);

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
    </>
  );
};

export default BrillifyEditor; 