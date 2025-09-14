import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

// @ts-ignore
const env = loadEnv("", process.cwd(), "");

// https://vite.dev/config/
export default defineConfig({
  server: {
    proxy: {
      [env.VITE_NODE_BACKEND_URL as string]: {
        target: "http://backend:" + env.NODE_BACKEND_PORT,
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: "build",
  },
  plugins: [react(), tailwindcss(), tsconfigPaths()],
});
