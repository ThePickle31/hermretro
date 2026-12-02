/** Keep Zod 4's JSON Schema maximum while preserving Zod 3's JavaScript string-length boundary. */
export function utf16Max(schema, maximum) {
  return schema.max(maximum).refine((value) => value.length <= maximum, {
    message: `String must contain at most ${maximum} UTF-16 code units.`,
  });
}

/** Reader-only compatibility for bounded data that engine 2.0.58 could persist with Zod 4. */
export function codePointMax(schema, maximum) {
  return schema.max(maximum);
}
