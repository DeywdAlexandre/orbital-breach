import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, "dist");

const args = process.argv.slice(2);
const skipBuild = args.includes("--skip-build");
const message = args.find((a) => !a.startsWith("-")) || "deploy: atualizar GitHub Pages";

function run(cmd, cmdArgs, cwd = ROOT, opts = {}) {
  return execFileSync(cmd, cmdArgs, {
    cwd,
    stdio: opts.capture ? ["ignore", "pipe", "pipe"] : "inherit",
    encoding: "utf8"
  });
}

if (!skipBuild) {
  console.log("=== Building production dist/ ===");
  run("npm", ["run", "build"]);
}

if (!fs.existsSync(DIST_DIR)) {
  console.error("dist/ directory not found. Run npm run build first.");
  process.exit(1);
}

fs.writeFileSync(path.join(DIST_DIR, ".nojekyll"), "", "utf8");

const worktreeDir = path.join(os.tmpdir(), `orbital-breach-gh-pages-${Date.now()}`);
let hasRemoteGhPages = false;

try {
  run("git", ["fetch", "origin", "gh-pages:refs/remotes/origin/gh-pages"]);
  hasRemoteGhPages = true;
} catch {
  hasRemoteGhPages = false;
}

try {
  if (hasRemoteGhPages) {
    run("git", ["worktree", "add", "--detach", worktreeDir, "refs/remotes/origin/gh-pages"]);
  } else {
    run("git", ["worktree", "add", "--orphan", worktreeDir]);
  }

  for (const entry of fs.readdirSync(worktreeDir)) {
    if (entry === ".git") continue;
    fs.rmSync(path.join(worktreeDir, entry), { recursive: true, force: true });
  }

  fs.cpSync(DIST_DIR, worktreeDir, { recursive: true });
  fs.writeFileSync(path.join(worktreeDir, ".nojekyll"), "", "utf8");

  run("git", ["add", "-A"], worktreeDir);
  const status = run("git", ["status", "--porcelain"], worktreeDir, { capture: true }).trim();
  if (!status) {
    console.log("gh-pages is already up to date with dist/.");
  } else {
    run("git", ["commit", "-m", message], worktreeDir);
    run("git", ["push", "origin", "HEAD:refs/heads/gh-pages"], worktreeDir);
    console.log("Deployed dist/ to origin/gh-pages cleanly.");
  }
} finally {
  try {
    run("git", ["worktree", "remove", "--force", worktreeDir], ROOT, { capture: true });
  } catch {
    // Ignore cleanup errors
  }
  fs.rmSync(worktreeDir, { recursive: true, force: true });
  try {
    run("git", ["worktree", "prune"], ROOT, { capture: true });
  } catch {
    // Ignore prune errors
  }
}
