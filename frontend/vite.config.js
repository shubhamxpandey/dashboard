import { defineConfig } from "vite";

export default defineConfig({
  esbuild: { jsx: "automatic" },
  server: {
    port: 3001,
    strictPort: true,
    proxy: { "/api": "http://127.0.0.1:3002" }
  }
});
