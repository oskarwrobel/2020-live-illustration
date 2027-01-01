import js from "@eslint/js";
import prettier from "eslint-plugin-prettier/recommended";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["coverage", "dist"] },
  { languageOptions: { globals: globals.browser } },
  { files: ["*.config.js"], languageOptions: { globals: globals.node } },
  js.configs.recommended,
  tseslint.configs.recommended,
  prettier,
  {
    rules: {
      "prettier/prettier": ["error", { useTabs: false, tabWidth: 2, printWidth: 120 }],
      "no-constant-condition": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-expressions": "off",
    },
  },
);
