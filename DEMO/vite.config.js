import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// En GitHub Actions se publica como project page (https://usuario.github.io/repositorio/).
// En local se sirve desde la raíz.
const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const base =
  process.env.GITHUB_ACTIONS === "true" && repository ? `/${repository}/` : "/";

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    watch: {
      usePolling: true,
    },
  },
  preview: {
    host: true,
    port: 4173,
  },
});
