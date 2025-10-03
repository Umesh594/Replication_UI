import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import tsPlugin from "@typescript-eslint/eslint-plugin";

export default js.configs.recommended.concat([
  {
    ignores: ["node_modules", ".next", "dist"],
    files: ["**/*.{ts,tsx,js,jsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "module",
      globals: globals.browser,
    },
    plugins: {
      react,
      "react-hooks": reactHooks,
      "@typescript-eslint": tsPlugin,
    },
    extends: [
      "eslint:recommended",
      "plugin:react/recommended",
      "plugin:@typescript-eslint/recommended",
      "next/core-web-vitals", // Next.js specific
    ],
    rules: {
      // React hooks rules
      ...reactHooks.configs.recommended.rules,

      // TypeScript specific
      "@typescript-eslint/no-unused-vars": "warn",

      // React specific rules
      "react/react-in-jsx-scope": "off", // Not needed in Next.js 15+
    },
    settings: {
      react: {
        version: "detect",
      },
    },
  },
]);
