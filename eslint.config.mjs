import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Diese Regeln sind für ein Vereins-CMS zu streng und sollen den Build nicht blockieren.
  {
    rules: {
      // Timer-/Uhr-Effekte aktualisieren bewusst den State (Spieluhr, Polling).
      "react-hooks/set-state-in-effect": "off",
      // Anführungszeichen in deutschen Texten sind in Ordnung.
      "react/no-unescaped-entities": "off",
      // Ungenutzte Variablen nur als Warnung, nicht als Fehler.
      "@typescript-eslint/no-unused-vars": "warn",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
