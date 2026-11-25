import { readFileSync } from "node:fs";
import { dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import babel from "@rolldown/plugin-babel";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import pkg from "./package.json" with { type: "json" };

/** Everything the package depends on stays an import, so the app installs and dedupes it. */
const externals = [...Object.keys(pkg.dependencies), ...Object.keys(pkg.peerDependencies)];
const isExternal = (id: string) =>
  externals.some((name) => id === name || id.startsWith(`${name}/`));

/**
 * Ships the theme as Tailwind source rather than compiled CSS: the app's own
 * Tailwind build compiles it, together with the classes it finds in `dist/`.
 */
function emitTheme(): Plugin {
  return {
    name: "brucks:emit-theme",
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "style/theme.css",
        source: readFileSync("src/style/theme.css", "utf8"),
      });
    },
  };
}

/**
 * A component's `import "x.css"` stays in dist, with the file copied next to it, so the app's
 * bundler loads it with the component. Library mode would bundle it away and drop the import.
 */
function keepCssImports(): Plugin {
  return {
    name: "brucks:keep-css-imports",
    enforce: "pre",
    async resolveId(source, importer) {
      if (!importer || !source.endsWith(".css")) return null;
      const resolved = await this.resolve(source, importer, { skipSelf: true });
      if (!resolved) return null;
      this.emitFile({
        type: "asset",
        fileName: relative("src", resolved.id),
        source: readFileSync(resolved.id, "utf8"),
      });
      return { id: `./${relative(dirname(importer), resolved.id)}`, external: true };
    },
  };
}

/**
 * The compiler only runs on "use client" modules. Its output imports `react/compiler-runtime`,
 * which throws under the react-server condition, so a module without the directive (Button,
 * Chip, HomeCard, ...) has to stay plain to remain renderable in a Server Component. Next treats
 * app code the same way: it never runs the compiler on server code.
 */
const clientCompiler = reactCompilerPreset();
clientCompiler.rolldown.filter = { code: /^\s*["']use client["']/ };

export default defineConfig({
  plugins: [react(), babel({ presets: [clientCompiler] }), emitTheme(), keepCssImports()],
  resolve: { alias: { "~": fileURLToPath(new URL("./src", import.meta.url)) } },
  build: {
    // The three entry points; blucks builds on ui and style, ui on style.
    lib: {
      entry: ["src/ui/index.ts", "src/style/index.ts", "src/blucks/index.ts"],
      formats: ["es"],
    },
    outDir: "dist",
    emptyOutDir: true,
    minify: false,
    sourcemap: true,
    rolldownOptions: {
      external: isExternal,
      output: {
        preserveModules: true,
        preserveModulesRoot: "src",
        entryFileNames: "[name].js",
      },
    },
  },
});
