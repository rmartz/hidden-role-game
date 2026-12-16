import type { TSESTree } from "@typescript-eslint/utils";
import { AST_NODE_TYPES } from "@typescript-eslint/utils";

import { createRule } from "./create-rule.ts";
import {
  isJsxExpression,
  isScreamingCase,
  namedFunctionOf,
  returnsJsx,
} from "./jsx-functions.ts";

/**
 * SCREAMING_CASE says "constant", but a JSX value is either a component or a
 * render helper. Requires PascalCase for a component and camelCase for a
 * helper or a JSX-valued constant.
 */
export const noScreamingCaseJsx = createRule({
  name: "no-screaming-case-jsx",
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Disallow SCREAMING_CASE names for JSX values and JSX-returning functions.",
    },
    messages: {
      screaming:
        "`{{name}}` holds JSX, so it is not a SCREAMING_CASE constant. Name a component in PascalCase, and a render helper or JSX value in camelCase.",
    },
    schema: [],
  },
  create(context) {
    function check(
      node: TSESTree.FunctionDeclaration | TSESTree.VariableDeclarator,
    ): void {
      const named = namedFunctionOf(node);
      const id =
        named?.id ??
        (node.type === AST_NODE_TYPES.VariableDeclarator &&
        node.id.type === AST_NODE_TYPES.Identifier &&
        isJsxExpression(node.init)
          ? node.id
          : undefined);
      if (!id || !isScreamingCase(id.name)) return;
      if (named && !returnsJsx(named.fn)) return;
      context.report({
        node: id,
        messageId: "screaming",
        data: { name: id.name },
      });
    }
    return { FunctionDeclaration: check, VariableDeclarator: check };
  },
});
