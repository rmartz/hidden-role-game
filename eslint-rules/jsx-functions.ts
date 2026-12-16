import type { TSESTree } from "@typescript-eslint/utils";
import { AST_NODE_TYPES } from "@typescript-eslint/utils";

export type FunctionNode =
  | TSESTree.ArrowFunctionExpression
  | TSESTree.FunctionDeclaration
  | TSESTree.FunctionExpression;

export const PASCAL_CASE = /^[A-Z][a-z0-9]*(?:[A-Z][a-z0-9]*)*$/;
export const SCREAMING_CASE = /^[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)*$/;

/** True for a PascalCase name like `LedgerRow` (not `LEDGER_ROW` or `L`). */
export function isPascalCase(name: string): boolean {
  return PASCAL_CASE.test(name) && /[a-z]/.test(name);
}

/** True for a SCREAMING_CASE name of two or more characters, like `ROW` or `LEDGER_ROW`. */
export function isScreamingCase(name: string): boolean {
  return name.length > 1 && SCREAMING_CASE.test(name);
}

export function isFunctionNode(
  node: TSESTree.Node | null | undefined,
): node is FunctionNode {
  return (
    node?.type === AST_NODE_TYPES.ArrowFunctionExpression ||
    node?.type === AST_NODE_TYPES.FunctionDeclaration ||
    node?.type === AST_NODE_TYPES.FunctionExpression
  );
}

/** True when the expression evaluates to JSX on at least one branch. */
export function isJsxExpression(
  node: TSESTree.Node | null | undefined,
): boolean {
  switch (node?.type) {
    case AST_NODE_TYPES.JSXElement:
    case AST_NODE_TYPES.JSXFragment:
      return true;
    case AST_NODE_TYPES.ConditionalExpression:
      return (
        isJsxExpression(node.consequent) || isJsxExpression(node.alternate)
      );
    case AST_NODE_TYPES.LogicalExpression:
      return isJsxExpression(node.left) || isJsxExpression(node.right);
    case AST_NODE_TYPES.TSAsExpression:
    case AST_NODE_TYPES.TSNonNullExpression:
    case AST_NODE_TYPES.TSSatisfiesExpression:
      return isJsxExpression(node.expression);
    default:
      return false;
  }
}

/** Collects a function body's own return statements, skipping nested functions. */
export function collectReturns(
  statement: TSESTree.Statement | null | undefined,
  found: TSESTree.ReturnStatement[] = [],
): TSESTree.ReturnStatement[] {
  switch (statement?.type) {
    case AST_NODE_TYPES.ReturnStatement:
      found.push(statement);
      break;
    case AST_NODE_TYPES.BlockStatement:
      for (const child of statement.body) collectReturns(child, found);
      break;
    case AST_NODE_TYPES.IfStatement:
      collectReturns(statement.consequent, found);
      collectReturns(statement.alternate, found);
      break;
    case AST_NODE_TYPES.SwitchStatement:
      for (const switchCase of statement.cases)
        for (const child of switchCase.consequent) collectReturns(child, found);
      break;
    case AST_NODE_TYPES.TryStatement:
      collectReturns(statement.block, found);
      collectReturns(statement.handler?.body, found);
      collectReturns(statement.finalizer, found);
      break;
    case AST_NODE_TYPES.DoWhileStatement:
    case AST_NODE_TYPES.ForInStatement:
    case AST_NODE_TYPES.ForOfStatement:
    case AST_NODE_TYPES.ForStatement:
    case AST_NODE_TYPES.LabeledStatement:
    case AST_NODE_TYPES.WhileStatement:
      collectReturns(statement.body, found);
      break;
    default:
      break;
  }
  return found;
}

/** Return statements of a function that return JSX (an arrow's JSX body counts as one). */
export function jsxReturns(fn: FunctionNode): TSESTree.Node[] {
  if (fn.body.type !== AST_NODE_TYPES.BlockStatement)
    return isJsxExpression(fn.body) ? [fn.body] : [];
  return collectReturns(fn.body).filter((ret) => isJsxExpression(ret.argument));
}

export function returnsJsx(fn: FunctionNode): boolean {
  return jsxReturns(fn).length > 0;
}

/**
 * Unwraps a wrapper call like `memo(() => …)` or `forwardRef(function …)` to
 * the function it wraps, so wrapped components are checked like bare ones.
 */
export function unwrapFunction(
  node: TSESTree.Node | null | undefined,
): FunctionNode | undefined {
  if (isFunctionNode(node)) return node;
  if (node?.type === AST_NODE_TYPES.CallExpression)
    return unwrapFunction(node.arguments[0]);
  return undefined;
}

/** A named function: a declaration, or a function assigned to a `const`. */
export interface NamedFunction {
  fn: FunctionNode;
  id: TSESTree.Identifier;
}

/** Resolves the function a declaration or declarator defines, with its name. */
export function namedFunctionOf(
  node: TSESTree.FunctionDeclaration | TSESTree.VariableDeclarator,
): NamedFunction | undefined {
  if (node.type === AST_NODE_TYPES.FunctionDeclaration)
    return node.id ? { fn: node, id: node.id } : undefined;
  const fn = unwrapFunction(node.init);
  return fn && node.id.type === AST_NODE_TYPES.Identifier
    ? { fn, id: node.id }
    : undefined;
}
