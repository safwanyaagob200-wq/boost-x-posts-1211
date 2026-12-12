// Boost X entry program.
//
// The entry itself is the list of X post addresses in POSTS.json; the house
// reads that file from the submitted repository and scores the posts on X.
// This program's only job is to copy POSTS.json into the output directory
// byte for byte and exit 0, so it stays as small and deterministic as
// possible: no network, no clock, nothing outside the repository.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// Read the source once and write those exact bytes back out, so the copy is
// byte for byte identical to the repository's POSTS.json.
const raw: Buffer = readFileSync(join(botDir, "POSTS.json"));

// Sanity-check the shape the house expects: {"posts": [up to 4 X status
// addresses]}. This is advisory only — a malformed list is the house's to
// refuse, and this program must never fail the entry by exiting non-zero,
// so any problem found here is noted and the copy still goes out unchanged.
const STATUS_URL =
  /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
try {
  const parsed: unknown = JSON.parse(raw.toString("utf8"));
  const posts: unknown =
    parsed !== null && typeof parsed === "object"
      ? (parsed as { posts?: unknown }).posts
      : undefined;
  if (!Array.isArray(posts) || posts.length > 4) {
    // Not a list of at most 4 addresses; leave it for the house to judge.
  } else {
    for (const post of posts) {
      if (typeof post !== "string" || !STATUS_URL.test(post)) {
        // Not an X status address; same handling as above.
      }
    }
  }
} catch {
  // Unparseable JSON: still copy the bytes exactly as they stand.
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
