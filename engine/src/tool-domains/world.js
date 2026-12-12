import { deleteActor, inspectActor, updateActor } from "../authoring/actors.js";
import { applySceneBatch, deleteScene, inspectScene } from "../authoring/scene-batch.js";
import { createTrigger, deleteTrigger, inspectTrigger, updateTrigger } from "../authoring/triggers.js";
import { createOnly, readOnly, updateExisting } from "./annotations.js";
import { makeDomainHelpers } from "./domain-helpers.js";
import { worldSchemas } from "./world-schemas.js";

export function registerWorldTools(server, context) {
  const { inspect, mutate, transact } = makeDomainHelpers(context);
  server.registerTool(
    "scene_inspect",
    {
      title: "Inspect one scene",
      description:
        "Read a scene and up to 25 actors and 25 triggers. Returns project revision for scene_apply/delete and exact sceneRevision for trigger_create or scene-owned script edits. Scripts are omitted by default; use script_inspect for one event or branch. Check truncated for omissions.",
      inputSchema: worldSchemas.sceneInspect,
      annotations: readOnly,
    },
    async (input) => inspect((project, access) => inspectScene(project.projectPath, input, access)),
  );
  server.registerTool(
    "scene_delete",
    {
      title: "Delete a scene",
      description:
        "Delete an unreferenced scene, or use dryRun to preview. Guard with scene_inspect.revision (the whole-project revision).",
      inputSchema: worldSchemas.sceneDelete,
      annotations: updateExisting,
    },
    async (input) => transact((project, access) => deleteScene(project.projectPath, input, access)),
  );
  server.registerTool(
    "scene_apply",
    {
      title: "Apply a bounded scene transaction",
      description:
        "Apply 1–100 ordered scene, actor, trigger, event, collision, or variable edits. Guard with scene_inspect.revision; dryRun previews without writing. Distributed projects have best-effort rollback, not cross-file atomicity.",
      inputSchema: worldSchemas.sceneApply,
      annotations: updateExisting,
    },
    async (input) => transact((project, access) => applySceneBatch(project.projectPath, input, access)),
  );
  server.registerTool(
    "actor_inspect",
    {
      title: "Inspect actor",
      description: "Read one scene actor and its current resource revision without modifying the project.",
      inputSchema: worldSchemas.actorInspect,
      annotations: readOnly,
    },
    async (input) => inspect((project, access) => inspectActor(project.projectPath, input, access)),
  );
  server.registerTool(
    "actor_update",
    {
      title: "Update actor",
      description: "Update one existing actor's position, sprite, facing direction, or editable metadata.",
      inputSchema: worldSchemas.actorUpdate,
      annotations: updateExisting,
    },
    async (input) => mutate((project, access) => updateActor(project.projectPath, input, access)),
  );
  server.registerTool(
    "actor_delete",
    {
      title: "Delete actor",
      description: "Delete one unreferenced actor without changing unrelated scene or script resources.",
      inputSchema: worldSchemas.actorDelete,
      annotations: updateExisting,
    },
    async (input) => mutate((project, access) => deleteActor(project.projectPath, input, access)),
  );
  server.registerTool(
    "trigger_inspect",
    {
      title: "Inspect trigger",
      description: "Read one scene trigger, its bounds, scripts, and stable resource revision.",
      inputSchema: worldSchemas.triggerInspect,
      annotations: readOnly,
    },
    async (input) => inspect((project, access) => inspectTrigger(project.projectPath, input, access)),
  );
  server.registerTool(
    "trigger_create",
    {
      title: "Create trigger",
      description:
        "Create a bounded native scene trigger without replacing existing resources. Guard with scene_inspect.sceneRevision.",
      inputSchema: worldSchemas.triggerCreate,
      annotations: createOnly,
    },
    async (input) => mutate((project, access) => createTrigger(project.projectPath, input, access)),
  );
  server.registerTool(
    "trigger_update",
    {
      title: "Update trigger",
      description: "Update an existing trigger's name, position, dimensions, or editable properties.",
      inputSchema: worldSchemas.triggerUpdate,
      annotations: updateExisting,
    },
    async (input) => mutate((project, access) => updateTrigger(project.projectPath, input, access)),
  );
  server.registerTool(
    "trigger_delete",
    {
      title: "Delete trigger",
      description: "Delete one unreferenced trigger while preserving unrelated gameplay resources.",
      inputSchema: worldSchemas.triggerDelete,
      annotations: updateExisting,
    },
    async (input) => mutate((project, access) => deleteTrigger(project.projectPath, input, access)),
  );
}
