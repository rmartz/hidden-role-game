import type { TSESTree } from "@typescript-eslint/utils";
import { AST_NODE_TYPES, ESLintUtils } from "@typescript-eslint/utils";
import type ts from "typescript";

import { createRule } from "./create-rule.ts";
import { isPascalCase, namedFunctionOf, returnsJsx } from "./jsx-functions.ts";

const REACT_TYPE_NAMES = new Set([
  "Element",
  "ReactElement",
  "ReactNode",
  "ReactPortal",
]);

function isDeclaredByReact(symbol: ts.Symbol | undefined): boolean {
  return (
    symbol?.declarations?.some((declaration) =>
      declaration.getSourceFile().fileName.includes("/@types/react/"),
    ) ?? false
  );
}

/** True when a type is (or unions in) a React element or node. */
function isReactRenderType(type: ts.Type): boolean {
  if (
    type.aliasSymbol &&
    REACT_TYPE_NAMES.has(type.aliasSymbol.name) &&
    isDeclaredByReact(type.aliasSymbol)
  )
    return true;
  if (type.isUnion()) return type.types.some(isReactRenderType);
  const symbol = type.getSymbol();
  return (
    symbol !== undefined &&
    REACT_TYPE_NAMES.has(symbol.name) &&
    isDeclaredByReact(symbol)
  );
}

/** True for `forwardRef(…)` or `React.forwardRef(…)`, whose render takes `(props, ref)`. */
function isForwardRefCall(node: TSESTree.Node | null | undefined): boolean {
  if (node?.type !== AST_NODE_TYPES.CallExpression) return false;
  const { callee } = node;
  const name =
    callee.type === AST_NODE_TYPES.MemberExpression ? callee.property : callee;
  return name.type === AST_NODE_TYPES.Identifier && name.name === "forwardRef";
}

/**
 * A capitalized function that returns JSX reads as a component, so it must be
 * one: rendered as `<Name />` (never called as `Name()`, which skips React's
 * component boundary — its hooks would run in the caller), and taking a single
 * props object. Otherwise it is a render helper and should be camelCase.
 */
export const noCapitalizedJsxHelper = createRule({
  name: "no-capitalized-jsx-helper",
  meta: {
    type: "problem",
    docs: {
      description:
        "Require capitalized JSX-returning functions to be real components.",
    },
    messages: {
      called:
        "`{{name}}` returns JSX and is capitalized like a component, so render it as `<{{name}} />` instead of calling it. If it is a helper, rename it to camelCase.",
      params:
        "`{{name}}` is capitalized like a component but takes {{count}} parameters. A component takes one props object with a named props interface; otherwise rename it to a camelCase helper.",
    },
    schema: [],
  },
  create(context) {
    const services = ESLintUtils.getParserServices(context);

    function checkDefinition(
      node: TSESTree.FunctionDeclaration | TSESTree.VariableDeclarator,
    ): void {
      const named = namedFunctionOf(node);
      const maxParams =
        node.type === AST_NODE_TYPES.VariableDeclarator &&
        isForwardRefCall(node.init)
          ? 2
          : 1;
      if (
        !named ||
        !isPascalCase(named.id.name) ||
        named.fn.params.length <= maxParams ||
        !returnsJsx(named.fn)
      )
        return;
      context.report({
        node: named.id,
        messageId: "params",
        data: { name: named.id.name, count: named.fn.params.length },
      });
    }

    return {
      CallExpression(node) {
        if (
          node.callee.type !== AST_NODE_TYPES.Identifier ||
          !isPascalCase(node.callee.name) ||
          !isReactRenderType(services.getTypeAtLocation(node))
        )
          return;
        context.report({
          node: node.callee,
          messageId: "called",
          data: { name: node.callee.name },
        });
      },
      FunctionDeclaration: checkDefinition,
      VariableDeclarator: checkDefinition,
    };
  },
});
