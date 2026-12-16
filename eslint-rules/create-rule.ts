import { ESLintUtils } from "@typescript-eslint/utils";

/** Builds a local rule whose docs link points at its source file. */
export const createRule = ESLintUtils.RuleCreator(
  (name) =>
    `https://github.com/rmartz/hidden-role-game/blob/main/eslint-rules/${name}.ts`,
);
