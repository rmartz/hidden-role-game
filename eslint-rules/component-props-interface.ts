import type { TSESTree } from "@typescript-eslint/utils";
import { AST_NODE_TYPES } from "@typescript-eslint/utils";

import { createRule } from "./create-rule.ts";
import { isPascalCase, namedFunctionOf, returnsJsx } from "./jsx-functions.ts";

function paramAnnotation(
  param: TSESTree.Parameter | undefined,
): TSESTree.TypeNode | undefined {
  if (param?.type === AST_NODE_TYPES.AssignmentPattern)
    return paramAnnotation(param.left);
  return param !== undefined && "typeAnnotation" in param
    ? param.typeAnnotation?.typeAnnotation
    : undefined;
}

function hasInlineLiteral(type: TSESTree.TypeNode): boolean {
  if (type.type === AST_NODE_TYPES.TSTypeLiteral) return true;
  // `Readonly<{ title: string }>` is still an inline type.
  if (type.type === AST_NODE_TYPES.TSTypeReference)
    return type.typeArguments?.params.some(hasInlineLiteral) ?? false;
  return (
    (type.type === AST_NODE_TYPES.TSIntersectionType ||
      type.type === AST_NODE_TYPES.TSUnionType) &&
    type.types.some(hasInlineLiteral)
  );
}

/**
 * A component's props are an explicitly named interface scoped to it
 * (`interface LedgerRowProps`), never an inline object type in the signature
 * and never a bare, unsearchable `Props`.
 */
export const componentPropsInterface = createRule({
  name: "component-props-interface",
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Disallow inline object types and a bare `Props` for component props.",
    },
    messages: {
      bareProps:
        "Name the props interface after its component (`{{name}}Props`), not a bare `Props`.",
      inline:
        "Declare `{{name}}`'s props as a named interface (`interface {{name}}Props`) instead of an inline type.",
    },
    schema: [],
  },
  create(context) {
    function check(
      node: TSESTree.FunctionDeclaration | TSESTree.VariableDeclarator,
    ): void {
      const named = namedFunctionOf(node);
      if (!named || !isPascalCase(named.id.name) || !returnsJsx(named.fn))
        return;
      const type = paramAnnotation(named.fn.params[0]);
      if (type === undefined) return;
      const data = { name: named.id.name };
      if (hasInlineLiteral(type))
        context.report({ node: type, messageId: "inline", data });
      else if (
        type.type === AST_NODE_TYPES.TSTypeReference &&
        type.typeName.type === AST_NODE_TYPES.Identifier &&
        type.typeName.name === "Props"
      )
        context.report({ node: type, messageId: "bareProps", data });
    }
    return { FunctionDeclaration: check, VariableDeclarator: check };
  },
});
