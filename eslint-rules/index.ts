import { alphabeticalConstObjects } from "./alphabetical-const-objects.ts";
import { componentPropsInterface } from "./component-props-interface.ts";
import { copyFileExports } from "./copy-file-exports.ts";
import { noCapitalizedJsxHelper } from "./no-capitalized-jsx-helper.ts";
import { noImmediateReturn } from "./no-immediate-return.ts";
import { noNullishStringConversion } from "./no-nullish-string-conversion.ts";
import { noScreamingCaseJsx } from "./no-screaming-case-jsx.ts";
import { requireRtlCleanup } from "./require-rtl-cleanup.ts";

/** This repository's own ESLint rules, registered as the `local` plugin. */
export const localPlugin = {
  meta: { name: "local" },
  rules: {
    "alphabetical-const-objects": alphabeticalConstObjects,
    "component-props-interface": componentPropsInterface,
    "copy-file-exports": copyFileExports,
    "no-capitalized-jsx-helper": noCapitalizedJsxHelper,
    "no-immediate-return": noImmediateReturn,
    "no-nullish-string-conversion": noNullishStringConversion,
    "no-screaming-case-jsx": noScreamingCaseJsx,
    "require-rtl-cleanup": requireRtlCleanup,
  },
};
