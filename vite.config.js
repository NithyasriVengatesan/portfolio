import { readFile } from "node:fs/promises";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  plugins: [
    {
      name: "include-root-resume",
      async generateBundle() {
        const source = await readFile(new URL("./Nithyasri_PV_Resume.pdf", import.meta.url));
        this.emitFile({
          type: "asset",
          fileName: "Nithyasri_PV_Resume.pdf",
          source,
        });
      },
    },
  ],
});
