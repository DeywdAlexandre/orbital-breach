import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "scripts", "sculta");
const MODELS_DIR = path.join(ROOT, "public", "assets", "models");
const SCRATCH_DIR = process.env.SCULTA_RENDER_DIR || path.join(os.tmpdir(), "orbital-breach-sculta");
fs.mkdirSync(SCRATCH_DIR, { recursive: true });

const JOBS = [
  ["highway_segment.sculta", "sculta_highway_segment.glb", "sculta_highway_segment.png"],
  ["highway_pylon.sculta", "sculta_highway_pylon.glb", "sculta_highway_pylon.png"],
  ["gate_portal.sculta", "sculta_gate_portal.glb", "sculta_gate_portal.png"],
  ["mine_headframe.sculta", "sculta_mine_headframe.glb", "sculta_mine_headframe.png"],
  ["mine_elevator.sculta", "sculta_mine_elevator.glb", "sculta_mine_elevator.png"],
  ["mine_drill.sculta", "sculta_mine_drill.glb", "sculta_mine_drill.png"],
  ["mine_cart.sculta", "sculta_mine_cart.glb", "sculta_mine_cart.png"],
  ["mine_refinery.sculta", "sculta_mine_refinery.glb", "sculta_mine_refinery.png"],
  ["mine_pickaxe.sculta", "sculta_mine_pickaxe.glb", "sculta_mine_pickaxe.png"],
  ["mine_tunnel_rib.sculta", "sculta_mine_tunnel_rib.glb", "sculta_mine_tunnel_rib.png"]
];

const filter = process.argv.slice(2);
const activeJobs = filter.length > 0
  ? JOBS.filter(([srcFile, glbName]) => filter.includes(srcFile) || filter.includes(glbName))
  : JOBS;

if (activeJobs.length === 0) {
  console.error(`No matching Sculta jobs for filter: ${filter.join(", ")}`);
  process.exit(1);
}

for (const [srcFile, glbName, pngName] of activeJobs) {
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
