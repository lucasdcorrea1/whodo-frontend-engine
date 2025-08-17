import { ComponentType } from 'react';

export interface ComponentDefinition {
  id: string;
  type: string;
  theme: string;
  props: any;
  visible?: boolean;
}

export interface ComponentConfig {
  type: string;
  props: {
    [key: string]: any;
  };
  theme?: string;
  children?: ComponentConfig[];
}

export interface ComponentProps {
  [key: string]: any;
}

export interface ComponentMap {
  [key: string]: ComponentType<any>;
}

export const defaultComponents = {
  ModalNewsletter: {
    props: {
      open: "openModalNewsletter",
      onClose: "handleCloseModalNewsLetter",
    }
  },
  ProductList: {
    props: {
      xs: 6,
      title: "Mais vendidos",
      maxItems: 6,
      priority: "component",
      products: "home.products",
    }
  },
  ProductSlider: {
    props: {
      title: "Promoção Verão 2025",
      products: "home.products",
    }
  },
  PromotionalBanner: {
    props: {
      src: "/assets/images/banners/promo_01.jpg",
    }
  }
};

export const nexComponents = {
  BannerVideo: {
    props: {
      video: {
        url: "/assets/videos/presentation_01.mp4",
        height: "700px",
        opacity: 0.5
      },
      contents: [
        {
          title: "Título do Banner",
          subtitle: "Subtítulo do Banner",
          text: "Descrição do banner com vídeo",
          url: null
        }
      ]
    }
  },
  ContentInfo: {
    props: {
      contents: [
        {
          title: "Título do Conteúdo",
          subtitle: "Subtítulo do Conteúdo",
          text: "Texto descritivo do conteúdo",
          url: null
        }
      ]
    }
  },
  BannerPrimary: {
    props: {
      url: "/assets/images/banners/example.jpg",
      title: "Título do Banner",
      subtitle: "Subtítulo do Banner",
      button: {
        text: "Clique Aqui",
        url: "#"
      }
    }
  },
  ServiceList: {
    props: {
      services: [
        {
          icon: "agriculture",
          title: "Agricultura",
          description: "Soluções especializadas para o campo"
        },
        {
          icon: "security",
          title: "Defesa",
          description: "Tecnologia de ponta para segurança"
        }
      ]
    }
  }
};
