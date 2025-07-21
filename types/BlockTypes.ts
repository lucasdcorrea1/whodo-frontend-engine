export type BlockCategory = 'ui' | 'logic' | 'data' | 'integration';

export interface BlockPort {
  id: string;
  type: 'data' | 'event' | 'stream';
  dataType: string;
  direction: 'input' | 'output';
}

export interface PropertyDefinition {
  type: 'string' | 'number' | 'boolean' | 'object' | 'function';
  defaultValue?: any;
  validators?: Function[];
  uiComponent?: string;
}

export interface BlockDefinition {
  id: string;
  type: string;
  category: BlockCategory;
  inputs?: BlockPort[];
  outputs?: BlockPort[];
  properties: Record<string, PropertyDefinition>;
  template: string | ComponentDefinition;
  logic?: string | Function;
}

export interface ComponentDefinition {
  type: string;
  props: Record<string, any>;
  children?: ComponentDefinition[];
}

export interface FlowDefinition {
  id: string;
  name: string;
  blocks: BlockDefinition[];
  connections: Connection[];
}

export interface Connection {
  id: string;
  from: {
    blockId: string;
    portId: string;
  };
  to: {
    blockId: string;
    portId: string;
  };
}

export interface ModuleDefinition {
  id: string;
  name: string;
  version: string;
  dependencies: string[];
  blocks: BlockDefinition[];
  services: ServiceDefinition[];
  dataModels: DataModelDefinition[];
}

export interface ServiceDefinition {
  id: string;
  type: 'rest' | 'graphql' | 'websocket' | 'custom';
  endpoints: EndpointDefinition[];
  auth?: AuthConfig;
}

export interface EndpointDefinition {
  path: string;
  method: string;
  params?: Record<string, any>;
}

export interface AuthConfig {
  type: 'basic' | 'bearer' | 'oauth';
  config: Record<string, any>;
}

export interface DataModelDefinition {
  id: string;
  name: string;
  fields: Record<string, any>;
  relationships?: Record<string, any>;
} 