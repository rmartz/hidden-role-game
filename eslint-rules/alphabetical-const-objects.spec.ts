import { alphabeticalConstObjects } from "./alphabetical-const-objects.ts";
import { ruleTester } from "./rule-tester.ts";

ruleTester.run("alphabetical-const-objects", alphabeticalConstObjects, {
  valid: [
    "const COPY = { body: 'b', title: 't' } as const;",
    "const COPY = { nested: { a: 1, b: 2 }, title: 't' } as const;",
    // Not `as const`: order is free.
    "const options = { title: 't', body: 'b' };",
    // A spread makes order meaningful.
    "const base = { a: 1 }; const COPY = { z: 1, ...base, b: 2 } as const;",
    // Enums are left to perfectionist/sort-enums.
    'enum Tier { Reserve = "reserve", Investment = "investment" }',
  ],
  invalid: [
    {
      code: "const COPY = { title: 't', body: (n: number) => `${n}` } as const;",
      errors: [
        {
          messageId: "unsorted",
          data: { name: "body", previous: "title" },
          suggestions: [
            {
              messageId: "sort",
              output:
                "const COPY = { body: (n: number) => `${n}`, title: 't' } as const;",
            },
          ],
        },
      ],
    },
    {
      code: "const COPY = { a: { d: 1, c: 2 } } as const;",
      errors: [
        {
          messageId: "unsorted",
          data: { name: "c", previous: "d" },
          suggestions: [
            {
              messageId: "sort",
              output: "const COPY = { a: { c: 2, d: 1 } } as const;",
            },
          ],
        },
      ],
    },
    {
      // A comment between members: reported, with no suggestion.
      code: "const COPY = {\n  // the heading\n  title: 't',\n  body: 'b',\n} as const;",
      errors: [{ messageId: "unsorted", suggestions: [] }],
    },
  ],
});
