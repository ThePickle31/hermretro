// An owner's scripts walked event by event: the variables each reads and writes, the actors, scenes and sprites it
// names, the reusable scripts it calls (expanded with their arguments bound), and a reviewed plugin event's effects.
import { extractReviewedEvent } from "./custom-event-dependencies.js";
import { NATIVE_EVENT_COMMANDS } from "./native-event-commands.js";
import { FORMAL_VARIABLE, identity, LOCAL_VARIABLE, nonempty, numberValue, owner, SCRIPT_KEY } from "./script-graph.js";
import { isObject } from "../shared/values.js";
function resolveVariable(graph, raw, context, access) {
  const value =
    typeof raw === "string" ? raw : isObject(raw) && raw.type === "variable" ? nonempty(raw.value) : undefined;
  if (!value) {
    if (raw !== undefined)
      graph.limit("UNRESOLVED_VARIABLE", "A variable expression cannot be resolved statically", context.owner);
    return undefined;
  }
  if (FORMAL_VARIABLE.test(value)) {
    const binding = context.variableBindings.get(value);
    if (!binding?.id) {
      graph.limit(
        "UNRESOLVED_FORMAL_VARIABLE",
        `Reusable-script variable ${value} cannot be resolved statically`,
        context.owner,
      );
      return undefined;
    }
    // A by-value formal reads its caller argument once; writes stay private.
    if (!binding.byReference && (access === "write" || access === "read-write")) return undefined;
    return { id: binding.id, access: binding.byReference ? access : "read" };
  }
  if (LOCAL_VARIABLE.test(value)) return { id: `${context.owner.resourceId}:${value}`, access };
  return { id: value, access };
}
function variable(graph, raw, access, context, event, seen) {
  const resolved = resolveVariable(graph, raw, context, access);
  if (!resolved) return false;
  const key = `${resolved.id}:${resolved.access}`;
  if (seen.has(key)) return true;
  seen.add(key);
  const variableTarget = resolved.id.includes(":L")
    ? { type: "variable", id: resolved.id, sceneId: context.owner.sceneId }
    : graph.target("variable", resolved.id);
  graph.edge(context.owner, variableTarget, "variable", context.provenance, event, resolved.access);
  return true;
}
function actorReference(graph, raw, context, event) {
  let value = nonempty(raw);
  if (!value || value === "player") return;
  if (value === "$self$") value = context.owner.resourceId;
  else if (context.actorBindings.has(value)) value = context.actorBindings.get(value);
  if (!value) {
    graph.limit("UNRESOLVED_ACTOR", "A reusable-script actor argument cannot be resolved statically", context.owner);
    return;
  }
  graph.edge(context.owner, graph.target("actor", value, context.owner.sceneId), "actor", context.provenance, event);
}
function expandCall(graph, args, context, event) {
  const scriptId = nonempty(args.customEventId);
  if (!scriptId) {
    graph.limit(
      "UNRESOLVED_SHARED_SCRIPT",
      "Reusable script call has no statically known customEventId",
      context.owner,
    );
    return;
  }
  graph.edge(context.owner, graph.target("script", scriptId), "calls-script", context.provenance, event);
  const script = graph.scriptResources.get(scriptId);
  if (!script) {
    graph.limit("MISSING_SHARED_SCRIPT", `Reusable script ${scriptId} was not found`, context.owner);
    return;
  }
  if (context.callStack.includes(scriptId)) {
    graph.limit("RECURSIVE_SHARED_SCRIPT", `Reusable script ${scriptId} recursively invokes itself`, context.owner);
    return;
  }
  if (context.callStack.length >= graph.maxCallDepth) {
    graph.limit(
      "SHARED_SCRIPT_DEPTH_LIMIT",
      "Reusable script calls exceeded their bounded expansion depth",
      context.owner,
    );
    return;
  }
  const variableBindings = new Map();
  const formals = isObject(script.resource.variables) ? script.resource.variables : {};
  for (const [key, definition] of Object.entries(formals)) {
    if (!isObject(definition)) continue;
    const formal = nonempty(definition.id) ?? key;
    const argument = args[`$variable[${formal}]$`] ?? args.$variable;
    const resolved = resolveVariable(graph, argument, context, "read");
    if (!resolved) {
      graph.limit(
        "UNRESOLVED_FORMAL_BINDING",
        `Reusable script ${scriptId} argument ${formal} cannot be resolved`,
        context.owner,
      );
      variableBindings.set(formal, { byReference: definition.passByReference !== false });
      continue;
    }
    variableBindings.set(formal, { id: resolved.id, byReference: definition.passByReference !== false });
    if (definition.passByReference === false) {
      graph.edge(
        context.owner,
        graph.target("variable", resolved.id),
        "variable",
        "expanded-shared-script",
        event,
        "read",
      );
    }
  }
  const actorBindings = new Map();
  const actors = isObject(script.resource.actors) ? script.resource.actors : {};
  for (const [key, definition] of Object.entries(actors)) {
    const formal = isObject(definition) ? (nonempty(definition.id) ?? key) : key;
    const argument = args[`$actor[${formal}]$`];
    const value = nonempty(argument) ?? (isObject(argument) ? nonempty(argument.value) : undefined);
    if (value) actorBindings.set(formal, value === "$self$" ? context.owner.resourceId : value);
    else
      graph.limit(
        "UNRESOLVED_FORMAL_ACTOR",
        `Reusable script ${scriptId} actor ${formal} cannot be resolved`,
        context.owner,
      );
  }
  const events = script.resource.script;
  if (!Array.isArray(events)) {
    graph.limit("INVALID_SHARED_SCRIPT", `Reusable script ${scriptId} has no valid script events`, context.owner);
    return;
  }
  walkEvents(graph, events, {
    ...context,
    owner: { ...context.owner, definitionPath: script.resourcePath },
    provenance: "expanded-shared-script",
    variableBindings,
    actorBindings,
    callStack: [...context.callStack, scriptId],
    depth: 0,
    overrides: undefined,
  });
}
/** A reviewed plugin event: its contract's effects, each resolved to one resource of the project, and the branches it
 * runs; an event its contract cannot establish is left unverified, never read as the native command. */
