import type { TSESTree } from "@typescript-eslint/utils";
import { AST_NODE_TYPES } from "@typescript-eslint/utils";

import { createRule } from "./create-rule.ts";

const COPY_NAME = /^[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)*_COPY$/;

function isAsConstObject(node: TSESTree.Expression | null): boolean {
  // `{ … } as const satisfies Record<Kind, string>` keeps the shape.
  if (node?.type === AST_NODE_TYPES.TSSatisfiesExpression)
    return isAsConstObject(node.expression);
  return (
    node?.type === AST_NODE_TYPES.TSAsExpression &&
    node.expression.type === AST_NODE_TYPES.ObjectExpression &&
    node.typeAnnotation.type === AST_NODE_TYPES.TSTypeReference &&
    node.typeAnnotation.typeName.type === AST_NODE_TYPES.Identifier &&
    node.typeAnnotation.typeName.name === "const"
  );
}

/**
 * Copy files (`copy.ts`, `Component.copy.ts`) hold user-facing strings for
 * i18n: each export is a `const {SCOPE}_COPY = { … } as const` object, so
 * every string is found the same way and stays a literal type.
 */
export const copyFileExports = createRule({
  name: "copy-file-exports",
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Require a copy file's exports to be `{SCOPE}_COPY` `as const` objects.",
    },
    messages: {
      shape:
        "A copy file exports only `export const {SCOPE}_COPY = { … } as const` objects.",
    },
    schema: [],
  },
  create(context) {
    return {
      ExportDefaultDeclaration(node) {
        context.report({ node, messageId: "shape" });
      },
      ExportNamedDeclaration(node) {
        const { declaration } = node;
        const conforms =
          declaration?.type === AST_NODE_TYPES.VariableDeclaration &&
          declaration.kind === "const" &&
          declaration.declarations.every(
            (declarator) =>
              declarator.id.type === AST_NODE_TYPES.Identifier &&
              COPY_NAME.test(declarator.id.name) &&
              isAsConstObject(declarator.init),
          );
        if (!conforms) context.report({ node, messageId: "shape" });
      },
    };
  },
});
