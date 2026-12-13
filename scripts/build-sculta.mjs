import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "scripts", "sculta");
const MODELS_DIR = path.join(ROOT, "public", "assets", "models");
const SCRATCH_DIR = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/6ef45244-bba4-4f97-b4c2-e36d290b3e2d/scratch";

const JOBS = [
  ["highway_segment.sculta", "sculta_highway_segment.glb", "sculta_highway_segment.png"],
  ["highway_pylon.sculta", "sculta_highway_pylon.glb", "sculta_highway_pylon.png"],
  ["gate_portal.sculta", "sculta_gate_portal.glb", "sculta_gate_portal.png"]
];

for (const [srcFile, glbName, pngName] of JOBS) {
  const srcPath = path.join(SRC_DIR, srcFile);
  const glbPath = path.join(MODELS_DIR, glbName);
  const pngPath = path.join(SCRATCH_DIR, pngName);

  console.log(`\n=== Building ${srcFile} -> ${glbName} ===`);
  execFileSync("sculta", [
    "eval",
    "--strict",
    "--critique",
    "--scene",
    "--out", glbPath,
    "--render", pngPath,
    srcPath
  ], { stdio: "inherit" });
}

console.log("\nAll Sculta models built and rendered cleanly.");
