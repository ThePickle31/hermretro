// engine/src/mcp-path-privacy.js: what takes the paths outside the authorized workspace out of a tool's answer when
// the server runs with GB_STUDIO_MCP_PATH_VISIBILITY=workspace-only (entry.js hands it to every tool result and tool
// error). First through the server, as the agent's calls reach it, then the value shapes and path spellings it reads,
// on POSIX folders that exist and on Windows paths by name.
import assert from "node:assert/strict";
import { mkdir, mkdtemp, realpath, rm, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";

import { createGbStudioServer } from "../../engine/src/entry.js";
import { createMcpPathPrivacy, REDACTED_MCP_PATH } from "../../engine/src/mcp-path-privacy.js";
import { copyStarter } from "./support.mjs";

const ENGINE = fileURLToPath(new URL("../../engine", import.meta.url));

/** A new folder that is not the workspace, removed after the test: its real path. */
async function outsideFolder(t) {
  const folder = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-engine-outside-")));
  t.after(() => rm(folder, { recursive: true, force: true }));
  return folder;
}

/** What two calls answer on a server whose workspace is `project`'s folder, with path visibility set to `visibility`. */
async function answers(t, project, visibility, outside) {
  const previous = process.env.GB_STUDIO_MCP_PATH_VISIBILITY;
  t.after(() => {
    if (previous === undefined) delete process.env.GB_STUDIO_MCP_PATH_VISIBILITY;
    else process.env.GB_STUDIO_MCP_PATH_VISIBILITY = previous;
  });
  if (visibility === undefined) delete process.env.GB_STUDIO_MCP_PATH_VISIBILITY;
  else process.env.GB_STUDIO_MCP_PATH_VISIBILITY = visibility;
  const { server, close } = createGbStudioServer({ projectRoot: project });
  const [serverSide, clientSide] = InMemoryTransport.createLinkedPair();
  await server.connect(serverSide);
  const client = new Client({ name: "hermretro-engine-test", version: "1" });
  await client.connect(clientSide);
  try {
    return {
      doctor: await client.callTool({ name: "toolchain_doctor", arguments: {} }),
      refused: await client.callTool({
        name: "project_select",
        arguments: { projectPath: path.join(outside, "project.gbsproj") },
      }),
    };
  } finally {
    await client.close();
    await close();
  }
}

test("a workspace-only server's results and errors name the project's paths and no other", async (t) => {
  const project = await realpath(await copyStarter(t));
  const workspace = path.dirname(project);
  const outside = await outsideFolder(t);

  // Without the setting the same two calls name the engine's own folder and the refused path: there is something to hide.
  const open = await answers(t, project, undefined, outside);
  assert.notEqual(open.doctor.isError, true, open.doctor.content[0]?.text);
  assert.ok(JSON.stringify(open.doctor).includes(ENGINE), "the doctor's report names the engine's folder");
  assert.ok(JSON.stringify(open.doctor).includes(workspace), "and the project's");
  assert.equal(open.refused.structuredContent.code, "PATH_OUTSIDE_PROJECT");
  assert.ok(open.refused.content[0].text.includes(outside), "the refusal names the path it refused");

  const hidden = await answers(t, project, "workspace-only", outside);
  assert.notEqual(hidden.doctor.isError, true, hidden.doctor.content[0]?.text);
  const report = JSON.stringify(hidden.doctor);
  assert.ok(!report.includes(ENGINE), "no engine path in the result's text or its structured content");
  assert.ok(!report.includes(process.execPath), "nor the Node that runs it");
  assert.ok(report.includes(REDACTED_MCP_PATH), "each is replaced, not dropped");
  assert.ok(report.includes(workspace), "the project's own paths are still there");
  assert.deepEqual(
    Object.keys(hidden.doctor.structuredContent),
    Object.keys(open.doctor.structuredContent),
    "the result keeps its shape",
  );

  assert.equal(hidden.refused.isError, true);
  assert.equal(hidden.refused.structuredContent.code, "PATH_OUTSIDE_PROJECT");
  assert.ok(!JSON.stringify(hidden.refused).includes(outside), "an error's text and fields hide the path too");
  assert.match(hidden.refused.structuredContent.error, /\[path outside authorized workspace\]$/);
  assert.equal(hidden.refused.content[0].text, JSON.stringify(hidden.refused.structuredContent));
});

test("paths are found in every part of a value, in each spelling, and a link out of the workspace is followed", async (t) => {
  const workspace = path.dirname(await realpath(await copyStarter(t)));
  const outside = await outsideFolder(t);
  const home = await outsideFolder(t);
  await mkdir(path.join(home, ".ssh"));
  await symlink(outside, path.join(workspace, "link"));
  const redact = createMcpPathPrivacy({ visibility: "workspace-only", workspaceRoot: workspace, home });
  const X = REDACTED_MCP_PATH;

  const inside = [
    `${workspace}/assets/backgrounds/my room.png`,
    `${workspace}/build/not-made-yet/game.gb`,
    `file://${workspace}/project.gbsproj`,
    "project/scenes/room.gbsres",
    "3/4 of the tiles, and/or a ratio",
    "",
  ];
  assert.deepEqual(redact(inside), inside, "the workspace's paths, relative paths and prose stay as they are");

  assert.deepEqual(
    redact([
      `${home}/.ssh/id_ed25519`,
      `${home}/my games/secret one.png`,
      home,
      `file://${home}/notes.txt`,
      `${workspace}-other/project.gbsproj`,
      `${workspace}/../elsewhere`,
      `${workspace}/link/secret.txt`,
      "/etc/passwd",
    ]),
    Array(8).fill(X),
    "a whole value that is a path elsewhere, spaces and all, by any route",
  );

  assert.equal(
    redact(`cc: ${workspace}/src/main.c:3: cannot open ${home}/.ssh/id (see /usr/lib/x.so, ${workspace}/link/a.h)`),
    `cc: ${workspace}/src/main.c:3: cannot open ${X} (see ${X}, ${X})`,
    "paths inside a sentence",
  );
  assert.equal(
    redact(JSON.stringify({ rom: `${workspace}/game.gb`, log: `${home}/log.txt`, url: `file://${home}/x` })),
    JSON.stringify({ rom: `${workspace}/game.gb`, log: X, url: X }),
    "paths inside JSON text, as a tool's text content carries them",
  );
  assert.equal(
    redact(`"${home.replaceAll("/", "\\/")}\\/a" and ${encodeURI(home)}%2Fb`),
    `"${X}" and ${X}`,
    "slashes escaped or percent-encoded",
  );

  const value = {
    stage: "blocked",
    count: 3,
    done: false,
    nothing: null,
    plan: { roots: [{ path: `${home}/toolchain`, note: `kept in ${home}` }], project: `${workspace}/project.gbsproj` },
    [`${home}/a`]: 1,
    [`${home}/b`]: 2,
    content: [
      { type: "text", text: `Read ${home}/a first` },
      { type: "image", mimeType: "image/png", data: "/9j/4AAQSkZJRg==", path: `${home}/shot.png` },
    ],
  };
  const before = structuredClone(value);
  assert.deepEqual(redact(value), {
    stage: "blocked",
    count: 3,
    done: false,
    nothing: null,
    plan: { roots: [{ path: X, note: `kept in ${X}` }], project: `${workspace}/project.gbsproj` },
    [X]: 1,
    [`${X}#2`]: 2,
    content: [
      { type: "text", text: `Read ${X} first` },
      { type: "image", mimeType: "image/png", data: "/9j/4AAQSkZJRg==", path: X },
    ],
  });
  assert.deepEqual(value, before, "the value handed in is not changed");
});

test("Windows paths are read by drive, case, slash and share", () => {
  const redact = createMcpPathPrivacy({
    visibility: "workspace-only",
    platform: "win32",
    workspaceRoot: "C:\\Games\\Room",
    home: "C:\\Users\\Someone",
  });
  const X = REDACTED_MCP_PATH;
  const inside = ["C:\\Games\\Room\\assets\\my room.png", "c:/games/room/build/game.gb", "assets\\room.png"];
  assert.deepEqual(redact(inside), inside);
  assert.deepEqual(
    redact([
      "C:\\Users\\Someone\\secret one.txt",
      "c:/users/someone/x",
      "D:\\other\\game.gb",
      "\\\\server\\share\\file",
      "file:///C:/Users/Someone/x",
      "C:\\Games\\Room\\..\\Other\\x",
      "C:\\Games\\Roommate\\x",
    ]),
    Array(7).fill(X),
  );
  assert.equal(
    redact(
      "link C:\\Games\\Room\\a.o failed, cannot open C:/Users/Someone/x, C:\\\\Users\\\\Someone\\\\y or \\\\server\\share\\z",
    ),
    `link C:\\Games\\Room\\a.o failed, cannot open ${X}, ${X} or ${X}`,
  );
});

test("it redacts only when asked to, and refuses a setting it does not know", () => {
  const value = { path: "/etc/passwd" };
  for (const visibility of [undefined, "", "  "]) {
    assert.equal(createMcpPathPrivacy({ visibility })(value), value);
  }
  assert.throws(() => createMcpPathPrivacy({ visibility: "everything" }), {
    message: "GB_STUDIO_MCP_PATH_VISIBILITY must be unset or workspace-only.",
  });
});
