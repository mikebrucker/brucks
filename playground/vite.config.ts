import { fileURLToPath } from "node:url";
import babel from "@rolldown/plugin-babel";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig } from "vite";

/** As in brucks's own build (../vite.config.ts): the compiler only runs on "use client" modules. */
const clientCompiler = reactCompilerPreset();
clientCompiler.rolldown.filter = { code: /^\s*["']use client["']/ };

const brucksSource = fileURLToPath(new URL("../src", import.meta.url));

export default defineConfig({
  plugins: [react(), babel({ presets: [clientCompiler] })],
  resolve: {
    alias: [
      // brucks/ui, brucks/style and brucks/blucks on brucks's source, so the playground uses the public API with HMR.
      { find: /^brucks\/(ui|style|blucks)$/, replacement: `${brucksSource}/$1/index.ts` },
      { find: "@", replacement: fileURLToPath(new URL("./src", import.meta.url)) },
      { find: "~", replacement: brucksSource },
    ],
  },
});
