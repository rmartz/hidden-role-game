import { requireRtlCleanup } from "./require-rtl-cleanup.ts";
import { ruleTester } from "./rule-tester.ts";

const imports =
  'import { cleanup, render } from "@testing-library/react"; import { afterEach } from "vitest";';

ruleTester.run("require-rtl-cleanup", requireRtlCleanup, {
  valid: [
    `${imports} afterEach(cleanup);`,
    `${imports} afterEach(() => { cleanup(); });`,
    'import { screen } from "@testing-library/react";',
    'import { render } from "./render";',
  ],
  invalid: [
    {
      code: imports,
      errors: [{ messageId: "missing" }],
    },
    {
      code: `${imports} cleanup();`,
      errors: [{ messageId: "missing" }],
    },
    {
      code: 'import { renderHook } from "@testing-library/react";',
      errors: [{ messageId: "missing" }],
    },
  ],
});
