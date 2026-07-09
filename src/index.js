/**
 * chroma-sdk · sovereign wrapper for Chroma
 * Vector DB
 *
 * Auto-generated from target docs · 2026-07-09
 * generic HTTP client
 *
 * Docs (upstream): https://docs.trychroma.com/reference/py-client
 * Homepage: https://trychroma.com
 */

export class Chroma {
  constructor({ apiKey, baseURL = 'https://trychroma.com', headers = {} } = {}) {
    this.apiKey = apiKey;
    this.baseURL = baseURL;
    this.headers = {
      
      
      ...headers
    };
  }

  /** Not yet implemented — this API's OpenAPI spec was not machine-parseable. Use fetch() directly against https://docs.trychroma.com/reference/py-client. */
  async request(path, opts = {}) {
    const res = await fetch(this.baseURL + path, { ...opts, headers: { ...this.headers, ...opts.headers } });
    if (!res.ok) throw new Error('chroma ' + res.status);
    return res.json();
  }
}

export default Chroma;

// Metadata
export const meta = {
  "name": "Chroma",
  "category": "Vector DB",
  "homepage": "https://trychroma.com",
  "docs_url": "https://docs.trychroma.com/reference/py-client",
  "endpoints_count": 0
};
