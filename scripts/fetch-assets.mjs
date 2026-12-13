import fs from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const MODELS_DIR = path.join(ROOT, "public", "assets", "models");
const VFX_DIR = path.join(ROOT, "public", "assets", "vfx");

const TINY = "https://raw.githubusercontent.com/guyz/tinystrike/main/assets/models";
const Q_BASE = "https://raw.githubusercontent.com/trebeljahr/quaternius-showcase/main/public/glb";
const Q_CYBER = `${Q_BASE}/cyberpunk_pack`;
const Q_SCIFI = `${Q_BASE}/modular_sci_fi`;
const Q_MEN = `${Q_BASE}/modular_men`;
const Q_NATURE = `${Q_BASE}/nature_pack`;
const Q_RPG = `${Q_BASE}/rpg_items_pack`;
const Q_SURVIVAL = `${Q_BASE}/survival_pack`;

const MODELS = [
  ["soldier.glb", `${TINY}/soldier_ct.glb`],
  ["enemy_swarmer.glb", `${Q_CYBER}/Enemy_Flying_Gun.glb`],
  ["enemy_trooper.glb", `${Q_CYBER}/Enemy_2Legs_Gun.glb`],
  ["enemy_mech.glb", `${Q_CYBER}/Enemy_Large_Gun.glb`],
  ["enemy_bomber.glb", `${Q_CYBER}/Enemy_Flying.glb`],
  ["lootbox.glb", `${Q_CYBER}/Lootbox.glb`],
  ["turret_double.glb", `${Q_CYBER}/Turret_GunDouble.glb`],
  ["street_light.glb", `${Q_CYBER}/Light_Street_1.glb`],
  ["rail_long.glb", `${Q_CYBER}/Rail_Long.glb`],
  ["support_long.glb", `${Q_CYBER}/Support_Long.glb`],
  ["sign_hazard.glb", `${Q_CYBER}/Sign_Corner_Hazard.glb`],
  ["sign_neon.glb", `${Q_CYBER}/Sign_1.glb`],
  ["antenna.glb", `${Q_CYBER}/Antenna_2.glb`],
  ["floor_tile.glb", `${Q_SCIFI}/FloorTile_Basic.glb`],
  ["laser_emitter.glb", `${Q_SCIFI}/Props_Laser.glb`],
  ["mine_worker.glb", `${Q_MEN}/Worker.glb`],
  ["mine_rock_1.glb", `${Q_NATURE}/Rock_1.glb`],
  ["mine_rock_2.glb", `${Q_NATURE}/Rock_2.glb`],
  ["mine_crystal_1.glb", `${Q_RPG}/Crystal1.glb`],
  ["mine_crystal_2.glb", `${Q_RPG}/Crystal3.glb`],
  ["mine_ingots.glb", `${Q_RPG}/Gold_Ingots.glb`],
  ["mine_chest.glb", `${Q_RPG}/Chest_Ingots.glb`],
  ["mine_torch.glb", `${Q_SURVIVAL}/WoodenTorch_Fire.glb`]
];

const VFX_FILES = [
  ["muzzle.webp", "muzzle_01.png", 128],
  ["spark.webp", "spark_04.png", 128],
  ["flame.webp", "flame_02.png", 128],
  ["fire.webp", "fire_01.png", 256],
  ["ring.webp", "circle_02.png", 256],
  ["flare.webp", "flare_01.png", 128],
  ["smoke.webp", "smoke_04.png", 128]
];

async function fetchBuffer(urls) {
  let lastErr = null;
  for (const url of urls) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "orbital-breach-fetcher" } });
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr;
}

function validateGlb(buf, fileName) {
  if (buf.length <= 1024) throw new Error(`${fileName} too small (${buf.length} bytes)`);
  if (buf.subarray(0, 4).toString("ascii") !== "glTF") {
    throw new Error(`${fileName} invalid GLB magic bytes`);
  }
  const chunkLen = buf.readUInt32LE(12);
  const jsonStr = buf.subarray(20, 20 + chunkLen).toString("utf8");
  const json = JSON.parse(jsonStr);
  return json.extensionsRequired || [];
}

async function main() {
  await fs.mkdir(MODELS_DIR, { recursive: true });
  await fs.mkdir(VFX_DIR, { recursive: true });

  console.log(`Downloading ${MODELS.length} GLB models...`);
  for (const [name, url] of MODELS) {
    const dest = path.join(MODELS_DIR, name);
    const buf = await fetchBuffer([url]);
    const exts = validateGlb(buf, name);
    await fs.writeFile(dest, buf);
    console.log(`  OK  ${name} (${(buf.length / 1024).toFixed(1)} KB) extsRequired=${JSON.stringify(exts)}`);
  }

  console.log(`Downloading & converting ${VFX_FILES.length} Kenney VFX sprites...`);
  const tmpDir = path.join(VFX_DIR, "_tmp_png");
  await fs.mkdir(tmpDir, { recursive: true });
  try {
    for (const [outName, srcFile, size] of VFX_FILES) {
      const enc = encodeURIComponent("PNG (Transparent)");
      const urls = [
        `https://raw.githubusercontent.com/ETdoFresh/kenney.nl/master/particlePack_1.1/${enc}/${srcFile}`,
        `https://raw.githubusercontent.com/ETdoFresh/kenney.nl/main/particlePack_1.1/${enc}/${srcFile}`
      ];
      const buf = await fetchBuffer(urls);
      if (buf.length <= 1024) throw new Error(`${srcFile} too small`);
      await fs.writeFile(path.join(tmpDir, srcFile), buf);
      console.log(`  OK  ${srcFile} -> ${outName} (${size}x${size})`);
    }

    const pyCode = `
import os, json
from PIL import Image
tmp_dir = ${JSON.stringify(tmpDir)}
out_dir = ${JSON.stringify(VFX_DIR)}
items = ${JSON.stringify(VFX_FILES)}
for out_name, src_file, sz in items:
    im = Image.open(os.path.join(tmp_dir, src_file)).convert("RGBA")
    im = im.resize((sz, sz), Image.Resampling.LANCZOS)
    im.save(os.path.join(out_dir, out_name), "WEBP", quality=88, method=6)
`;
    execFileSync("python3", ["-c", pyCode], { stdio: "inherit" });
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }

  console.log("All 3D models and VFX assets fetched and verified.");
}

main().catch((err) => {
  console.error("Asset fetch failed:", err);
  process.exit(1);
});
