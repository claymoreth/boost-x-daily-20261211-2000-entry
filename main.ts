// Four quote posts boosting make.fun's newest posts on X
// The house reads POSTS.json from the repository itself; this program
// only has to copy it to the output directory and exit cleanly, twice,
// with identical bytes. It resolves its own directory through
// MAKEFUN_BOT_DIR so it runs from any working directory.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const postsPath = join(botDir, "POSTS.json");
const raw = readFileSync(postsPath, "utf8");
const parsed = JSON.parse(raw) as { posts?: unknown };

if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  throw new Error("POSTS.json must list at least one post address");
}
if (parsed.posts.length > 4) {
  throw new Error("POSTS.json may list at most four post addresses");
}
for (const post of parsed.posts) {
  if (typeof post !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`not an X post address: ${String(post)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(postsPath, join(outputDir, "POSTS.json"));
console.log(`boost-x entry: ${parsed.posts.length} posts copied to ${outputDir}/POSTS.json`);
