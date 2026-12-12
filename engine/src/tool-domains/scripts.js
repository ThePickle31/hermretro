import { editCollisions, inspectCollisions } from "../authoring/collisions.js";
import { previewDialogue } from "../authoring/dialogue-preview.js";
import { analyzeDialogue } from "../authoring/dialogue.js";
import { inspectEngineFields, updateEngineFields } from "../authoring/engine-fields.js";
import { createSceneTransition, editScript, inspectScript, liftTargetEventId } from "../authoring/game-scripts.js";
import { inspectVariables, updateVariable } from "../authoring/game-variables.js";
import { describeEvents } from "../events/event-catalog.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { worldDependencies } from "../world/world-queries.js";
import { readOnly, updateExisting } from "./annotations.js";
import { makeDomainHelpers } from "./domain-helpers.js";
import { scriptSchemas } from "./script-schemas.js";
import { worldSchemas } from "./world-schemas.js";

function inspectedScriptTarget({ target, eventId: _eventId, ...flat }) {
  if (target !== undefined && Object.keys(flat).length > 0) {
    throw new GameStudioProjectError(
      "INVALID_INPUT",
      "Give the script as target or as sceneId with its actorId, triggerId, scriptKey and branchPath, not both",
    );
  }
  if (target === undefined && flat.sceneId === undefined) {
    throw new GameStudioProjectError(
      "INVALID_INPUT",
      "script_inspect requires sceneId, with optional actorId, triggerId, scriptKey and branchPath",
    );
  }
  return target ?? flat;
}

