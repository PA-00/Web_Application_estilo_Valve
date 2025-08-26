import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

export default defineConfig({
  plugins: [pluginReact()],
  server: {
    port: 3000, // Puerto de desarrollo
    open: false, // Abre el navegador automáticamente
  },
  output: {
    cleanDistPath: true, // Limpia dist en cada build
  },
});
