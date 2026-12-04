// The inputs of the scripting tools: a script inspected and edited, events described, variables and engine fields
// read and set, and dialogue analysed and previewed.
import { z } from "zod";
import { utf16Max } from "../zod-validation.js";
import {
  boundedName,
  boundedPath,
  customProperties,
  direction,
  identifier,
  revision,
  scriptEventTarget,
  scriptTarget,
  tileCoordinate,
} from "./schemas.js";
// Express the compiler's canonical decimal/safe-integer limit in JSON Schema as well as the service.
const variableId = z
  .string()
  .trim()
  .regex(
    /^(?:0|[1-9]\d{0,14}|[1-8]\d{15}|900[0-6]\d{12}|90070\d{11}|90071[0-8]\d{10}|900719[0-8]\d{9}|9007199[0-1]\d{8}|90071992[0-4]\d{7}|900719925[0-3]\d{6}|9007199254[0-6]\d{5}|90071992547[0-3]\d{4}|9007199254740[0-8]\d{2}|90071992547409[0-8]\d|900719925474099[01])$/u,
  )
  .describe(
    "Canonical nonnegative decimal string, e.g. 0 or 12: no leading zeros; maximum 9007199254740991. This is an authored ID, not an emulator memory address.",
  );
const variableSymbol = utf16Max(z.string().trim(), 256)
  .regex(/^var_[A-Za-z][A-Za-z0-9_]*$/u)
  .describe(
    "Optional compiler symbol, e.g. var_audit_counter. Must begin with var_ followed by an ASCII letter, then letters, digits or underscores. Omit to retain the existing symbol or generate one from a new variable's name.",
  );
const dialogueBase = {
  sceneId: identifier.optional(),
  actorId: identifier.optional(),
  triggerId: identifier.optional(),
  eventId: identifier.optional(),
  scriptKey: utf16Max(z.string().trim().min(1), 100).optional(),
  text: z.union([utf16Max(z.string(), 20_000), z.array(utf16Max(z.string(), 20_000)).min(1).max(100)]).optional(),
  eventCommand: z.literal("EVENT_TEXT").optional(),
  fontId: identifier.optional(),
  avatarId: identifier.optional(),
  profile: z
    .enum(["auto", "conservative"])
    .optional()
    .describe(
      "auto (default): each event's own text box, as GB Studio draws it (144 pixels and five lines by default, 16 pixels less with an avatar); conservative: a 128-pixel, three-line box.",
    ),
  maxWidthPx: z
    .number()
    .int()
    .min(1)
    .max(160)
    .optional()
    .describe("Overrides the text width in pixels, before an avatar's share."),
  maxVisibleLines: z.number().int().min(1).max(16).optional().describe("Overrides the lines a page shows at once."),
};
export const scriptSchemas = {
  scriptInspect: z
    .object({
      ...scriptTarget.partial().shape,
      target: scriptEventTarget
        .optional()
        .describe(
          "The same script as one object; give either target or sceneId with its optional actorId, triggerId, scriptKey and branchPath.",
        ),
      eventId: identifier.optional(),
    })
    .strict(),
  scriptEdit: z
    .object({
      action: z.enum(["insert", "update", "delete", "move"]),
      target: scriptEventTarget,
      eventId: identifier.optional(),
      event: customProperties.optional(),
      patch: customProperties.optional(),
      index: z.number().int().min(0).max(10_000).optional(),
      beforeEventId: identifier.optional(),
      afterEventId: identifier.optional(),
      expectedRevision: revision
        .optional()
        .describe(
          "Owner-resource revision returned by script_inspect for the same target, or the preceding successful script edit.",
        ),
    })
    .strict(),
  scriptTransition: z
    .object({
      target: scriptTarget,
      destinationSceneId: identifier,
      x: tileCoordinate,
      y: tileCoordinate,
      direction: direction.optional(),
      fadeSpeed: z.union([utf16Max(z.string(), 32), z.number().int().min(0).max(255)]).optional(),
      index: z.number().int().min(0).max(10_000).optional(),
      expectedRevision: revision
        .optional()
        .describe("Owner-resource revision from script_inspect for the same source target."),
    })
    .strict(),
  eventDescribe: z
    .object({
      events: z
        .array(utf16Max(z.string().trim().min(1), 64))
        .min(1)
        .max(5)
        .optional()
        .describe('Up to 5 event commands to describe in full, e.g. ["EVENT_IF","EVENT_SET_VALUE"].'),
      query: utf16Max(z.string().trim().min(1), 100)
        .optional()
        .describe(
          "Words to find in an event's command, name, summary, category or arg names, e.g. sound or actor position.",
        ),
      category: utf16Max(z.string().trim().min(1), 64)
        .optional()
        .describe("A category from the listing, e.g. Actor, Dialogue & Menus or Uncategorized."),
      includeDeprecated: z
        .boolean()
        .optional()
        .describe("List deprecated events too (default false); alone, lists every event."),
      cursor: z
        .string()
        .regex(/^\d{1,4}$/)
        .optional()
        .describe("A listing's nextCursor, to list the matches after it."),
      detail: z
        .enum(["full", "compact"])
        .optional()
        .describe("With events: compact leaves out descriptions and conditions (default full)."),
    })
    .strict(),
  variableInspect: z.object({ variableId: variableId.optional() }).strict(),
  variableSet: z
    .object({
      variableId: variableId.optional(),
      name: boundedName
        .optional()
        .describe("Required when creating a new variable; omit only to retain an existing name."),
      symbol: variableSymbol.optional(),
      expectedRevision: revision
        .optional()
        .describe("Variable-resource revision returned by variable_inspect or the preceding successful variable edit."),
    })
    .strict(),
  variableDelete: z
    .object({
      variableId,
      expectedRevision: revision
        .optional()
        .describe("Variable-resource revision returned by variable_inspect or the preceding successful variable edit."),
    })
    .strict(),
  engineFieldInspect: z
    .object({
      fieldIds: z.array(identifier).max(250).optional(),
      limit: z.number().int().min(1).max(250).optional(),
    })
    .strict(),
  engineFieldUpdate: z
    .object({
      updates: z
        .array(
          z
            .object({
              id: identifier,
              value: z.union([utf16Max(z.string(), 1_024), z.number().int().safe().finite()]),
            })
            .strict(),
        )
        .min(1)
        .max(100),
      expectedRevision: revision.optional(),
    })
    .strict(),
  dialogueAnalyze: z
    .object({
      ...dialogueBase,
      wrap: z.enum(["none", "word"]).optional(),
      paginate: z.boolean().optional(),
      includeSuggestion: z.boolean().optional(),
      eventLimit: z.number().int().min(1).max(2_048).optional(),
      pageLimit: z.number().int().min(1).max(4_096).optional(),
    })
    .strict(),
  dialoguePreview: z
    .object({
      ...dialogueBase,
      outputPath: boundedPath,
      pageIndex: z.number().int().min(0).max(4_095).optional(),
      pageIndices: z.array(z.number().int().min(0).max(4_095)).min(1).max(64).optional(),
      columns: z.number().int().min(1).max(8).optional(),
      magnification: z.number().int().min(1).max(4).optional(),
    })
    .strict(),
};
