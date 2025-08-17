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
  },
  defaultProps: {
    title: "Página de teste",
    backgroundColor: "#ffffff",
  },
  render: ({ puck: { isEditing, renderDropZone: DropZone }, backgroundColor }) => {
    return (
      <div
        style={{ backgroundColor: backgroundColor, display: "flex", flexDirection: "column", minHeight: "100vh" }}
      >
        <HeaderProvider>
          <HeaderSimple />
        </HeaderProvider>
        {/* <Header editMode={isEditing} /> */}
        <DropZone zone="default-zone" style={{ flexGrow: 1 }} />

        {/* <Footer>
          <Footer.List title="Section">
            <Footer.Link href="#">Label</Footer.Link>
            <Footer.Link href="#">Label</Footer.Link>
            <Footer.Link href="#">Label</Footer.Link>
            <Footer.Link href="#">Label</Footer.Link>
          </Footer.List>
          <Footer.List title="Section">
            <Footer.Link href="#">Label</Footer.Link>
            <Footer.Link href="#">Label</Footer.Link>
            <Footer.Link href="#">Label</Footer.Link>
            <Footer.Link href="#">Label</Footer.Link>
          </Footer.List>
          <Footer.List title="Section">
            <Footer.Link href="#">Label</Footer.Link>
            <Footer.Link href="#">Label</Footer.Link>
            <Footer.Link href="#">Label</Footer.Link>
            <Footer.Link href="#">Label</Footer.Link>
          </Footer.List>
          <Footer.List title="Section">
            <Footer.Link href="#">Label</Footer.Link>
            <Footer.Link href="#">Label</Footer.Link>
            <Footer.Link href="#">Label</Footer.Link>
            <Footer.Link href="#">Label</Footer.Link>
          </Footer.List>
        </Footer> */}
      </div>
    );
  },
};

export default Root;
