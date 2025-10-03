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
import { Flex } from "./blocks/Grid/Flex";
import { Box } from "./blocks/Grid/Box";
import { Cards } from "./blocks/Cards";
import { ScrollBanner } from "./blocks/ScrollBanner";
import { HeaderWithMenu, HeaderEcommerce } from "./blocks/Headers";
import { ContactForm } from "./blocks/ContactForm";
import { Root } from "./root";
import { TestimonialsCarousel } from "./blocks/Testimonials";
import { MetaBlock } from "./blocks/MetaBlock";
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
      components: ["Flex", "Box", "Container", "Column", "Row", "Stack", "Space", "Grid", "Button"]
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
    forms: {
      title: "Formulários",
      components: ["ContactForm", "TestimonialsCarousel"],
      defaultExpanded: false,
    },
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
  },
  components: {
    // Headers
    HeaderWithMenu, 
    HeaderEcommerce,
    // Layout
    MetaBlock,
    Flex,
    Box,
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
    ContactForm,
    TestimonialsCarousel,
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
