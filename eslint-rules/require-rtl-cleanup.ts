import type { TSESTree } from "@typescript-eslint/utils";
import { AST_NODE_TYPES } from "@typescript-eslint/utils";

import { createRule } from "./create-rule.ts";

const RENDERERS = new Set(["render", "renderHook"]);

function isCall(node: TSESTree.Node, name: string): boolean {
  return (
    node.type === AST_NODE_TYPES.CallExpression &&
    node.callee.type === AST_NODE_TYPES.Identifier &&
    node.callee.name === name
  );
}

/**
 * Vitest does not unmount Testing Library renders between tests on its own
 * (globals are off), so leftover DOM leaks into the next test. A test file
 * that imports `render`/`renderHook` must run `cleanup` in an `afterEach`.
 */
export const requireRtlCleanup = createRule({
  name: "require-rtl-cleanup",
  meta: {
    type: "problem",
    docs: {
      description:
        "Require `afterEach(cleanup)` in test files that render with Testing Library.",
    },
    messages: {
      missing:
        "This file renders with Testing Library but never runs `cleanup`. Add `afterEach(cleanup)`.",
    },
    schema: [],
  },
  create(context) {
    let renderImport: TSESTree.ImportDeclaration | undefined;
    let cleansUp = false;
    return {
      CallExpression(node) {
        if (
          isCall(node, "afterEach") &&
          node.arguments[0]?.type === AST_NODE_TYPES.Identifier &&
          node.arguments[0].name === "cleanup"
        )
          cleansUp = true;
        if (
          isCall(node, "cleanup") &&
          context.sourceCode
            .getAncestors(node)
            .some((ancestor) => isCall(ancestor, "afterEach"))
        )
          cleansUp = true;
      },
      ImportDeclaration(node) {
        if (
          node.source.value === "@testing-library/react" &&
          node.specifiers.some(
            (specifier) =>
              specifier.type === AST_NODE_TYPES.ImportSpecifier &&
              specifier.imported.type === AST_NODE_TYPES.Identifier &&
              RENDERERS.has(specifier.imported.name),
          )
        )
          renderImport = node;
      },
      "Program:exit"() {
        if (renderImport && !cleansUp)
          context.report({ node: renderImport, messageId: "missing" });
      },
    };
  },
});
