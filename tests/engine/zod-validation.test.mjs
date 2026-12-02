import assert from "node:assert/strict";
import test from "node:test";

import { z } from "zod";

import { codePointMax, utf16Max } from "../../engine/src/zod-validation.js";

test("UTF-16 maxima preserve discovery while rejecting supplementary overflows", () => {
  const schema = utf16Max(z.string(), 2);
  assert.equal(schema.safeParse("ab").success, true);
  assert.equal(schema.safeParse("😀").success, true);
  assert.equal(schema.safeParse("😀😀").success, false);
  assert.equal(z.toJSONSchema(schema, { io: "input" }).maxLength, 2);

  const stored = codePointMax(z.string(), 2);
  assert.equal(stored.safeParse("😀😀").success, true);
  assert.equal(stored.safeParse("😀😀😀").success, false);
});
