import { defineConfig, ts } from "@rslint/core";

export default defineConfig([
  ts.configs.recommended,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": "warn",
      eqeqeq: "error",
      "no-console": "warn",
      "no-debugger": "error",
      "no-unused-vars": "warn",
      "react/jsx-key": "error",
      "react-hooks/exhaustive-deps": "warn",
    },
  },
]);
