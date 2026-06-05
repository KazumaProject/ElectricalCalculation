import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const repositoryName = env.VITE_GITHUB_PAGES_REPO?.trim();

  return {
    base: repositoryName ? `/${repositoryName}/` : "/",
    plugins: [react()],
  };
});
