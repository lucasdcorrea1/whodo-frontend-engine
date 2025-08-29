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
import { CardsProps } from "./blocks/Cards";
import { ScrollBannerProps } from "./blocks/ScrollBanner";
import { HeaderWithMenuProps, HeaderEcommerceProps } from "./blocks/Headers";
import { ContactFormProps } from "./blocks/ContactForm";

export type Props = {
  // Headers
  HeaderWithMenu: HeaderWithMenuProps;
  HeaderEcommerce: HeaderEcommerceProps;
  // Layout
  Button: ButtonProps;
  Grid: GridProps;
  Heading: HeadingProps;
  Container: ContainerProps;
  Text: TextProps;
  Space: SpaceProps;
  Column: any;
  Row: any;
  Stack: any;
  Cards: CardsProps;
  BannerVideo: BannerVideoProps;
  BannerPrimary: BannerPrimaryProps;
  ScrollingBanner: ScrollingBannerProps;
  ScrollBanner: ScrollBannerProps;
  ContactForm: ContactFormProps;
  // Removidos temporariamente para debug:
  // Card: CardProps;
  // Hero: HeroProps;
  // Logos: LogosProps;
  // Stats: StatsProps;
  // Template: TemplateProps;
  // BannerVideo: BannerVideoProps;
  // BannerPrimary: BannerPrimaryProps;
  // ContentInfo: ContentInfoProps;
  // ScrollingBanner: ScrollingBannerProps;
  // CarouselDefault: CarouselDefaultProps;
  // ScrollBanner: ScrollBannerProps;
} & DefaultComponentProps;

export type ComponentType<T> = {
  fields: Record<string, any>;
  defaultProps: T;
  render: (props: T) => JSX.Element;
};
