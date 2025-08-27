import { Product } from './ProductInterface';
import { Banner } from './BannerInterface';

export type Theme = 'default' | 'neon' | 'nex';

export interface ComponentConfig {
  id: string;
  type: string;
  theme?: Theme;
  props: Record<string, any>;
  content?: ComponentConfig[];
  items?: ComponentConfig[];
}

export interface SEO {
  title: string;
  description: string;
  keywords: string[];
}

export interface HomePage {
  seo: SEO;
  root: ComponentConfig;
  content: ComponentConfig[];
  shopName: string;
  products: Product[];
  banners: Banner[];
  zones: Record<string, ComponentConfig[]>;
}