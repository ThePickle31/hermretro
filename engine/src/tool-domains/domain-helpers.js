import path from "node:path";

export function makeDomainHelpers(context) {
  function inspect(operation) {
    return context.safely(() => context.runRead(operation));
  }
  function mutate(operation, committedPaths) {
    return context.safely(() =>
      context.runMutation(async (project, access) => {
        const result = await operation(project, access);
        const paths = committedPaths?.(result, project) ?? [];
        if (paths.length > 0) await access.noteCommittedPaths(paths);
        return result;
      }),
    );
  }
  function transact(operation) {
    return context.safely(() => context.runTransaction(operation));
  }
  function authoredOutput(result, project) {
    const outputPath = "outputPath" in result ? result.outputPath : result.path;
    const relative = path.relative(project.projectRoot, path.resolve(project.projectRoot, outputPath));
    const normalized = relative.split(path.sep).join("/");
    return normalized.startsWith("project/") || normalized.startsWith("assets/") ? [relative] : [];
  }
  return { inspect, mutate, transact, authoredOutput };
}
