import { componentPropsInterface } from "./component-props-interface.ts";
import { ruleTester } from "./rule-tester.ts";

const filename = "react.tsx";

ruleTester.run("component-props-interface", componentPropsInterface, {
  valid: [
    {
      code: "interface RowProps { a: number } function Row({ a }: RowProps) { return <p>{a}</p>; }",
      filename,
    },
    { code: "function Row() { return <p />; }", filename },
    {
      code: "function renderRow({ a }: { a: number }) { return <p>{a}</p>; }",
      filename,
    },
    { code: "function Total({ a }: { a: number }) { return a; }", filename },
  ],
  invalid: [
    {
      code: "function Row({ a }: { a: number }) { return <p>{a}</p>; }",
      filename,
      errors: [{ messageId: "inline", data: { name: "Row" } }],
    },
    {
      code: "interface RowProps { a: number } const Row = ({ a, b }: RowProps & { b: string }) => <p>{a}{b}</p>;",
      filename,
      errors: [{ messageId: "inline", data: { name: "Row" } }],
    },
    {
      code: "interface Props { a: number } function Row({ a }: Props) { return <p>{a}</p>; }",
      filename,
      errors: [{ messageId: "bareProps", data: { name: "Row" } }],
    },
    {
      code: "function Card({ title }: Readonly<{ title: string }>) { return <p>{title}</p>; }",
      filename,
      errors: [{ messageId: "inline", data: { name: "Card" } }],
    },
  ],
});
