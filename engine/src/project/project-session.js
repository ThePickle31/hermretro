import { lstat, mkdir, realpath, stat } from "node:fs/promises";
import path from "node:path";
import { discoverProject } from "./project.js";
import { ProjectWorldIndex } from "../world/project-world-index.js";
import { assertSafePlatformPath } from "../platform.js";
import { ENGINE_ROOT } from "../engine-root.js";
import { GameStudioProjectError } from "./project-error.js";
import { descriptorsIn, isDescriptor } from "./project-descriptor.js";
import {
  isWithin,
  assertWithin,
  nonEmptyPath,
  canonicalDirectory,
  isMissing,
  rememberCreatedDirectory,
  writeCreatedFile,
  cleanupCreatedEntries,
  assertCompleteCreation,
  copyTrustedTemplate,
  blankProjectOverrides,
} from "./project-creation.js";
export const BLANK_PROJECT_GAME_TYPES = ["TOPDOWN", "PLATFORM", "ADVENTURE", "SHMUP", "POINTNCLICK"];
export const BLANK_PROJECT_COLOR_MODES = ["mono", "mixed", "color"];
export const PROJECT_TEMPLATES = ["starter", "c"];
export class ProjectSession {
  runtimeRoot;
  selectedProject;
  selectionGeneration = 0;
  #configuredProject;
  #bundleRoots;
  #toolchainRoot;
  #isEmulatorActive;
  #isProjectBusy;
  #workspaceRoot;
  #activeOperations = 0;
  #transitioning = false;
  #worldIndex;
  constructor(options = {}) {
    const runtimeRoot = options.runtimeRoot ?? process.env.GB_STUDIO_RUNTIME_ROOT ?? ENGINE_ROOT;
    this.runtimeRoot = canonicalDirectory(runtimeRoot, "The runtime root");
    const pluginRoot = options.pluginRoot ?? process.env.GB_STUDIO_PLUGIN_ROOT;
    this.#bundleRoots = [
      ...new Set([
        this.runtimeRoot,
        ...(pluginRoot ? [canonicalDirectory(pluginRoot, "The installed plugin root")] : []),
      ]),
    ];
    const explicitWorkspace = options.workspaceRoot ?? process.env.GB_STUDIO_WORKSPACE_ROOT;
    const explicitProject = options.projectRoot ?? process.env.GB_STUDIO_PROJECT_ROOT;
    this.#configuredProject = explicitProject?.trim() || undefined;
    this.#toolchainRoot = options.toolchainRoot;
    this.#isEmulatorActive = options.isEmulatorActive ?? (() => false);
    this.#isProjectBusy = options.isProjectBusy ?? (() => false);
    if (explicitWorkspace?.trim()) {
      this.#workspaceRoot = canonicalDirectory(explicitWorkspace, "The authorized workspace root");
    } else if (this.#configuredProject !== undefined) {
      const projectDirectory = isDescriptor(this.#configuredProject)
        ? path.dirname(path.resolve(this.#configuredProject))
        : this.#configuredProject;
      this.#workspaceRoot = canonicalDirectory(projectDirectory, "The configured project root");
    }
  }
  get workspaceRoot() {
    return this.#workspaceRoot;
  }
  /** A build/recording root must not enclose the bundled examples. */
  authorizedOperationRoot(projectRoot = this.selectedProject?.projectRoot) {
    const root = this.#workspaceRoot ?? projectRoot;
    if (root === undefined) {
      throw new GameStudioProjectError(
        "PROJECT_SELECTION_REQUIRED",
        "No project or workspace is authorized. For a native game project, call project_select with its absolute .gbsproj path. For a standalone ROM or C source, configure GB_STUDIO_WORKSPACE_ROOT to its containing workspace before starting this server. session_status shows the current authorization.",
      );
    }
    const canonical = canonicalDirectory(root, "The operation root");
    if (!this.#enclosesBundledExamples(canonical)) return canonical;
    if (projectRoot !== undefined) {
      const project = canonicalDirectory(projectRoot, "The selected project root");
      if (isWithin(canonical, project) && !this.#enclosesBundledExamples(project)) return project;
    }
    throw this.#bundledExamplesError(canonical);
  }
  async initialize() {
    if (this.selectedProject !== undefined) return this.selectedProject;
    if (this.#configuredProject === undefined) return undefined;
    return this.select({ projectPath: this.#configuredProject, allowStarter: true });
  }
  requireSelectedProject() {
    if (this.selectedProject === undefined) {
      throw new GameStudioProjectError(
        "PROJECT_SELECTION_REQUIRED",
        "No native game project is selected. Call project_select with the intended project file (.gbsproj, or gbdk.json for a game written in C); use an absolute path if no workspace is configured. session_status shows the current selection.",
      );
    }
    return this.selectedProject;
  }
  async discover(projectPath) {
    if (projectPath === undefined) return this.requireSelectedProject();
    if (this.#workspaceRoot === undefined) {
      throw new GameStudioProjectError(
        "PROJECT_SELECTION_REQUIRED",
        "Authorize an exact project with project_select before discovering other projects.",
      );
    }
    return this.#discoverBounded(projectPath, this.#workspaceRoot);
  }
  async select(input) {
    this.#assertCanTransition();
    this.#transitioning = true;
    try {
      const candidate = nonEmptyPath(input.projectPath, "The project path");
      if (this.#workspaceRoot === undefined && !path.isAbsolute(candidate)) {
        throw new GameStudioProjectError(
          "PROJECT_SELECTION_REQUIRED",
          "The first selected project must be an absolute path when no workspace is configured.",
          candidate,
        );
      }
      const discovered =
        this.#workspaceRoot === undefined
          ? await this.#discoverExactProject(candidate)
          : await this.#discoverBounded(candidate, this.#workspaceRoot);
      await this.#assertStarterAllowed(discovered.projectRoot, input.allowStarter === true);
      if (this.#workspaceRoot === undefined) {
        this.#workspaceRoot = discovered.projectRoot;
      }
      const previousIndex = this.#worldIndex;
      this.selectedProject = discovered;
      this.selectionGeneration += 1;
      this.#worldIndex = undefined;
      previousIndex?.dispose();
      return discovered;
    } finally {
      this.#transitioning = false;
    }
  }
  create(input) {
    return this.#create(input);
  }
  createBlank(input) {
    return this.#create(
      { ...input, template: "starter" },
      {
        gameType: input.gameType ?? "TOPDOWN",
        colorMode: input.colorMode ?? "color",
      },
    );
  }
  async #create(input, blank) {
    this.#assertCanTransition();
    this.#transitioning = true;
    const createdEntries = [];
    try {
      if (
        blank &&
        (!BLANK_PROJECT_GAME_TYPES.includes(blank.gameType) || !BLANK_PROJECT_COLOR_MODES.includes(blank.colorMode))
      ) {
        throw new GameStudioProjectError(
          "INVALID_INPUT",
          "Choose a supported blank-project game type and native color mode.",
        );
      }
      if (!PROJECT_TEMPLATES.includes(input.template)) {
        throw new GameStudioProjectError("INVALID_INPUT", "Choose the starter or c template explicitly.");
      }
      if (typeof input.name !== "string" || input.name.trim().length === 0) {
        throw new GameStudioProjectError("INVALID_INPUT", "The project name must be a non-empty string.");
      }
      if (input.author !== undefined && (typeof input.author !== "string" || input.author.trim().length === 0)) {
        throw new GameStudioProjectError(
          "INVALID_INPUT",
          "The project author must be a non-empty string when provided.",
        );
      }
      const template = path.join(this.runtimeRoot, "examples", input.template);
      let templateDetails;
      try {
        templateDetails = await lstat(template);
      } catch (error) {
        if (isMissing(error)) {
          throw new GameStudioProjectError(
            "PROJECT_NOT_FOUND",
            `The trusted ${input.template} template does not exist: ${template}`,
            template,
          );
        }
        throw error;
      }
      if (
        templateDetails.isSymbolicLink() ||
        !templateDetails.isDirectory() ||
        (await realpath(template)) !== template
      ) {
        throw new GameStudioProjectError(
          "UNSAFE_SYMLINK",
          `The trusted ${input.template} template must be a real directory: ${template}`,
          template,
        );
      }
      const overrides = blank ? await blankProjectOverrides(template, blank) : undefined;
      const destination = await this.#resolveNewDestination(input.destinationPath);
      const templateProject = await this.#discoverBounded(template, template);
      const descriptor = {
        ...templateProject.descriptor,
        name: input.name.trim(),
        author: input.author !== undefined ? input.author.trim() : "",
      };
      try {
        // Claim the new directory exclusively: rename() could replace a concurrent empty one on some filesystems.
        await mkdir(destination);
      } catch (error) {
        if (typeof error === "object" && error !== null && "code" in error && error.code === "EEXIST") {
          throw new GameStudioProjectError(
            "PROJECT_ALREADY_EXISTS",
            `The project destination already exists: ${destination}`,
            destination,
          );
        }
        throw error;
      }
      await rememberCreatedDirectory(destination, createdEntries);
      await copyTrustedTemplate(template, destination, templateProject.projectPath, createdEntries, overrides);
      await writeCreatedFile(
        path.join(destination, path.basename(templateProject.projectPath)),
        `${JSON.stringify(descriptor, null, 2)}\n`,
        createdEntries,
      );
      await assertCompleteCreation(createdEntries);
      const created = await this.#discoverBounded(destination, this.#workspaceRoot ?? destination);
      // Creating a project grants that directory only, never its parent as a workspace.
      this.#workspaceRoot ??= created.projectRoot;
      if (input.select === true) {
        const previousIndex = this.#worldIndex;
        this.selectedProject = created;
        this.selectionGeneration += 1;
        this.#worldIndex = undefined;
        previousIndex?.dispose();
      }
      return created;
    } catch (error) {
      const cleanupErrors = await cleanupCreatedEntries(createdEntries);
      if (cleanupErrors.length > 0) {
        const failure = new GameStudioProjectError(
          error instanceof GameStudioProjectError ? error.code : "PROJECT_CREATE_FAILED",
          `${error instanceof Error ? error.message : "Project creation failed"} Cleanup was incomplete; changed or inaccessible entries were preserved.`,
        );
        failure.cause = new AggregateError([error, ...cleanupErrors]);
        throw failure;
      }
      throw error;
    } finally {
      this.#transitioning = false;
    }
  }
  beginActivity() {
    if (this.#transitioning) {
      throw new GameStudioProjectError("PROJECT_BUSY", "A project selection transition is already in progress.");
    }
    this.#activeOperations += 1;
    let released = false;
    return () => {
      if (!released) {
        released = true;
        this.#activeOperations -= 1;
      }
    };
  }
  async withActivity(action) {
    const release = this.beginActivity();
    try {
      return await action();
    } finally {
      release();
    }
  }
  /** Observe an existing index without selecting a project or starting its bootstrap. */
  indexStats() {
    return this.#worldIndex?.stats() ?? null;
  }
  /** Acquire the transition guard before capturing the selected project or index. */
  async withSelectedProjectAccess(action) {
    const release = this.beginActivity();
    try {
      const project = this.requireSelectedProject();
      if (project.format === "c") throw cGameError(project.projectPath);
      const generation = this.selectionGeneration;
      const index = (this.#worldIndex ??= new ProjectWorldIndex(project.projectPath, generation, {
        ...(this.#toolchainRoot === undefined ? {} : { toolchainRoot: this.#toolchainRoot }),
      }));
      await index.ensureFresh();
      if (
        this.selectionGeneration !== generation ||
        this.selectedProject?.projectPath !== project.projectPath ||
        this.#worldIndex !== index
      ) {
        throw new GameStudioProjectError(
          "PROJECT_BUSY",
          "The selected project changed while acquiring indexed project access.",
        );
      }
      return await action(project, index);
    } finally {
      release();
    }
  }
  /** The selected project alone, under the transition guard: no index is built. */
  async withSelectedProject(action) {
    const release = this.beginActivity();
    try {
      return await action(this.requireSelectedProject());
    } finally {
      release();
    }
  }
  /** Release the process-local watcher without writing into the authored project. */
  close() {
    const index = this.#worldIndex;
    this.#worldIndex = undefined;
    index?.dispose();
  }
  #assertCanTransition() {
    if (this.#transitioning || this.#activeOperations > 0 || this.#isProjectBusy()) {
      throw new GameStudioProjectError(
        "PROJECT_BUSY",
        "Finish the active project mutation or build before selecting another project.",
      );
    }
    if (this.#isEmulatorActive()) {
      throw new GameStudioProjectError(
        "EMULATOR_ACTIVE",
        "Close the active emulator before selecting another project.",
      );
    }
  }
  async #assertStarterAllowed(projectRoot, allowed) {
    if (this.#enclosesBundledExamples(projectRoot)) throw this.#bundledExamplesError(projectRoot);
    if (allowed) return;
    for (const template of PROJECT_TEMPLATES) {
      try {
        if ((await realpath(path.join(this.runtimeRoot, "examples", template))) === projectRoot) {
          throw new GameStudioProjectError(
            "STARTER_SELECTION_REQUIRES_OPT_IN",
            "Selecting a bundled template requires allowStarter: true.",
            projectRoot,
          );
        }
      } catch (error) {
        if (!isMissing(error)) throw error;
      }
    }
  }
  #enclosesBundledExamples(candidate) {
    return this.#bundleRoots.some((root) => isWithin(candidate, path.join(root, "examples")));
  }
  #bundledExamplesError(candidate) {
    return new GameStudioProjectError(
      "BUNDLED_TEMPLATE_READ_ONLY",
      "This folder encloses the engine's read-only bundled examples. Use a workspace or project outside them; to change a bundled example, create a project from the starter with project_create and edit that copy.",
      candidate,
    );
  }
  async #discoverExactProject(candidate) {
    const requested = path.resolve(candidate);
    let canonical;
    try {
      canonical = await realpath(requested);
    } catch (error) {
      if (isMissing(error)) {
        throw new GameStudioProjectError(
          "PROJECT_NOT_FOUND",
          `The selected project does not exist: ${requested}`,
          requested,
        );
      }
      throw error;
    }
    const details = await stat(canonical);
    if (details.isDirectory()) return this.#discoverBounded(canonical, canonical);
    if (!details.isFile() || !isDescriptor(canonical)) {
      throw new GameStudioProjectError(
        "INVALID_INPUT",
        "Select a project directory or an exact project file (.gbsproj or gbdk.json).",
        requested,
      );
    }
    return this.#discoverBounded(canonical, path.dirname(canonical));
  }
  async #discoverBounded(candidate, workspaceRoot) {
    const requested = path.resolve(workspaceRoot, nonEmptyPath(candidate, "The project path"));
    assertWithin(workspaceRoot, requested);
    let canonical;
    try {
      canonical = await realpath(requested);
    } catch (error) {
      if (isMissing(error)) {
        throw new GameStudioProjectError(
          "PROJECT_NOT_FOUND",
          `The selected project does not exist: ${requested}`,
          requested,
        );
      }
      throw error;
    }
    assertWithin(workspaceRoot, canonical);
    const details = await stat(canonical);
    let descriptor;
    if (details.isFile()) {
      if (!isDescriptor(canonical)) {
        throw new GameStudioProjectError(
          "INVALID_INPUT",
          `A project file is a .gbsproj or a gbdk.json: ${canonical}`,
          canonical,
        );
      }
      descriptor = canonical;
    } else if (details.isDirectory()) {
      let directory = canonical;
      while (true) {
        const matches = await descriptorsIn(directory);
        if (matches.length > 1) {
          throw new GameStudioProjectError(
            "AMBIGUOUS_PROJECT",
            `More than one project file exists in ${directory}; select an explicit project file.`,
            directory,
          );
        }
        if (matches[0] !== undefined) {
          descriptor = await realpath(matches[0]);
          assertWithin(workspaceRoot, descriptor);
          break;
        }
        if (directory === workspaceRoot) break;
        directory = path.dirname(directory);
        assertWithin(workspaceRoot, directory);
      }
    }
    if (descriptor === undefined) {
      throw new GameStudioProjectError(
        "PROJECT_NOT_FOUND",
        `No project (.gbsproj or gbdk.json) was found within the authorized workspace for ${canonical}`,
        canonical,
      );
    }
    assertWithin(workspaceRoot, descriptor);
    const discovered = await discoverProject(descriptor);
    assertWithin(workspaceRoot, discovered.projectRoot);
    assertWithin(workspaceRoot, discovered.projectPath);
    return discovered;
  }
  #assertOutsideTemplates(destination) {
    for (const root of this.#bundleRoots) {
      if (PROJECT_TEMPLATES.some((template) => isWithin(path.join(root, "examples", template), destination))) {
        throw new GameStudioProjectError(
          "INVALID_INPUT",
          "The project destination must not be inside a bundled template.",
          destination,
        );
      }
    }
  }
  async #resolveNewDestination(candidate) {
    const workspaceRoot = this.#workspaceRoot;
    const requested = nonEmptyPath(candidate, "The destination path");
    try {
      assertSafePlatformPath(requested);
    } catch (error) {
      throw new GameStudioProjectError(
        "INVALID_INPUT",
        error instanceof Error ? error.message : "The destination path is unsafe.",
      );
    }
    if (workspaceRoot === undefined) {
      if (!path.isAbsolute(requested) || (process.platform === "win32" && !/^[A-Za-z]:[\\/]/u.test(requested))) {
        throw new GameStudioProjectError(
          "PROJECT_SELECTION_REQUIRED",
          "The first project_create destination must be an absolute path to a new directory under an existing real parent when no workspace is configured.",
        );
      }
      const destination = path.resolve(requested);
      const parent = path.dirname(destination);
      let canonicalParent;
      try {
        canonicalParent = await realpath(parent);
        if (!(await stat(canonicalParent)).isDirectory()) {
          throw new GameStudioProjectError("INVALID_INPUT", "The project destination parent must be a directory.");
        }
      } catch (error) {
        if (isMissing(error)) {
          throw new GameStudioProjectError(
            "PROJECT_NOT_FOUND",
            "The first project destination parent must already exist.",
          );
        }
        throw error;
      }
      if (canonicalParent !== parent) {
        throw new GameStudioProjectError(
          "UNSAFE_SYMLINK",
          "The first project destination must use its canonical parent path, without symbolic-link ancestors.",
        );
      }
      this.#assertOutsideTemplates(destination);
      return destination;
    }
    const destination = path.resolve(workspaceRoot, requested);
    assertWithin(workspaceRoot, destination);
    if (destination === workspaceRoot) {
      throw new GameStudioProjectError(
        "INVALID_INPUT",
        "The project destination must be a new directory inside the workspace.",
        destination,
      );
    }
    // Check both immutable copies before creating any missing parent directory.
    this.#assertOutsideTemplates(destination);
    const parent = path.dirname(destination);
    const segments = path.relative(workspaceRoot, parent).split(path.sep).filter(Boolean);
    let current = workspaceRoot;
    for (const segment of segments) {
      current = path.join(current, segment);
      try {
        const details = await lstat(current);
        if (details.isSymbolicLink()) {
          throw new GameStudioProjectError(
            "UNSAFE_SYMLINK",
            `Project destination ancestors must not be symbolic links: ${current}`,
            current,
          );
        }
        if (!details.isDirectory()) {
          throw new GameStudioProjectError(
            "INVALID_INPUT",
            `Project destination ancestors must be directories: ${current}`,
            current,
          );
        }
        const canonical = await realpath(current);
        this.#assertOutsideTemplates(canonical);
        if (canonical !== current) {
          throw new GameStudioProjectError(
            "UNSAFE_SYMLINK",
            "Project destination ancestors must use their canonical paths.",
            current,
          );
        }
      } catch (error) {
        if (!isMissing(error)) throw error;
        await mkdir(current);
      }
    }
    try {
      await lstat(destination);
      throw new GameStudioProjectError(
        "PROJECT_ALREADY_EXISTS",
        `The project destination already exists: ${destination}`,
        destination,
      );
    } catch (error) {
      if (!isMissing(error)) throw error;
    }
    assertWithin(workspaceRoot, await realpath(parent));
    return destination;
  }
}
function cGameError(projectPath) {
  return new GameStudioProjectError(
    "C_GAME",
    "This game is written in C, so it has no GB Studio data for this tool. Write its source under src/, make its pictures into C with graphics_to_c and build it with rom_build.",
    projectPath,
  );
}
