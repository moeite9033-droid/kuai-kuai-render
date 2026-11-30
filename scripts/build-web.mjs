import { cpSync, mkdirSync, rmSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(root, "dist-web");

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const copy = (srcRel, destRel) => {
  const src = resolve(root, srcRel);
  const dest = resolve(out, destRel);
  mkdirSync(dirname(dest), { recursive: true });
  cpSync(src, dest, { recursive: true });
};

copy("web", ".");

for (const asset of [
  "shared/kuaiKuaiRenderer.js",
  "media/chip_bag.glb",
  "media/bag_texture.webp",
  "media/icon.png",
]) {
  copy(asset, asset);
}

for (const threeFile of [
  "build/three.module.js",
  "examples/jsm/loaders/GLTFLoader.js",
  "examples/jsm/controls/OrbitControls.js",
  "examples/jsm/environments/RoomEnvironment.js",
  "examples/jsm/utils/BufferGeometryUtils.js",
]) {
  copy(`node_modules/three/${threeFile}`, `vendor/three/${threeFile}`);
}

console.log(`Built static web bundle in ${out}`);
