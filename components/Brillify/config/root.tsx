import { HeaderProvider } from "@/contexts/HeaderContext";
import HeaderSimple from "@/themes/default/HeaderSimple";
import { DefaultRootProps, RootConfig } from "@measured/puck";
// import { Header } from "./components/Header";
// import { Footer } from "./components/Footer";

export type RootProps = DefaultRootProps;

export const Root: RootConfig<RootProps> = {
  fields: {
    title: {
      type: "text",
      label: "Título",
    },
    backgroundColor: {
      type: "text",
      label: "Cor de fundo",
    },
    headerMode: {
      type: "select",
      label: "Modo do Header",
      options: [
        { label: "Header Fixo (Tradicional)", value: "fixed" },
        { label: "Header Editável (Puck)", value: "editable" }
      ]
    }
  },
  defaultProps: {
    title: "Página de teste",
    backgroundColor: "#ffffff",
    headerMode: "editable"
  },
  render: ({ puck: { isEditing, renderDropZone: DropZone }, backgroundColor, headerMode }) => {
    return (
      <div
        style={{ backgroundColor: backgroundColor, display: "flex", flexDirection: "column", minHeight: "100vh" }}
      >
        {/* Header Zone - Renderiza baseado no modo selecionado */}
        {headerMode === "fixed" ? (
          <HeaderProvider>
            <HeaderSimple />
          </HeaderProvider>
        ) : (
          <DropZone 
            zone="header-zone" 
            style={{ 
              position: 'sticky', 
              top: 0, 
              zIndex: 1000,
              // backgroundColor: '#ffffff',
              borderBottom: isEditing ? '2px dashed #ccc' : 'none',
              minHeight: isEditing ? '80px' : 'auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            allow={["HeaderWithMenu", "HeaderEcommerce"]}
          />
        )}
        
        {/* Main Content Zone */}
        <DropZone  zone="default-zone" style={{ flexGrow: 1 }} />
      </div>
    );
  },
};

export default Root;
