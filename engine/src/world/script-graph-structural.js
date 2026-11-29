// The structural scan of one resource: every string in it that names another resource of the project, as a
// reference that keeps the two together whatever the events mean.
import { FORMAL_VARIABLE, identity, LOCAL_VARIABLE, owner } from "./script-graph.js";
import { isObject } from "../shared/values.js";
export function scanStructural(graph, resource) {
  if (resource.type === "asset" || resource.type === "palette" || resource.type === "variable") return;
  const source = owner(resource);
  let count = 0;
  function walk(value, propertyPath, parentKey, variableUnion = false) {
    if (++count > graph.maxEvents * 40) {
      graph.limit("STRUCTURAL_SCAN_LIMIT", "Authored reference scan exceeded its bounded traversal limit", source);
      return;
    }
    if (propertyPath.length > graph.maxDepth * 2) {
      graph.limit("STRUCTURAL_DEPTH_LIMIT", "Authored reference nesting exceeded its bounded traversal depth", source);
      return;
    }
    if (Array.isArray(value)) {
      for (let index = 0; index < value.length; index++)
        walk(value[index], [...propertyPath, index], parentKey, variableUnion);
      return;
    }
    if (isObject(value)) {
      const union = value.type === "variable";
      for (const [key, child] of Object.entries(value)) {
        if (
          propertyPath.length === 0 &&
          (key === "id" || key === "_resourceType" || key === "resourcePath" || key === "actors" || key === "triggers")
        )
          continue;
        if (resource.type === "script" && propertyPath.length === 0 && (key === "variables" || key === "actors"))
          continue;
        walk(child, [...propertyPath, key], key, union && key === "value");
      }
      return;
    }
    if (typeof value !== "string" || !value) return;
    if (parentKey === "id" && !variableUnion) return;
    const variableField =
      variableUnion ||
      /^(?:variable|variableId|vectorX|vectorY)$/i.test(parentKey ?? "") ||
      /^\$variable\[V\d+\]\$$/.test(parentKey ?? "");
    for (const candidate of graph.byId.get(value) ?? []) {
      if (candidate.type === "settings") continue;
      if (
        candidate.type === "variable" &&
        (!variableField || LOCAL_VARIABLE.test(value) || FORMAL_VARIABLE.test(value))
      )
        continue;
      if (candidate.type !== "variable" && /^\d+$/.test(value)) continue;
      if (
        (candidate.type === "actor" || candidate.type === "trigger") &&
        source.sceneId &&
        candidate.sceneId &&
        source.sceneId !== candidate.sceneId
      )
        continue;
      graph.structuralReferences.push({
        owner: source,
        target: identity(candidate),
        relation: variableField ? "variable" : "authored-reference",
        resourcePath: resource.resourcePath,
        propertyPath,
        confidence: variableField || /(?:Id|Ids|Palette|Sprites)$/i.test(parentKey ?? "") ? "verified" : "conservative",
      });
    }
  }
  walk(resource.resource, []);
}
