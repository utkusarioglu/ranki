import babel from "@rollup/plugin-babel";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import path from "node:path";
import fs from "node:fs";
import sirv from "sirv";

const PLUGINS_ROOT_PATH = path.resolve("../../plugins");

export default defineConfig({
  server: {
    port: 3000,
    host: true,
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    react(),
    babel({
      babelHelpers: "bundled",
      extensions: [".mts", ".ts", ".js", ".mjs"],
      presets: [["@babel/preset-typescript", { allowDeclareFields: true }]],
      plugins: [["@babel/plugin-proposal-decorators", { version: "2023-05" }]],
    }),
    {
      name: "extra-public-dirs",

      configureServer(server) {
        const pluginNames = fs.readdirSync(PLUGINS_ROOT_PATH);
        const publicPaths = pluginNames.map(
          (n) => `${PLUGINS_ROOT_PATH}/${n}/lib`,
        );
        console.log("Public Paths:\n", "  " + publicPaths.join("\n"));
        for (const p of publicPaths) {
          server.middlewares.use(
            "/",
            sirv(p, {
              dev: true,
            }),
          );
        }
      },
    },
  ],
});
