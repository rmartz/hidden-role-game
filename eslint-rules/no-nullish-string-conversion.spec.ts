import { noNullishStringConversion } from "./no-nullish-string-conversion.ts";
import { ruleTester } from "./rule-tester.ts";

ruleTester.run("no-nullish-string-conversion", noNullishStringConversion, {
  valid: [
    "declare const n: number; String(n);",
    "declare const s: string; String(s);",
    "declare const e: unknown; String(e);",
    "declare const n: number | undefined; String(n ?? 0);",
    "declare const n: number | undefined; if (n !== undefined) String(n);",
    "function String(x: unknown) { return x; } declare const n: number | undefined; String(n);",
  ],
  invalid: [
    {
      code: "declare const n: number | undefined; String(n);",
      errors: [{ messageId: "nullish", data: { nullish: "undefined" } }],
    },
    {
      code: "declare const n: number | null; String(n);",
      errors: [{ messageId: "nullish", data: { nullish: "null" } }],
    },
    {
      code: "declare const o: { a?: { b: number } }; String(o.a?.b);",
      errors: [{ messageId: "nullish", data: { nullish: "undefined" } }],
    },
    {
      code: "declare const n: string | null | undefined; String(n);",
      errors: [
        { messageId: "nullish", data: { nullish: "null or undefined" } },
      ],
    },
  ],
});