function walkReviewedEvent(graph, reviewed, candidate, args, context, event, seen, index) {
  const { id: eventId, command } = event;
  const contract = reviewed.contract;
  const result =
    contract &&
    extractReviewedEvent(contract, args, candidate.children, {
      owner: context.owner,
      inventory: graph.inventory,
      resourceFiles: graph.compilerResources,
      event,
    });
  if (contract && result?.status === "complete") {
    const previousLimitations = graph.limitations.length;
    let targetsResolved = true;
    for (const effect of result.effects) {
      if (effect.kind === "variable") {
        const formal = FORMAL_VARIABLE.test(effect.id) ? context.variableBindings.get(effect.id) : undefined;
        const boundId = FORMAL_VARIABLE.test(effect.id) ? formal?.id : effect.id;
        const local = LOCAL_VARIABLE.test(effect.id) || (boundId !== undefined && /:L\d+$/.test(boundId));
        if (
          boundId !== undefined &&
          !local &&
          (!graph.globalVariables.has(boundId) ||
            (graph.byId.get(boundId) ?? []).filter((resource) => resource.type === "variable").length !== 1)
        ) {
          targetsResolved = false;
          graph.limit(
            "UNRESOLVED_REVIEWED_VARIABLE",
            `Reviewed variable ${effect.id} is missing or ambiguous`,
            context.owner,
          );
        } else {
          // The caller's initial by-value read is already represented;
          // writes to its private copy are not unresolved global effects.
          if (formal?.id && !formal.byReference && effect.access !== "read") continue;
          const before = graph.references.length;
          if (!variable(graph, effect.id, effect.access, context, event, seen)) targetsResolved = false;
          const resolved = graph.references[before];
          if (resolved)
            graph.structuralReferences.push({
              owner: resolved.owner,
              target: resolved.target,
              relation: resolved.relation,
              resourcePath: contract.handler.path,
              propertyPath: ["reviewed-contract", contract.id, contract.version, eventId],
              confidence: "verified",
              reviewedContract: { id: contract.id, version: contract.version },
            });
        }
        continue;
      }
      if (effect.ownerId !== undefined) {
        const owners = (graph.byId.get(effect.ownerId) ?? []).filter((resource) =>
          ["scene", "actor", "trigger", "script"].includes(resource.type),
        );
        if (owners.length !== 1 || owners[0].type !== "actor" || owners[0].sceneId !== effect.sceneId) {
          targetsResolved = false;
          graph.limit(
            "UNRESOLVED_REVIEWED_RESOURCE",
            "A native structural local has no unique actor owner",
            context.owner,
          );
          continue;
        }
        const destination = { type: "variable", id: `${effect.ownerId}:${effect.id}`, sceneId: effect.sceneId };
        graph.edge(context.owner, destination, effect.relation, context.provenance, event);
        graph.structuralReferences.push({
          owner: context.owner,
          target: destination,
          relation: effect.relation,
          resourcePath: contract.handler.path,
          propertyPath: ["reviewed-contract", contract.id, contract.version, eventId],
          confidence: "verified",
          reviewedContract: { id: contract.id, version: contract.version },
        });
        continue;
      }
      let id = effect.id;
      if (effect.type === "actor") {
        if (id === "$self$") id = context.owner.resourceId;
        else id = context.actorBindings.get(id) ?? id;
      }
      const candidates = (graph.byId.get(id) ?? []).filter(
        (resource) =>
          resource.type === effect.type &&
          (effect.sceneId === undefined || resource.sceneId === effect.sceneId) &&
          (effect.type !== "actor" || effect.sceneId !== undefined || resource.sceneId === context.owner.sceneId),
      );
      if (candidates.length !== 1) {
        targetsResolved = false;
        graph.limit(
          "UNRESOLVED_REVIEWED_RESOURCE",
          `Reviewed ${effect.type} ${id} is missing or ambiguous`,
          context.owner,
        );
        continue;
      }
      const destination = identity(candidates[0]);
      graph.edge(context.owner, destination, effect.relation, context.provenance, event);
      // Hidden native/helper references must also protect native-output
      // ownership; complete semantic coverage is not permission to erase them.
      graph.structuralReferences.push({
        owner: context.owner,
        target: destination,
        relation: effect.relation,
        resourcePath: contract.handler.path,
        propertyPath: ["reviewed-contract", contract.id, contract.version, eventId],
        confidence: "verified",
        reviewedContract: { id: contract.id, version: contract.version },
      });
    }
    if (targetsResolved && graph.limitations.length === previousLimitations)
      graph.reviewedEvents.set(contract.id, {
        id: contract.id,
        version: contract.version,
        command,
        resolutionProfile: contract.resolutionProfile,
        handler: contract.handler,
        dependencies: contract.dependencies,
        ...(contract.compilerProfile
          ? {
              compilerProfile: contract.compilerProfile.id,
              compilerFingerprint: graph.options.reviewedCompiler?.fingerprint,
            }
          : {}),
        ...(contract.compilerDependencies ? { compilerDependencies: contract.compilerDependencies } : {}),
      });
    const input = { ...args, ...candidate.children };
    for (const branch of result.childBranches) {
      walkEvents(graph, input[branch] ?? [], {
        ...context,
        branchPath: [...context.branchPath, { eventId, branch, index }],
        depth: context.depth + 1,
      });
    }
    return;
  }
  graph.limit(
    "UNVERIFIED_CUSTOM_EVENT_CONTRACT",
    `${command}: ${reviewed.reason ?? (result?.status === "incomplete" ? result.reason : "No reviewed effects")}`,
    context.owner,
  );
  // Do not reinterpret an uncertain plugin override using the native
  // command's semantics. The separate structural scan still preserves
  // every authored reference, including opaque child branches.
}
/** A native command's reads and writes, its scene transition, reusable-script call or dialogue; an unknown command's
 * variable fields are read heuristically. */
