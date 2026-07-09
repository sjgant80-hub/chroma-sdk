/**
 * chroma-sdk TypeScript declarations
 */
export interface ChromaOptions {
  apiKey?: string;
  baseURL?: string;
  headers?: Record<string, string>;
}

export class Chroma {
  constructor(options?: ChromaOptions);
  request(path: string, opts?: RequestInit): Promise<any>;
}

export default Chroma;

export const meta: {
  name: string;
  category: string;
  homepage: string;
  docs_url: string;
  endpoints_count: number;
};
