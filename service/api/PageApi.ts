import { api } from './Api';

export interface Page {
  id?: string;
  description: string;
  url: string;
  status: string;
  website_id: string;
  page_seo: {
    meta_title?: string;
    meta_description?: string;
    meta_keywords?: string;
  } | null;
  page_config: {
    id?: string;
    json_config: string;
  };
}

class PageApi {
  static async getPages(websiteId: string): Promise<Page[]> {
    const response = await api.get(`/websites/${websiteId}/pages`);
    return response.data;
  }

  static async getPageBySlug(websiteId: string, slug: string): Promise<Page> {
    const response = await api.get(`/websites/${websiteId}/url/${slug}`);
    return response.data;
  }

  static async createPage(websiteId: string, pageData: Omit<Page, 'id'>): Promise<Page> {
    const response = await api.post(`/websites/${websiteId}/pages`, pageData);
    return response.data;
  }

  static async updatePage(websiteId: string, pageId: string, pageData: Partial<Page>): Promise<Page> {
    const response = await api.put(`/websites/${websiteId}/pages/${pageId}`, pageData);
    return response.data;
  }

  static async deletePage(websiteId: string, pageId: string): Promise<void> {
    await api.delete(`/websites/${websiteId}/pages/${pageId}`);
  }
}

export default PageApi; 