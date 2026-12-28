import { expect, test } from "vitest";

import * as z from "zod/v4";

test("string length", async () => {
  try {
    await z.string().length(4).parseAsync("asd");
  } catch (err) {
    // ("String must contain exactly 4 character(s)");
    expect((err as z.ZodError).issues).toMatchInlineSnapshot(`
      [
        {
          "code": "too_small",
          "exact": true,
          "inclusive": true,
          "message": "Too small: expected string to have exactly 4 characters",
          "minimum": 4,
          "origin": "string",
          "path": [],
        },
      ]
    `);
  }

  try {
    await z.string().length(4).parseAsync("asdaa");
  } catch (err) {
    // ("String must contain exactly 4 character(s)");
    expect((err as z.ZodError).issues).toMatchInlineSnapshot(`
      [
        {
          "code": "too_big",
          "exact": true,
          "inclusive": true,
          "maximum": 4,
          "message": "Too big: expected string to have exactly 4 characters",
          "origin": "string",
          "path": [],
        },
      ]
    `);
  }
});

test("string min/max", async () => {
  try {
    await z.string().min(4).parseAsync("asd");
  } catch (err) {
    // ("String must contain at least 4 character(s)");
    expect((err as z.ZodError).issues).toMatchInlineSnapshot(`
      [
        {
          "code": "too_small",
          "inclusive": true,
          "message": "Too small: expected string to have >=4 characters",
          "minimum": 4,
          "origin": "string",
          "path": [],
        },
      ]
    `);
  }
});

test("string max", async () => {
  try {
    await z.string().max(4).parseAsync("aasdfsdfsd");
  } catch (err) {
    // ("String must contain at most 4 character(s)");
    expect((err as z.ZodError).issues).toMatchInlineSnapshot(`
      [
        {
          "code": "too_big",
          "inclusive": true,
          "maximum": 4,
          "message": "Too big: expected string to have <=4 characters",
          "origin": "string",
          "path": [],
        },
      ]
    `);
  }
});

test("number min", async () => {
  try {
    await z.number().min(3).parseAsync(2);
  } catch (err) {
    // ("Number must be greater than or equal to 3");
    expect((err as z.ZodError).issues).toMatchInlineSnapshot(`
      [
        {
          "code": "too_small",
          "inclusive": true,
          "message": "Too small: expected number to be >=3",
          "minimum": 3,
          "origin": "number",
          "path": [],
        },
      ]
    `);
  }
});

test("number gte", async () => {
  try {
    await z.number().gte(3).parseAsync(2);
  } catch (err) {
    // ("Number must be greater than or equal to 3");
    expect((err as z.ZodError).issues).toMatchInlineSnapshot(`
      [
        {
          "code": "too_small",
          "inclusive": true,
          "message": "Too small: expected number to be >=3",
          "minimum": 3,
          "origin": "number",
          "path": [],
        },
      ]
    `);
  }
});

test("number gt", async () => {
  try {
    await z.number().gt(3).parseAsync(3);
  } catch (err) {
    // ("Number must be greater than or equal to 3");
    expect((err as z.ZodError).issues).toMatchInlineSnapshot(`
      [
        {
          "code": "too_small",
          "inclusive": false,
          "message": "Too small: expected number to be >3",
          "minimum": 3,
          "origin": "number",
          "path": [],
        },
      ]
    `);
  }
});

test("number max", async () => {
  try {
    await z.number().max(3).parseAsync(4);
  } catch (err) {
    // ("Number must be less than or equal to 3");
    expect((err as z.ZodError).issues).toMatchInlineSnapshot(`
      [
        {
          "code": "too_big",
          "inclusive": true,
          "maximum": 3,
          "message": "Too big: expected number to be <=3",
          "origin": "number",
          "path": [],
        },
      ]
    `);
  }
});

test("number lte", async () => {
  try {
    await z.number().lte(3).parseAsync(4);
  } catch (err) {
    // ("Number must be less than or equal to 3");
    expect((err as z.ZodError).issues).toMatchInlineSnapshot(`
      [
        {
          "code": "too_big",
          "inclusive": true,
          "maximum": 3,
          "message": "Too big: expected number to be <=3",
          "origin": "number",
          "path": [],
        },
      ]
    `);
  }
});

test("number lt", async () => {
  try {
    await z.number().lt(3).parseAsync(3);
  } catch (err) {
    // ("Number must be less than or equal to 3");
    expect((err as z.ZodError).issues).toMatchInlineSnapshot(`
      [
        {
          "code": "too_big",
          "inclusive": false,
          "maximum": 3,
          "message": "Too big: expected number to be <3",
          "origin": "number",
          "path": [],
        },
      ]
    `);
  }
});

test("number nonnegative", async () => {
  try {
    await z.number().nonnegative().parseAsync(-1);
  } catch (err) {
    // ("Number must be greater than or equal to 0");
    expect((err as z.ZodError).issues).toMatchInlineSnapshot(`
      [
        {
          "code": "too_small",
          "inclusive": true,
          "message": "Too small: expected number to be >=0",
          "minimum": 0,
          "origin": "number",
          "path": [],
        },
      ]
    `);
  }
});

test("number nonpositive", async () => {
  try {
    await z.number().nonpositive().parseAsync(1);
  } catch (err) {
    // ("Number must be less than or equal to 0");
    expect((err as z.ZodError).issues).toMatchInlineSnapshot(`
      [
        {
          "code": "too_big",
          "inclusive": true,
          "maximum": 0,
          "message": "Too big: expected number to be <=0",
          "origin": "number",
          "path": [],
        },
      ]
    `);
  }
});

