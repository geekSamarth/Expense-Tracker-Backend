import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  format: "esm",
  platform: "node",
  target: "node22",
  sourcemap: true,
  // The shared package is TypeScript source, so bundle it into the output.
  // Everything else in "dependencies" stays external and is installed normally.
  deps: { alwaysBundle: ["@expense/shared"] },
});
