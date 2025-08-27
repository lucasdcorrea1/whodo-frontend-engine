import { Config } from "@measured/puck";
import { Button } from "./blocks/Button";
import { Card } from "./blocks/Card";
import { Grid } from "./blocks/Grid/Grid";
import { Hero } from "./blocks/Hero";
import { Heading } from "./blocks/Heading";
import { Container } from "./blocks/Grid/Container";
import { Logos } from "./blocks/Logos";
import { Stats } from "./blocks/Stats";
import { Template } from "./blocks/Template";
import { Text } from "./blocks/Text";
import { Space } from "./blocks/Grid/Space";
import { BannerVideo } from "./blocks/NexPackage/BannerVideo";
import { BannerPrimary } from "./blocks/NexPackage/BannerPrimary";
import { ContentInfo } from "./blocks/NexPackage/ContentInfo";
import { ScrollingBanner } from "./blocks/NexPackage/ScrollingBanner";
import { CarouselDefault } from "./blocks/NexPackage/CarouselDefault";
import { Column } from "./blocks/Grid/Column";
import { Row } from "./blocks/Grid/Row";
import { Stack } from "./blocks/Grid/Stack";
import { Cards } from "./blocks/Cards";
import { ScrollBanner } from "./blocks/ScrollBanner";
import { HeaderWithMenu, HeaderEcommerce } from "./blocks/Headers";
import { Root } from "./root";
import { Props } from "./types";

const config = {
  root: Root,
  categories: {
    headers: {
      title: "Headers",
      components: ["HeaderWithMenu", "HeaderEcommerce"],
      defaultExpanded: false,
    },
    layout: {
      title: "Básico",
      components: ["Grid", "Container", "Column", "Row", "Space", "Stack", "Button"]
    },
    typography: {
      title: "Tipografia",
      components: ["Heading", "Text"],
      defaultExpanded: false,
      defaultProps: {
        heading: {
          fontSize: "24px",
          fontWeight: "bold",
          lineHeight: "1.5",
        }
      }
    },
    // interactive: {
    //   title: "Ações",
    //   defaultExpanded: false,
    //   components: ["Button"]
    // },
    banners: {
      title: "Banners",
      defaultExpanded: false,
      components: ["BannerVideo", "BannerPrimary", "ScrollingBanner", "ScrollBanner"]
    },
    content: {
      title: "Conteúdo",
      defaultExpanded: false,
      components: ["Cards"]
    },
    // content: {
    //   title: "Conteúdo",
    //   defaultExpanded: false,
    //   components: ["ContentInfo", "CarouselDefault"]
    // },
    // other: {
    //   title: "Outros",
    //   defaultExpanded: false,
    //   components: ["Card", "Hero", "Logos", "Stats", "Template"]
    // }
  },
  components: {
    // Headers
    HeaderWithMenu, 
    HeaderEcommerce,
    // Layout
    Grid,
    Text,
    Container,
    Heading,
    Space,
    Column,
    Row,
    Stack,
    Button,
    Cards,
    BannerVideo,
    BannerPrimary,
    ScrollingBanner,
    ScrollBanner,
    // Card,
    // Hero,
    // Logos,
    // Stats,
    // Template,
    // ContentInfo,
    // CarouselDefault,
  }
} as Config<Props>;

// Debug: verificar componentes undefined
Object.entries(config.components).forEach(([name, component]) => {
  if (!component) {
    console.error(`Componente ${name} está undefined!`);
  }
});

export { config as conf };

// Chave única para identificar componentes no localStorage
export const componentKey = "brillify-components";
