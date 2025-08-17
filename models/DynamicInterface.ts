export interface Component {
  id: string;
  type: string;
  theme?: string;
  props: Record<string, any>;
  content?: Component[];
  items?: Component[];
}

export interface PuckPageData {
  data: {
    content: Component[];
    root: {
      type: string;
      props: {
        title: string;
        backgroundColor: string;
        type: string;
      };
    };
    zones: Record<string, any>;
  };
  root: {
    type: string;
    props: {
      title: string;
      backgroundColor: string;
      type: string;
    };
  };
  content: Component[];
  zones: Record<string, any>;
}