import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { i18n } = require('./next-i18next.config.js');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Construct an absolute path to the variables file
const variablesPath = path.join(__dirname, 'app/styles/_variables.scss');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  i18n,
  sassOptions: {
    // We will inject the absolute path directly into prependData
    prependData: `@import "${variablesPath}";`,
  },
};

export default nextConfig;
