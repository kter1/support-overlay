// @ts-check
/**
 * ESLint flat config (ESLint 9+), replacing .eslintrc.json one-for-one:
 * eslint:recommended plus typescript-eslint's recommended set, the same ignores
 * and the same project rules.
 *
 * Only TypeScript is linted, as before. The CommonJS helpers (*.js, *.cjs) and
 * the browser sidebar were never part of this config. The old `env` globals are
 * not carried over: typescript-eslint turns off no-undef for TypeScript files,
 * because the compiler already reports undefined names.
 */
import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores(["**/dist/", "**/*.js", "**/*.cjs", "apps/sidebar/"]),
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
    },
    rules: {
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "no-console": "off",
      eqeqeq: ["error", "smart"],
      "no-return-await": "error",
    },
  },
]);
