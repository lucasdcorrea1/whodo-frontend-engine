import { Config, DefaultComponentProps, PuckComponent } from "@measured/puck";
import { ButtonProps } from "./blocks/Button";
import { CardProps } from "./blocks/Card";
import { GridProps } from "./blocks/Grid/Grid";
import { HeroProps } from "./blocks/Hero";
import { HeadingProps } from "./blocks/Heading";
import { ContainerProps } from "./blocks/Grid/Container";
import { LogosProps } from "./blocks/Logos";
import { StatsProps } from "./blocks/Stats";
import { TemplateProps } from "./blocks/Template";
import { TextProps } from "./blocks/Text";
import { SpaceProps } from "./blocks/Grid/Space";
import { BannerVideoProps } from "./blocks/NexPackage/BannerVideo";
import { BannerPrimaryProps } from "./blocks/NexPackage/BannerPrimary";
import { ContentInfoProps } from "./blocks/NexPackage/ContentInfo";
import { ScrollingBannerProps } from "./blocks/NexPackage/ScrollingBanner";
import { CarouselDefaultProps } from "./blocks/NexPackage/CarouselDefault";

export type Props = {
  // Button: ButtonPr ops;
  // Card: CardProps;
  Grid: GridProps;
  // Hero: HeroProps;
  Heading: HeadingProps;
  Container: ContainerProps;
  // Logos: LogosProps;
  // Stats: StatsProps;
  // Template: TemplateProps;
  Text: TextProps;
  Space: SpaceProps;
  // BannerVideo: BannerVideoProps;
  // BannerPrimary: BannerPrimaryProps;
  // ContentInfo: ContentInfoProps;
  // ScrollingBanner: ScrollingBannerProps;
  // CarouselDefault: CarouselDefaultProps;
} & DefaultComponentProps;

export type ComponentType<T> = {
  fields: Record<string, any>;
  defaultProps: T;
  render: (props: T) => JSX.Element;
};