test("number negative", async () => {
  try {
    await z.number().negative().parseAsync(1);
  } catch (err) {
    // ("Number must be less than 0");
    expect((err as z.ZodError).issues).toMatchInlineSnapshot(`
      [
        {
          "code": "too_big",
          "inclusive": false,
          "maximum": 0,
          "message": "Too big: expected number to be <0",
          "origin": "number",
          "path": [],
        },
      ]
    `);
  }
});

test("number positive", async () => {
  try {
    await z.number().positive().parseAsync(-1);
  } catch (err) {
    // ("Number must be greater than 0");
    expect((err as z.ZodError).issues).toMatchInlineSnapshot(`
      [
        {
          "code": "too_small",
          "inclusive": false,
          "message": "Too small: expected number to be >0",
          "minimum": 0,
          "origin": "number",
          "path": [],
        },
      ]
    `);
  }
});

const leaves: Record<string, () => z.ZodType> = {
  string: () => z.string(),
  bounded: () => z.string().min(2).max(3),
  "bigint floor": () => z.string().min(5n as any),
  number: () => z.number(),
  int: () => z.int().gte(0).lt(100),
  exclusive: () => z.number().gt(1).lte(5),
  "date bound": () => z.number().gt(new Date(0) as any),
  boolean: () => z.boolean(),
  bigint: () => z.bigint().min(2n),
  date: () => z.date(),
  "bounded date": () => z.date().max(new Date(5)),
  any: () => z.any(),
  unknown: () => z.unknown(),
  enum: () => z.enum(["a", "ab"]),
  literal: () => z.literal(["a", 1, null, undefined]),
  coerced: () => z.coerce.number(),
  trimmed: () => z.string().trim().min(1),
  refined: () => z.string().refine((value) => value !== "ab"),
  optional: () => z.string().max(2).optional(),
  nullish: () => z.number().nullish(),
  default: () => z.string().default("d"),
  "optional default": () => z.string().default("d").optional(),
  "nullable date": () => z.date().nullable(),
  "optional object": () => z.object({ a: z.string() }).optional(),
};
class OwnDate extends Date {}
const values = [
  ..."a|ab|abc|abcd| a|😀|a😀|😀😀|1".split("|"),
  ...["", 0, -0, 1, 2, 2.5, 99, 100, Number.NaN, Number.POSITIVE_INFINITY, 2n, 1n, true, null, undefined],
  ...[new Date(0), new Date(9), new Date(Number.NaN), new OwnDate(0), { a: "x" }, ["a", "b"], new String("ab")],
];

// hides the predicate, as any wrapper around `run` does
function unasked<T extends z.ZodType>(schema: T): T {
  const run = schema._zod.run;
  schema._zod.run = (payload, ctx) => run.call(schema._zod, payload, ctx);
  return schema;
}

test.skipIf(z.core.globalConfig.postProcessor).each(Object.entries(leaves))(
  "%s answers from its predicate as it would from a run",
  (_, make) => {
    const [asked, reference] = [make(), unasked(make())];
    const outcome = (parse: () => unknown) => {
      try {
        return parse();
      } catch (err) {
        return String(err);
      }
    };
    for (const value of values) {
      const expected = outcome(() => reference.safeParse(value));
      expect(outcome(() => asked.safeParse(value))).toEqual(expected);
      // params turn the predicate off at the entry
      expect(outcome(() => asked.safeParse(value, {}))).toEqual(expected);
      if ((expected as any).success) expect(asked.parse(value)).toEqual((expected as any).data);

      for (const jitless of [true, false]) {
        const container = (leaf: z.ZodType) =>
          [z.object({ k: leaf }), z.array(leaf), z.record(z.string(), leaf)] as const;
        const [object, array, record] = container(make());
        const [plainObject, plainArray, plainRecord] = container(unasked(make()));
        for (const input of [{ k: value }, {}, Object.create({ k: value })]) {
          // compiled from its third parse
          for (let i = 0; i < 4; i++) {
            const got = outcome(() => object.safeParse(input, { jitless }));
            const want = outcome(() => plainObject.safeParse(input, { jitless }));
            expect(got).toEqual(want);
            expect(Object.keys((got as any).data ?? {})).toEqual(Object.keys((want as any).data ?? {}));
          }
        }
        expect(outcome(() => array.safeParse([value]))).toEqual(outcome(() => plainArray.safeParse([value])));
        expect(outcome(() => record.safeParse({ k: value }))).toEqual(
          outcome(() => plainRecord.safeParse({ k: value }))
        );
      }
    }
  }
);

test.skipIf(z.core.globalConfig.postProcessor)("an invalid date calls getTime once", () => {
  const schema = z.date();
  for (const parse of [schema.parse, schema.safeParse]) {
    const date = new Date();
    let calls = 0;
    date.getTime = () => (++calls === 1 ? Number.NaN : 0);
    if (parse === schema.parse) expect(() => parse(date)).toThrow(z.ZodError);
    else expect(schema.safeParse(date).success).toBe(false);
    expect(calls).toBe(1);
  }
});

test.skipIf(z.core.globalConfig.postProcessor)("a replacement date parser uses its own error map", () => {
  const date = z.date();
  date._zod.run = z.date({ error: "replacement" })._zod.run;
  expect(() => date.parse(null)).toThrow("replacement");
});
