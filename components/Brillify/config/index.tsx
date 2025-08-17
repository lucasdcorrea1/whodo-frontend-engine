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
import { Root } from "./root";
import { Props } from "./types";

const config = {
  root: Root,
  categories: {
    layout: {
      title: "Básico",
      components: ["Grid", "Container", "Column", "Row", "Space", "Stack"]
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
      components: ["BannerVideo", "BannerPrimary", "ScrollingBanner"]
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
    Grid,
    Text,
    Container,
    Heading,
    Space,
    BannerVideo,
    BannerPrimary,
    ScrollingBanner,
    Column,
    Row,
    Stack,
  }
} as Config<Props>;

export { config as conf };
