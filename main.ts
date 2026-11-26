// main.ts — entrypoint for the makefun-x-reposts-02 entry.
//
// The entry itself is a list of the entrant's own X posts (quotes or direct
// replies to @makefunai's pool posts). This program does one job: copy
// POSTS.json from the repository root into the output directory, so the
// house can read the list. It reads nothing from the network, the
// environment beyond the output directory, or anywhere outside this repo.

import { accessSync, constants, copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The repository root: the directory this file lives in, unless the runner
// points at it with MAKEFUN_BOT_DIR.
const repoRoot: string =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));

// Pick a writable output directory: the one the runner asked for first,
// falling back to <repo>/output when it is missing or not writable.
// Never delete the output directory itself; only write into it.
function pickOutputDir(): string {
  const wanted = process.env.MAKEFUN_OUTPUT_DIR;
  const candidates = [wanted, join(repoRoot, "output")].filter(
    (d): d is string => typeof d === "string" && d.length > 0,
  );
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      accessSync(dir, constants.W_OK);
      return dir;
    } catch {
      // Not usable: try the next candidate.
    }
  }
  // Last resort: let the copy below fail loudly instead of silently
  // writing nowhere.
  return join(repoRoot, "output");
}

const outDir = pickOutputDir();
const source = join(repoRoot, "POSTS.json");
if (!existsSync(source)) {
  throw new Error(`POSTS.json not found in repository root: ${source}`);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "POSTS.json");
copyFileSync(source, target);

// Verify the copy is a readable list before reporting success: a
// truncated or malformed POSTS.json must fail here, not at grading.
const parsed: unknown = JSON.parse(readFileSync(target, "utf8"));
if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  throw new Error(`POSTS.json is not a {"posts": [...]} list: ${target}`);
}
console.log(`copied POSTS.json to ${target}`);
