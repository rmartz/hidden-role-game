import type { TSESTree } from "@typescript-eslint/utils";
import { AST_NODE_TYPES } from "@typescript-eslint/utils";

import { createRule } from "./create-rule.ts";

type Member = TSESTree.Property;

function keyName(member: Member): string | undefined {
  const { key } = member;
  if (member.computed) return undefined;
  if (key.type === AST_NODE_TYPES.Identifier) return key.name;
  return key.type === AST_NODE_TYPES.Literal &&
    (typeof key.value === "string" || typeof key.value === "number")
    ? String(key.value)
    : undefined;
}

function compare(a: string, b: string): number {
  return a.localeCompare(b, "en");
}

/** True for an object literal that is (part of) an `as const` expression. */
function isInAsConst(node: TSESTree.ObjectExpression): boolean {
  let current: TSESTree.Node = node;
  while (
    current.parent.type === AST_NODE_TYPES.Property ||
    current.parent.type === AST_NODE_TYPES.ArrayExpression ||
    current.parent.type === AST_NODE_TYPES.ObjectExpression
  )
    current = current.parent;
  const { parent } = current;
  return (
    parent.type === AST_NODE_TYPES.TSAsExpression &&
    parent.typeAnnotation.type === AST_NODE_TYPES.TSTypeReference &&
    parent.typeAnnotation.typeName.type === AST_NODE_TYPES.Identifier &&
    parent.typeAnnotation.typeName.name === "const"
  );
}

/**
 * Constant objects carry no meaningful order, so keep their keys alphabetical:
 * concurrent additions then land in different places instead of conflicting at
 * the end. Covers the keys of `as const` objects (copy objects included). Enum
 * members are sorted separately by `perfectionist/sort-enums`. The sort is
 * offered as an editor suggestion, not an auto-fix, because order can still be
 * meaningful at runtime (`Object.values`, `Object.entries`); where it is,
 * disable the rule on that line with a reason.
 */
export const alphabeticalConstObjects = createRule({
  name: "alphabetical-const-objects",
  meta: {
    type: "suggestion",
    hasSuggestions: true,
    docs: {
      description: "Require `as const` object keys in alphabetical order.",
    },
    messages: {
      sort: "Sort the members alphabetically.",
      unsorted: "`{{name}}` should come before `{{previous}}` (alphabetical).",
    },
    schema: [],
  },
  create(context) {
    const { sourceCode } = context;

    function check(
      container: TSESTree.Node,
      members: readonly TSESTree.ObjectLiteralElement[],
    ): void {
      // A spread makes order meaningful (later keys override earlier ones).
      if (
        members.some((member) => member.type === AST_NODE_TYPES.SpreadElement)
      )
        return;
      const named = members as readonly Member[];
      const names = named.map(keyName);
      if (names.some((name) => name === undefined)) return;
      const keys = names as string[];
      const outOfOrder = keys.findIndex(
        (name, index) => index > 0 && compare(keys[index - 1] ?? "", name) > 0,
      );
      if (outOfOrder === -1) return;
      const between = sourceCode
        .getCommentsInside(container)
        .filter(
          (comment) =>
            !named.some(
              (member) =>
                comment.range[0] >= member.range[0] &&
                comment.range[1] <= member.range[1],
            ),
        );
      const sorted = [...named].sort((a, b) =>
        compare(keyName(a) ?? "", keyName(b) ?? ""),
      );
      const member = named[outOfOrder];
      if (member === undefined) return;
      context.report({
        node: member,
        messageId: "unsorted",
        data: { name: keys[outOfOrder], previous: keys[outOfOrder - 1] },
        suggest:
          between.length > 0
            ? []
            : [
                {
                  messageId: "sort",
                  fix: (fixer) =>
                    named.map((original, index) =>
                      fixer.replaceText(
                        original,
                        sourceCode.getText(sorted[index] ?? original),
                      ),
                    ),
                },
              ],
      });
    }

    return {
      ObjectExpression(node) {
        if (isInAsConst(node)) check(node, node.properties);
      },
    };
  },
});
