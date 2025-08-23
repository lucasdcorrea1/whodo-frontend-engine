import { Component } from '@/models/DynamicInterface';
import { api } from './Api';
import axios from 'axios';
import PageApi from './PageApi';
import { getPublicEnv } from '@/lib/publicEnv';

interface PuckData {
  content: any[];
  root: {
    type: string;
    props: {
      title: string;
      backgroundColor: string;
      type: string;
    };
  };
  zones: Record<string, any>;
}

const parseComponents = (items: any[]): Component[] => {
  return items.map(item => {
    let parsedProps = {};
    try {
      parsedProps = item.props ? JSON.parse(item.props) : {};
    } catch (err) {
      console.warn('Erro ao fazer parse de props:', err);
    }

    return {
      id: item.id,
      type: item.type,
      theme: item.theme,
      props: parsedProps,
      children: item.children ? parseComponents(item.children) : [],
    };
  });
};

class DynamicApi {
  
  static async fetchPageBySlug(slug: string) {
    const { NEXT_PUBLIC_SHOP_NAME } = getPublicEnv<{ NEXT_PUBLIC_SHOP_NAME?: string }>();

    const websiteId = NEXT_PUBLIC_SHOP_NAME;
    if (!websiteId) {
      throw new Error('Website ID não configurado');
    }

    try {
      const page = await PageApi.getPageBySlug(websiteId, slug);
      if (!page?.page_config?.json_config) {
        throw new Error('Configuração da página não encontrada');
      }

      const puckData: any = JSON.parse(page.page_config.json_config);

      return {
        root: puckData.root || {
          type: 'root',
          props: {
            title: 'Página',
            backgroundColor: '#FFFFFF',
            type: 'root'
          }
        },
        content: puckData.content || [],
        zones: puckData.zones || {}
      };
    } catch (error) {
      console.error('Erro ao buscar página:', error);
      throw error;
    }
  }

  static async loadComponentsBySlug(slug: string): Promise<any> {
    try {
      const pageData = await this.fetchPageBySlug(slug);
      return pageData;
    } catch (error) {
      console.error('Erro ao carregar componentes:', error);
      throw error;
    }
  }

  static async saveTemplate(company: string, template: PuckData, token: string) {
    try {
      const { data: { data } } = await api.get(`/company/${company}`);
      const themeID = data.themeId;

      const response = await axios.put(
        `https://walrus-app-hpj92.ondigitalocean.app/templates/${themeID}`,
        {
          jsonData: JSON.stringify(template)
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'asaas-access-token': token,
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error('Erro ao salvar template:', error);
      throw error;
    }
  }
}

export default DynamicApi;