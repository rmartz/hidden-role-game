import { RuleTester } from "@typescript-eslint/rule-tester";
import { afterAll, describe, it } from "vitest";

RuleTester.afterAll = afterAll;
RuleTester.describe = describe;
RuleTester.it = it;
RuleTester.itOnly = it.only;

/**
 * A RuleTester with type information. Test cases are linted as
 * `fixtures/file.ts`, or `fixtures/react.tsx` when they set
 * `filename: "react.tsx"`; both are in `fixtures/tsconfig.json`.
 */
export const ruleTester = new RuleTester({
  languageOptions: {
    parserOptions: {
      ecmaFeatures: { jsx: true },
      project: "./tsconfig.json",
      tsconfigRootDir: `${import.meta.dirname}/fixtures`,
    },
  },
});