function walkNativeEvent(graph, command, args, context, event, seen) {
  switch (command) {
    case "EVENT_IF":
      variable(graph, args.variable, "read", context, event, seen);
      if (isObject(args.condition) && args.condition.type === "variable")
        variable(graph, args.condition.value, "read", context, event, seen);
      break;
    case "EVENT_SET_VALUE":
    case "EVENT_VARIABLE_SET":
      variable(graph, args.variable, "write", context, event, seen);
      if (isObject(args.value) && args.value.type === "variable")
        variable(graph, args.value.value, "read", context, event, seen);
      break;
    case "EVENT_INC_VALUE":
    case "EVENT_DEC_VALUE":
      variable(graph, args.variable, "read-write", context, event, seen);
      break;
    case "EVENT_ENGINE_FIELD_STORE":
      // The stock handler calls engineFieldStoreInVariable(key, value):
      // value is the destination variable, not a script-value expression.
      if (!nonempty(args.engineFieldKey) || !nonempty(args.value)) {
        graph.limit(
          "UNRESOLVED_ENGINE_FIELD_STORE",
          "Engine-field capture requires an explicit field and destination variable",
          context.owner,
        );
      } else {
        const matches = graph.engineFields?.filter((field) => field.key === args.engineFieldKey);
        const field = matches?.length === 1 ? matches[0] : undefined;
        const disabled = graph.inventory.settings.disabledSceneTypeIds ?? [];
        // compileData retains LOGO and used scene types, then filters fields
        // by unused/disabled types before keyBy. A used type is sufficient
        // even without consulting the stock schema; other types stay opaque.
        const enabled =
          field &&
          Array.isArray(disabled) &&
          disabled.every((type) => typeof type === "string") &&
          (field.sceneType === undefined ||
            field.sceneType === null ||
            field.sceneType === "" ||
            (typeof field.sceneType === "string" &&
              !disabled.includes(field.sceneType) &&
              (field.sceneType === "LOGO" || graph.inventory.scenes.some((scene) => scene.type === field.sceneType))));
        if (!enabled) {
          graph.limit(
            "UNRESOLVED_ENGINE_FIELD_STORE",
            "An enabled project engine-field definition could not be established",
            context.owner,
          );
        } else variable(graph, args.value, "write", context, event, seen);
      }
      break;
    case "EVENT_SWITCH_SCENE": {
      const sceneId = nonempty(args.sceneId);
      if (sceneId) {
        const x = numberValue(args.x);
        const y = numberValue(args.y);
        graph.edge(context.owner, graph.target("scene", sceneId), "transition", context.provenance, event, undefined, {
          ...(x === undefined ? {} : { x }),
          ...(y === undefined ? {} : { y }),
        });
      } else
        graph.limit(
          "UNRESOLVED_SCENE_TRANSITION",
          "Scene transition destination cannot be resolved statically",
          context.owner,
        );
      break;
    }
    case "EVENT_ACTOR_GET_POSITION":
      actorReference(graph, args.actorId, context, event);
      variable(graph, args.vectorX ?? args.variableX, "write", context, event, seen);
      variable(graph, args.vectorY ?? args.variableY, "write", context, event, seen);
      break;
    case "EVENT_RESET_VARIABLES":
      for (const id of graph.globalVariables) variable(graph, id, "write", context, event, seen);
      break;
    case "EVENT_CALL_CUSTOM_EVENT":
      expandCall(graph, args, context, event);
      break;
    case "EVENT_TEXT": {
      const values = Array.isArray(args.text)
        ? args.text.filter((value) => typeof value === "string")
        : typeof args.text === "string"
          ? [args.text]
          : [];
      if (values.length > 0)
        graph.edge(
          context.owner,
          graph.target(context.owner.resourceType, context.owner.resourceId, context.owner.sceneId),
          "dialogue",
          context.provenance,
          event,
          undefined,
          { text: values.join("\n") },
        );
      break;
    }
    default:
      if (!NATIVE_EVENT_COMMANDS.has(command)) {
        graph.limit(
          "UNKNOWN_CUSTOM_COMMAND",
          `Custom command ${command} has unverified runtime semantics`,
          context.owner,
        );
        for (const [key, value] of Object.entries(args)) {
          if (/^(?:variable|variableId|vectorX|vectorY)$/.test(key))
            variable(graph, value, "unknown", { ...context, provenance: "heuristic" }, event, seen);
        }
      }
      break;
  }
}
export function walkEvents(graph, events, context) {
  if (context.depth > graph.maxDepth) {
    graph.limit("EVENT_DEPTH_LIMIT", "Script event nesting exceeded its bounded traversal depth", context.owner);
    return;
  }
  for (let index = 0; index < events.length; index++) {
    if (++context.counter.value > graph.maxEvents) {
      graph.limit("EVENT_COUNT_LIMIT", "Script owner exceeded its bounded event expansion count", context.owner);
      return;
    }
    const candidate = events[index];
    if (!isObject(candidate)) {
      graph.limit("INVALID_EVENT", "Script contains an event that is not an object", context.owner);
      continue;
    }
    const eventId = nonempty(candidate.id);
    const command = nonempty(candidate.command);
    if (!eventId || !command) {
      graph.limit("INVALID_EVENT", "Script event has no stable id or command", context.owner);
      continue;
    }
    let args = isObject(candidate.args) ? candidate.args : {};
    const override = context.overrides?.[eventId];
    if (isObject(override) && isObject(override.args)) args = { ...args, ...override.args };
    if (args.__comment) continue;
    const event = { id: eventId, command, scriptKey: context.scriptKey, branchPath: context.branchPath };
    const seen = new Set();
    const reviewed = graph.resolution.byCommand.get(command);
    if (reviewed) {
      walkReviewedEvent(graph, reviewed, candidate, args, context, event, seen, index);
      continue;
    }
    if (graph.resolution.unreviewedExports.length && NATIVE_EVENT_COMMANDS.has(command)) {
      graph.limit(
        "UNVERIFIED_CUSTOM_EVENT_CONTRACT",
        `${command}: Unreviewed project event exports may replace this handler`,
        context.owner,
      );
      continue;
    }
    walkNativeEvent(graph, command, args, context, event, seen);
    if (command !== "EVENT_ACTOR_GET_POSITION") {
      for (const key of ["actorId", "otherActorId", "targetActorId"])
        if (key in args) actorReference(graph, args[key], context, event);
    }
    for (const key of ["spriteSheetId", "spriteId", "playerSpriteSheetId"]) {
      const sprite = nonempty(args[key]);
      if (sprite) graph.edge(context.owner, graph.target("asset", sprite), "sprite", context.provenance, event);
    }
    // Call events can carry GB Studio's editor-only inline preview; the indexed
    // reusable script is authoritative and must not be counted a second time.
    if (command === "EVENT_CALL_CUSTOM_EVENT") continue;
    if (candidate.children !== undefined && !isObject(candidate.children)) {
      graph.limit("INVALID_EVENT_CHILDREN", `Event ${eventId} has malformed child branches`, context.owner);
      continue;
    }
    if (isObject(candidate.children)) {
      for (const [branch, children] of Object.entries(candidate.children)) {
        if (!Array.isArray(children)) {
          graph.limit("INVALID_EVENT_BRANCH", `Event ${eventId} has malformed ${branch} branch`, context.owner);
          continue;
        }
        walkEvents(graph, children, {
          ...context,
          branchPath: [...context.branchPath, { eventId, branch, index }],
          depth: context.depth + 1,
        });
      }
    }
  }
}
export function walkOwner(graph, resource) {
  graph.options.onOwnerWalk?.(owner(resource));
  const prefabId = nonempty(resource.resource.prefabId);
  const expectedType =
    resource.type === "actor" ? "actorPrefab" : resource.type === "trigger" ? "triggerPrefab" : undefined;
  const prefab = prefabId && expectedType ? graph.prefabs.get(prefabId) : undefined;
  if (prefabId && expectedType) {
    graph.edge(owner(resource), graph.target(expectedType, prefabId), "prefab");
    if (!prefab || prefab.type !== expectedType)
      graph.limit(
        "MISSING_PREFAB",
        `Prefab ${prefabId} was not found for ${resource.type} ${resource.id}`,
        owner(resource),
      );
  }
  const effective = prefab && prefab.type === expectedType ? prefab : resource;
  const effectiveOwner = owner(resource, effective !== resource ? effective.resourcePath : undefined);
  const provenance = effective !== resource ? "effective-prefab" : "authored";
  const counter = { value: 0 };
  if (resource.type === "actor") {
    const spriteId = nonempty(effective.resource.spriteSheetId) ?? nonempty(resource.resource.spriteSheetId);
    if (spriteId) graph.edge(effectiveOwner, graph.target("asset", spriteId), "sprite", provenance);
    const paletteId = nonempty(effective.resource.paletteId) ?? nonempty(resource.resource.paletteId);
    if (paletteId) graph.edge(effectiveOwner, graph.target("palette", paletteId), "palette", provenance);
  }
  for (const [scriptKey, events] of Object.entries(effective.resource)) {
    if (!SCRIPT_KEY.test(scriptKey) || !Array.isArray(events)) continue;
    walkEvents(graph, events, {
      owner: effectiveOwner,
      scriptKey,
      branchPath: [],
      provenance,
      variableBindings: new Map(),
      actorBindings: new Map(),
      callStack: [],
      depth: 0,
      counter,
      ...(effective !== resource && isObject(resource.resource.prefabScriptOverrides)
        ? { overrides: resource.resource.prefabScriptOverrides }
        : {}),
    });
  }
}
