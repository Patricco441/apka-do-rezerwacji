import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";

export function createBaseConfig({ browser = false } = {}) {
  return tseslint.config(
    {
      ignores: [
        "**/dist/**",
        "**/.next/**",
        "**/coverage/**",
        "**/node_modules/**",
        "**/.turbo/**"
      ]
    },
    js.configs.recommended,
    ...tseslint.configs.recommendedTypeChecked,
    {
      files: ["**/*.{ts,tsx}"],
      languageOptions: {
        globals: browser
          ? {
              ...globals.browser,
              ...globals.node
            }
          : globals.node,
        parserOptions: {
          projectService: true,
          tsconfigRootDir: process.cwd()
        }
      },
      rules: {
        "@typescript-eslint/consistent-type-imports": "error",
        "@typescript-eslint/no-unused-vars": [
          "error",
          {
            "argsIgnorePattern": "^_",
            "varsIgnorePattern": "^_"
          }
        ]
      }
    }
  );
}
