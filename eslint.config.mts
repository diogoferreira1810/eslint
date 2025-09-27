import js from "@eslint/js";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}"],
    plugins: {js},
    extends: ["js/recommended"],
    rules: { //regras
      "no-unused-vars": "warn",
      "arrow-body-style": ["warn", "as-needed"],
    },
    ignores: [
      "**/node_modules/**",
      "**/.next/**",
      "**/out/**",
      "**/dist/**",
      "**/build/**",
      "**/*.config.*",
      "**/next-env.d.ts",
      "**/public/**"
    ]
  }
]);
