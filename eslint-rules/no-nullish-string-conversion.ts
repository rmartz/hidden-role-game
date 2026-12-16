import { AST_NODE_TYPES, ESLintUtils } from "@typescript-eslint/utils";
import ts from "typescript";

import { createRule } from "./create-rule.ts";

const NULLISH_FLAGS =
  ts.TypeFlags.Null | ts.TypeFlags.Undefined | ts.TypeFlags.Void;

function nullishParts(type: ts.Type): string[] {
  const parts = type.isUnion() ? type.types : [type];
  const names = parts
    .filter((part) => (part.flags & NULLISH_FLAGS) !== 0)
    .map((part) => (part.flags & ts.TypeFlags.Null ? "null" : "undefined"));
  return [...new Set(names)].sort();
}

/**
 * `String(value)` accepts anything, so it silently turns a missing value into
 * the literal text "null" or "undefined" — type checking can't catch it. Flags
 * a `String()` call whose argument's type includes null or undefined.
 * (`any`/`unknown` are left alone: `String(error)` is a deliberate catch-all.)
 */
export const noNullishStringConversion = createRule({
  name: "no-nullish-string-conversion",
  meta: {
    type: "problem",
    docs: {
      description:
        "Disallow `String()` on a value that may be null or undefined.",
    },
    messages: {
      nullish:
        '`String()` of a value that may be {{nullish}} produces the text "{{nullish}}". Handle the missing case first (a guard, or `value ?? fallback`).',
    },
    schema: [],
  },
  create(context) {
    const services = ESLintUtils.getParserServices(context);
    return {
      CallExpression(node) {
        const [argument] = node.arguments;
        if (
          node.callee.type !== AST_NODE_TYPES.Identifier ||
          node.callee.name !== "String" ||
          node.arguments.length !== 1 ||
          argument === undefined ||
          argument.type === AST_NODE_TYPES.SpreadElement
        )
          return;
        const isGlobal = context.sourceCode
          .getScope(node)
          .references.some(
            (reference) =>
              reference.identifier === node.callee &&
              (reference.resolved?.defs.length ?? 0) === 0,
          );
        if (!isGlobal) return;
        const nullish = nullishParts(services.getTypeAtLocation(argument));
        if (nullish.length === 0) return;
        context.report({
          node: argument,
          messageId: "nullish",
          data: { nullish: nullish.join(" or ") },
        });
      },
    };
  },
});
