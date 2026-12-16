import { noScreamingCaseJsx } from "./no-screaming-case-jsx.ts";
import { ruleTester } from "./rule-tester.ts";

const filename = "react.tsx";

ruleTester.run("no-screaming-case-jsx", noScreamingCaseJsx, {
  valid: [
    { code: "const MAX_ROWS = 10;", filename },
    { code: "const LABELS = { a: 'A' } as const;", filename },
    { code: "function LedgerRow() { return <tr />; }", filename },
    { code: "const renderRow = () => <tr />;", filename },
    { code: "const emptyState = <p />;", filename },
    { code: "function TOTAL() { return 1; }", filename },
  ],
  invalid: [
    {
      code: "const EMPTY_STATE = <p />;",
      filename,
      errors: [{ messageId: "screaming", data: { name: "EMPTY_STATE" } }],
    },
    {
      code: "const ROW = () => <tr />;",
      filename,
      errors: [{ messageId: "screaming", data: { name: "ROW" } }],
    },
    {
      code: "function LEDGER_ROW(ok: boolean) { if (ok) { return <tr />; } return null; }",
      filename,
      errors: [{ messageId: "screaming", data: { name: "LEDGER_ROW" } }],
    },
    {
      code: "declare function memo<T>(c: T): T; const ROW = memo(() => <tr />);",
      filename,
      errors: [{ messageId: "screaming", data: { name: "ROW" } }],
    },
    {
      code: "const ICON = (on: boolean) => on ? <b /> : <i />;",
      filename,
      errors: [{ messageId: "screaming", data: { name: "ICON" } }],
    },
  ],
});
