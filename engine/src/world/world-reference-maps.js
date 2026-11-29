// The world index's references by what they point at and by what they come from, and its structural references by
// what they keep: built from a world script graph, or, when only actors and triggers changed, updated for theirs.
export function graphKey(identity) {
  return `${identity.type}\u0000${identity.id}`;
}
export class WorldReferenceMaps {
  incoming = new Map();
  outgoing = new Map();
  structural = new Map();
  /** The references of the owners at `changedPaths` replaced by the graph's. */
  replaceOwners(graph, changedPaths) {
    const changed = new Set(changedPaths);
    const removeReferences = (map) => {
      for (const [key, references] of map) {
        const remaining = references.filter((item) => !changed.has(item.owner.resourcePath));
        if (remaining.length !== references.length) {
          if (remaining.length > 0) map.set(key, remaining);
          else map.delete(key);
        }
      }
    };
    removeReferences(this.incoming);
    removeReferences(this.outgoing);
    removeReferences(this.structural);
    for (const ref of graph.references) {
      if (!changed.has(ref.owner.resourcePath)) continue;
      const incoming = this.incoming.get(graphKey(ref.target)) ?? [];
      incoming.push(ref);
      this.incoming.set(graphKey(ref.target), incoming);
      const owner = { type: ref.owner.resourceType, id: ref.owner.resourceId };
      const outgoing = this.outgoing.get(graphKey(owner)) ?? [];
      outgoing.push(ref);
      this.outgoing.set(graphKey(owner), outgoing);
    }
    for (const ref of graph.structuralReferences) {
      if (!changed.has(ref.owner.resourcePath)) continue;
      const existing = this.structural.get(graphKey(ref.target)) ?? [];
      existing.push(ref);
      this.structural.set(graphKey(ref.target), existing);
    }
  }
  /** Every reference the graph holds, in place of those before. */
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