export function registerScriptTools(server, context) {
  const { inspect, mutate, authoredOutput } = makeDomainHelpers(context);
  server.registerTool(
    "script_inspect",
    {
      title: "Inspect gameplay script",
      description:
        "Read one scene, actor, trigger, or nested event-branch script, named by sceneId with optional actorId, triggerId, scriptKey and branchPath (or the same fields as target). Returns its owner-resource revision for script_edit or script_transition; this differs from the project revision.",
      inputSchema: scriptSchemas.scriptInspect,
      annotations: readOnly,
    },
    async (input) =>
      context.safely(() => {
        const request = liftTargetEventId({
          target: inspectedScriptTarget(input),
          ...(input.eventId === undefined ? {} : { eventId: input.eventId }),
        });
        return context.runRead((project, access) => inspectScript(project.projectPath, request, access));
      }),
  );
  server.registerTool(
    "script_edit",
    {
      title: "Edit gameplay script event",
      description:
        "Insert, update, delete, or reorder one native event. Guard with script_inspect.revision for the same target; the returned revision can guard the next edit.",
      inputSchema: scriptSchemas.scriptEdit,
      annotations: updateExisting,
    },
    async (input) => mutate((project, access) => editScript(project.projectPath, liftTargetEventId(input), access)),
  );
  server.registerTool(
    "script_transition",
    {
      title: "Create a scene transition",
      description:
        "Insert a typed scene-switch event after checking its destination and coordinate bounds. Inspect destination collisions separately for passability. Guard with script_inspect.revision for the same source target.",
      inputSchema: scriptSchemas.scriptTransition,
      annotations: updateExisting,
    },
    async (input) => mutate((project, access) => createSceneTransition(project.projectPath, input, access)),
  );
  server.registerTool(
    "event_describe",
    {
      title: "Describe GB Studio events",
      description:
        "Look up GB Studio's script events. With no arguments, list the categories; with query, category or includeDeprecated, list matching events (command, name, one-line summary; 40 at a time, nextCursor for more); with events, describe up to 5: every arg with its type, default, allowed values and the conditions under which it is used, child branches, warnings, deprecation with its replacement and how to convert, what the event needs first, and an example to adapt. Read from GB Studio's own event definitions; needs no project.",
      inputSchema: scriptSchemas.eventDescribe,
      annotations: readOnly,
    },
    async (input) => context.safely(() => describeEvents(input)),
  );
  server.registerTool(
    "variable_inspect",
    {
      title: "Inspect named game variables",
      description:
        "Read authored global variable metadata and its resource revision. Use emulator_debug for live values; this tool does not read runtime memory.",
      inputSchema: scriptSchemas.variableInspect,
      annotations: readOnly,
    },
    async (input) => inspect((project, access) => inspectVariables(project.projectPath, input, access)),
  );
  server.registerTool(
    "variable_set",
    {
      title: "Create or update a named variable",
      description:
        "Create or update an authored global variable. Provide a name for a new variable; omit its ID or symbol for automatic defaults, or supply a decimal ID and var_<identifier> symbol. Guard with variable_inspect.revision; this does not change live emulator memory.",
      inputSchema: scriptSchemas.variableSet,
      annotations: updateExisting,
    },
    async (input) =>
      mutate((project, access) => updateVariable(project.projectPath, { ...input, action: "upsert" }, access)),
  );
  server.registerTool(
    "variable_delete",
    {
      title: "Delete a named variable",
      description:
        "Delete an unreferenced authored global variable; guard with variable_inspect.revision. Use world_dependencies if deletion is blocked. This does not change live emulator memory.",
      inputSchema: scriptSchemas.variableDelete,
      annotations: updateExisting,
    },
    async (input) =>
      mutate((project, access) => updateVariable(project.projectPath, { ...input, action: "delete" }, access)),
  );
  server.registerTool(
    "engine_field_inspect",
    {
      title: "Inspect native engine field overrides",
      description:
        "Read bounded native engine-field overrides, preserving numeric checkbox values and the resource's exact revision.",
      inputSchema: scriptSchemas.engineFieldInspect,
      annotations: readOnly,
    },
    async (input) => inspect((project, access) => inspectEngineFields(project.projectPath, input, access)),
  );
  server.registerTool(
    "engine_field_update",
    {
      title: "Update native engine field overrides",
      description:
        "Safely update or append bounded native engine-field overrides with numeric checkbox validation and optional optimistic resource revisions.",
      inputSchema: scriptSchemas.engineFieldUpdate,
      annotations: updateExisting,
    },
    async (input) => mutate((project, access) => updateEngineFields(project.projectPath, input, access)),
  );
  server.registerTool(
    "collision_inspect",
    {
      title: "Inspect scene collision tiles",
      description: "Decode a bounded rectangular sample of the selected scene's actual hexadecimal collision grid.",
      inputSchema: worldSchemas.collisionInspect,
      annotations: readOnly,
    },
    async (input) => inspect((project, access) => inspectCollisions(project.projectPath, input, access)),
  );
  server.registerTool(
    "collision_edit",
    {
      title: "Edit scene collision tiles",
      description:
        "Change bounded collision tiles or rectangles in an unbound scene. For a bound tilemap use tilemap_edit to synchronize its recipe. Untouched bytes stay intact; resetInvalid explicitly replaces a malformed grid with zeros before editing.",
      inputSchema: worldSchemas.collisionEdit,
      annotations: updateExisting,
    },
    async (input) => mutate((project, access) => editCollisions(project.projectPath, input, access)),
  );
  server.registerTool(
    "dialogue_analyze",
    {
      title: "Analyze authored dialogue fit",
      description:
        "Measure real selected-font glyph widths, explicit authored pages, dialogue-card layouts, overflow, and optional safe wrapping suggestions.",
      inputSchema: scriptSchemas.dialogueAnalyze,
      annotations: readOnly,
    },
    async (input) => inspect((project, access) => analyzeDialogue(project.projectPath, input, access)),
  );
  server.registerTool(
    "dialogue_preview",
    {
      title: "Preview authored dialogue",
      description:
        "Write a bounded native-size font-aware static dialogue preview explicitly labeled as not emulator or runtime verified.",
      inputSchema: scriptSchemas.dialoguePreview,
      annotations: updateExisting,
    },
    async (input) => mutate((project, access) => previewDialogue(project.projectPath, input, access), authoredOutput),
  );
  server.registerTool(
    "world_dependencies",
    {
      title: "Inspect indexed gameplay dependencies",
      description:
        "Read gameplay relationships and semantic coverage without changing project files. Page references with cursor and coverage reasons with coverageCursor; both retain totals and generation-bound cursors within 32 KiB. Coverage can be incomplete because of unresolved native references or unsupported custom-event sources, authored contract, or invocation; compiling, retrying or adopting a tilemap cannot establish an unsupported custom-event contract.",
      inputSchema: worldSchemas.worldDependencies,
      annotations: readOnly,
    },
    async (input) => inspect((_project, access) => worldDependencies(access, input)),
  );
}
