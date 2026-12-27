import typescript from "@rollup/plugin-typescript";
import commonjs from "@rollup/plugin-commonjs";
import nodeResolve from "@rollup/plugin-node-resolve";
import peerDepsExternal from "rollup-plugin-peer-deps-external";
import { globSync } from "glob";
import path from "path";
import { fileURLToPath } from "url";
import postcss from "postcss";
import * as sass from "sass";
import fs from "fs";

const componentEntries = Object.fromEntries(
  globSync("src/components/*/index.ts", {
    ignore: [
      "**/*.stories.*",
      "**/stories/**",
      "**/*.test.*",
      "**/*.spec.*",
      "**/__tests__/**",
      "src/stories/**",
    ],
  }).map((file) => {
    const name = path.relative(
      "src",
      file.slice(0, file.length - path.extname(file).length),
    );
    return [name, fileURLToPath(new URL(file, import.meta.url))];
  }),
);

const chartEntries = Object.fromEntries(
  globSync("src/charts/*/index.ts").map((file) => [
    path.relative("src", file.slice(0, -path.extname(file).length)),
    fileURLToPath(new URL(file, import.meta.url)),
  ]),
);

const entries = {
  index: fileURLToPath(new URL("src/index.ts", import.meta.url)),
  ...componentEntries,
  ...chartEntries,
};

const external = ["react", "react-dom", "recharts"];

const basePlugins = [
  peerDepsExternal(),
  nodeResolve({
    extensions: [".js", ".ts", ".tsx"],
  }),
  commonjs(),
];

function cleanDist() {
  return {
    name: "clean-dist",
    buildStart() {
      fs.rmSync("dist", { recursive: true, force: true });
    },
  };
}

function clientBanner(chunk) {
  const hasCode = Object.values(chunk.modules).some(
    (module) => module.renderedLength > 0,
  );
  return hasCode ? '"use client";' : "";
}

function cssPlugin(shouldExtract = false) {
  const styles = new Map();
  const isStyle = (id) => /\.(css|scss)$/.test(id);
  const resetScss = fileURLToPath(new URL("src/reset.scss", import.meta.url));
  const mainScss = fileURLToPath(new URL("src/styles.scss", import.meta.url));

  return {
    name: "css-plugin",
    resolveId(id, importer) {
      if (!isStyle(id)) return null;
      if (id.startsWith(".") && importer) {
        return path.resolve(path.dirname(importer), id);
      }
      return id;
    },
    load(id) {
      if (!isStyle(id)) return null;
      if (shouldExtract && !styles.has(id)) {
        styles.set(id, sass.compile(id, { style: "compressed" }).css);
      }
      return { code: "export default ''", moduleSideEffects: false };
    },
    async generateBundle(_options, bundle) {
      if (!shouldExtract) return;

      const ordered = [sass.compile(mainScss, { style: "compressed" }).css];
      const seen = new Set([path.normalize(mainScss)]);
      const visit = (id) => {
        const key = path.normalize(id);
        if (seen.has(key)) return;
        seen.add(key);
        if (isStyle(id)) {
          ordered.push(styles.get(id));
          return;
        }
        this.getModuleInfo(id)?.importedIds.forEach(visit);
      };
      Object.values(entries).forEach(visit);

      const result = await postcss([]).process(ordered.join("\n"), {
        from: undefined,
      });
      this.emitFile({
        type: "asset",
        fileName: "styles.css",
        source: result.css,
      });
      this.emitFile({
        type: "asset",
        fileName: "reset.css",
        source: sass.compile(resetScss, { style: "compressed" }).css,
      });

      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== "chunk" || !chunk.isEntry) continue;
        const file = chunk.fileName.replaceAll("\\", "/");
        const up = "../".repeat(file.split("/").length);
        this.emitFile({
          type: "asset",
          fileName: `auto/${file}`,
          source: `import "${up}styles.css";\nexport * from "${up}${file}";\n`,
        });
      }
    },
  };
}

export default [
  {
    input: entries,
    external,
    treeshake: true,
    output: {
      dir: "dist",
      format: "esm",
      preserveModules: false,
      entryFileNames: "[name].mjs",
      chunkFileNames: "chunks/[name]-[hash].mjs",
      banner: clientBanner,
      exports: "named",
    },
    plugins: [
      cleanDist(),
      cssPlugin(true),
      typescript({
        tsconfig: "./tsconfig.json",
        declaration: true,
        declarationDir: "dist",
        rootDir: "src",
      }),
      ...basePlugins,
    ],
  },

  {
    input: entries,
    external,
    treeshake: true,
    output: {
      dir: "dist",
      format: "cjs",
      preserveModules: false,
      entryFileNames: "[name].cjs",
      chunkFileNames: "chunks/[name]-[hash].cjs",
      banner: clientBanner,
      exports: "named",
    },
    plugins: [
      cssPlugin(false),
      typescript({
        tsconfig: "./tsconfig.json",
        declaration: false,
      }),
      ...basePlugins,
    ],
  },
];
