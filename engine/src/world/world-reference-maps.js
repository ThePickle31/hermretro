import { referenceOfPaths } from "./script-graph.js";
export function graphKey(identity) {
  return `${identity.type}\u0000${identity.id}`;
}
export class WorldReferenceMaps {
  incoming = new Map();
  outgoing = new Map();
  structural = new Map();
  // Structural references belong to their owner alone.
  replaceOwners(graph, changedPaths) {
    const changed = new Set(changedPaths);
    const removeReferences = (map, ofChanged) => {
      for (const [key, references] of map) {
        const remaining = references.filter((item) => !ofChanged(item));
        if (remaining.length !== references.length) {
          if (remaining.length > 0) map.set(key, remaining);
          else map.delete(key);
        }
      }
    };
    const ofChanged = (item) => referenceOfPaths(item, changed);
    const ownedByChanged = (item) => changed.has(item.owner.resourcePath);
    removeReferences(this.incoming, ofChanged);
    removeReferences(this.outgoing, ofChanged);
    removeReferences(this.structural, ownedByChanged);
    for (const ref of graph.references) {
      if (!ofChanged(ref)) continue;
      const incoming = this.incoming.get(graphKey(ref.target)) ?? [];
      incoming.push(ref);
      this.incoming.set(graphKey(ref.target), incoming);
      const owner = { type: ref.owner.resourceType, id: ref.owner.resourceId };
      const outgoing = this.outgoing.get(graphKey(owner)) ?? [];
      outgoing.push(ref);
      this.outgoing.set(graphKey(owner), outgoing);
    }
    for (const ref of graph.structuralReferences) {
      if (!ownedByChanged(ref)) continue;
      const existing = this.structural.get(graphKey(ref.target)) ?? [];
      existing.push(ref);
      this.structural.set(graphKey(ref.target), existing);
    }
  }
  rebuild(graph) {
    for (const map of [this.incoming, this.outgoing, this.structural]) map.clear();
    for (const ref of graph.references) {
      const incoming = this.incoming.get(graphKey(ref.target)) ?? [];
      incoming.push(ref);
      this.incoming.set(graphKey(ref.target), incoming);
      const owner = { type: ref.owner.resourceType, id: ref.owner.resourceId };
      const outgoing = this.outgoing.get(graphKey(owner)) ?? [];
      outgoing.push(ref);
      this.outgoing.set(graphKey(owner), outgoing);
    }
    for (const ref of graph.structuralReferences) {
      const existing = this.structural.get(graphKey(ref.target)) ?? [];
      existing.push(ref);
      this.structural.set(graphKey(ref.target), existing);
    }
  }
}
