import { localPlugin } from "./index.ts";

/**
 * Config blocks that turn AGENTS.md conventions into lint errors, spread into
 * `/eslint.config.js`. Kept here so the root config stays under the file cap.
 */
export const conventionConfigs = [
  // "Named exports, not default exports" (AGENTS.md). Next.js special route
  // files, Redux slices and story `meta` are the exceptions, scoped below.
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-exports": [
        "error",
        {
          restrictDefaultExports: {
            defaultFrom: true,
            direct: true,
            named: true,
            namedFrom: true,
            namespaceFrom: true,
          },
        },
      ],
    },
  },
  {
    files: [
      "src/app/**/{default,error,global-error,layout,loading,not-found,page,template}.tsx",
      "src/**/*-slice.ts",
    ],
    rules: {
      "no-restricted-exports": "off",
    },
  },
  // This repository's own rules (eslint-rules/, registered as `local/*`). Each
  // one turns a piece of recurring review feedback into a lint error: see
  // "Preventing Recurrence" in AGENTS.md before adding prose for a pattern a
  // rule could catch instead.
  {
    files: ["eslint-rules/**/*.ts", "src/**/*.{ts,tsx}", "*.{ts,tsx}"],
    plugins: { local: localPlugin },
    rules: {
      "local/alphabetical-const-objects": "error",
      "local/component-props-interface": "error",
      "local/no-capitalized-jsx-helper": "error",
      "local/no-immediate-return": "error",
      "local/no-nullish-string-conversion": "error",
      "local/no-screaming-case-jsx": "error",
    },
  },
  {
    files: ["src/**/copy.ts", "src/**/*.copy.ts"],
    plugins: { local: localPlugin },
    rules: {
      "local/copy-file-exports": "error",
    },
  },
  {
    files: ["src/**/*.spec.{ts,tsx}"],
    plugins: { local: localPlugin },
    rules: {
      "local/require-rtl-cleanup": "error",
    },
  },
];
