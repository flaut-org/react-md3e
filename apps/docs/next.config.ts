import path from 'node:path';
import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: process.env.DOCS_BASE_PATH || '',
  env: { NEXT_PUBLIC_DOCS_BASE_PATH: process.env.DOCS_BASE_PATH || '' },
  agentRules: false,
  poweredByHeader: false,
  turbopack: { root: path.resolve(import.meta.dirname, '../..') },
};

export default config;
