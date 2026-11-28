// An actor's or a trigger's dialogue written into its script (dialogue_update): the text event it names, or a new
// one.
import { isObject, asString } from "../shared/values.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { assignNativeScriptEventIds } from "../events/native-script-events.js";
import { authoringContext, findScene } from "./scene-edits.js";
import path from "node:path";
import { readProjectJsonWithRevision, resourceRevision, writeProjectBytesAtomic } from "../project/project-files.js";
import { createHash } from "node:crypto";
import { withProjectResourceWriteLock } from "../project/project-locks.js";
function findTextEvent(events, eventId) {
  for (const value of events) {
    if (!isObject(value)) continue;
    if (eventId && value.id === eventId) {
      if (value.command !== "EVENT_TEXT") {
        throw new GameStudioProjectError(
          "INVALID_DIALOGUE_EVENT",
          `Event ${eventId} uses ${asString(value.command, "an unknown command")} and is not a supported dialogue event`,
        );
      }
      return value;
    }
    if (!eventId && value.command === "EVENT_TEXT") return value;
    if (isObject(value.children)) {
      for (const child of Object.values(value.children)) {
        if (Array.isArray(child)) {
          const nested = findTextEvent(child, eventId);
          if (nested) return nested;
        }
      }
    }
  }
  return undefined;
}
function applyDialogue(target, input) {
  const scriptKey = input.scriptKey ?? "script";
  if (!/^(?:script|[A-Za-z][A-Za-z0-9]*Script)$/.test(scriptKey)) {
    throw new GameStudioProjectError("INVALID_INPUT", `Unsupported script property ${scriptKey}`);
  }
  if (target[scriptKey] !== undefined && !Array.isArray(target[scriptKey])) {
    throw new GameStudioProjectError(
      "INVALID_RESOURCE",
      `Resource ${asString(target.id)} has a non-array ${scriptKey}`,
    );
  }
  const script = Array.isArray(target[scriptKey]) ? target[scriptKey] : [];
  target[scriptKey] = script;
  let event = findTextEvent(script, input.eventId);
  if (!event && input.eventId) {
    throw new GameStudioProjectError(
      "EVENT_NOT_FOUND",
      `No dialogue event with id ${input.eventId} exists on this resource`,
    );
  }
  const created = !event;
  if (!event) {
    event = { command: "EVENT_TEXT", args: { text: input.text, avatarId: "" }, __type: "event" };
    script.push(event);
    assignNativeScriptEventIds(target);
  } else {
    event.args = { ...(isObject(event.args) ? event.args : {}), text: input.text };
  }
  return { event, created };
}
export async function updateDialogue(projectPath, input, indexedAccess) {
  if (input.actorId && input.triggerId) {
    throw new GameStudioProjectError("INVALID_INPUT", "Specify either actorId or triggerId, not both");
  }
  if (!(
    typeof input.text === "string" ||
    (Array.isArray(input.text) && input.text.every((line) => typeof line === "string"))
  )) {
    throw new GameStudioProjectError("INVALID_INPUT", "Dialogue text must be a string or an array of strings");
  }
  const inventory = await authoringContext(projectPath, indexedAccess, { includeLegacyDescriptor: false });
  const scene = findScene(inventory, input.sceneId, indexedAccess);
  const actor = input.actorId
    ? (indexedAccess?.actor(scene.id, input.actorId) ??
      (!indexedAccess ? scene.actors.find((candidate) => candidate.id === input.actorId) : undefined))
    : undefined;
  const trigger = input.triggerId
    ? (indexedAccess?.trigger(scene.id, input.triggerId) ??
      (!indexedAccess ? scene.triggers.find((candidate) => candidate.id === input.triggerId) : undefined))
    : undefined;
  if (input.actorId && !actor)
    throw new GameStudioProjectError(
      "ACTOR_NOT_FOUND",
      `No actor with id ${input.actorId} exists in scene ${scene.id}`,
    );
  if (input.triggerId && !trigger)
    throw new GameStudioProjectError(
      "TRIGGER_NOT_FOUND",
      `No trigger with id ${input.triggerId} exists in scene ${scene.id}`,
    );
  const selected = actor ?? trigger ?? scene;
  const target = path.join(inventory.projectRoot, selected.resourcePath);
  return withProjectResourceWriteLock(inventory.projectRoot, target, async () => {
    const loaded = await readProjectJsonWithRevision(inventory.projectRoot, target);
    const stale = () => {
      throw new GameStudioProjectError(
        "STALE_RESOURCE",
        "The target resource changed before the requested dialogue edit",
        target,
      );
    };
    if (input.expectedRevision !== undefined && loaded.revision !== input.expectedRevision) stale();
    const owner = loaded.json;
    let result;
    if (inventory.format === "distributed") {
      result = applyDialogue(owner, input);
    } else {
      const existingScene = (Array.isArray(owner.scenes) ? owner.scenes : []).find(
        (candidate) => isObject(candidate) && candidate.id === scene.id,
      );
      if (!isObject(existingScene))
        throw new GameStudioProjectError("SCENE_NOT_FOUND", `Scene ${scene.id} disappeared during update`);
      let selectedResource = existingScene;
      if (actor || trigger) {
        const collection = existingScene[actor ? "actors" : "triggers"];
        const matching = (Array.isArray(collection) ? collection : []).find(
          (candidate) => isObject(candidate) && candidate.id === selected.id,
        );
        if (!isObject(matching))
          throw new GameStudioProjectError("RESOURCE_NOT_FOUND", `Resource ${selected.id} disappeared during update`);
        selectedResource = matching;
      }
      result = applyDialogue(selectedResource, input);
    }
    const output = Buffer.from(`${JSON.stringify(owner, null, 2)}\n`, "utf8");
    if ((await resourceRevision(inventory.projectRoot, target)) !== loaded.revision) stale();
    await writeProjectBytesAtomic(inventory.projectRoot, target, output);
    const revision = createHash("sha256").update(output).digest("hex");
    await indexedAccess?.noteCommittedPaths([target]);
    return {
      projectPath: inventory.projectPath,
      projectRoot: inventory.projectRoot,
      sceneId: scene.id,
      ...(actor ? { actorId: actor.id } : {}),
      ...(trigger ? { triggerId: trigger.id } : {}),
      resourcePath: selected.resourcePath,
      ...result,
      revision,
    };
  });
}
