import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const vscode = acquireVsCodeApi();
const stage = document.getElementById('stage');
const { model: modelUri, texture: textureUri } = document.body.dataset;

let blessingText = '';
let expiryDate = '';
let baseTextureImg = null;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(36, stage.clientWidth / Math.max(stage.clientHeight, 1), 0.1, 40);
camera.position.set(0.85, 0.23, 5.1);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(stage.clientWidth, stage.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
stage.appendChild(renderer.domElement);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
pmrem.dispose();

const key = new THREE.DirectionalLight(0xfff8ef, 2.15);
key.position.set(3.2, 5.2, 4.4);
scene.add(key, new THREE.HemisphereLight(0xeff6ff, 0x263238, 1.1));
const rim = new THREE.DirectionalLight(0x86efac, 0.95);
rim.position.set(-3.4, 3.6, -3.8);
scene.add(rim);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enablePan = false;
controls.minDistance = 2.6;
controls.maxDistance = 8.4;
controls.enableDamping = true;
controls.dampingFactor = 0.065;

const bagGroup = new THREE.Group();
scene.add(bagGroup);

const bagMaterial = new THREE.MeshPhysicalMaterial({
  color: 0xffffff,
  roughness: 0.3,
  metalness: 0.14,
  clearcoat: 0.5,
  clearcoatRoughness: 0.24,
  envMapIntensity: 0.98,
  side: THREE.DoubleSide,
});

const loadImg = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

function rebuildTexture() {
  const S = 2048;
  const c = Object.assign(document.createElement('canvas'), { width: S, height: S });
  const ctx = c.getContext('2d');

  if (baseTextureImg) {
    ctx.drawImage(baseTextureImg, 0, 0, S, S);
  } else {
    ctx.fillStyle = '#48a436';
    ctx.fillRect(0, 0, S, S);
  }

  const text = (blessingText || '').trim().slice(0, 16);
  if (text) {
    const yTop = Math.round((1 - 0.8243) * S), yBot = Math.round((1 - 0.1103) * S), bandH = yBot - yTop;
    const xLeft = Math.round(0.239 * S), xRight = Math.round(0.713 * S);
    ctx.save();
    ctx.translate(xLeft + (xRight - xLeft) * 0.5, yTop + bandH * 0.715);
    ctx.rotate(-0.015);
    ctx.fillStyle = '#111827';
    const fontSize = text.length > 11 ? 52 : text.length > 7 ? 64 : 78;
    ctx.font = `900 ${fontSize}px "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }

  const exp = (expiryDate || '').trim().slice(0, 20);
  if (exp) {
    ctx.save();
    ctx.translate(240, 447);
    ctx.fillStyle = '#1f2937';
    const fontSize = exp.length > 14 ? 18 : 22;
    ctx.font = `600 ${fontSize}px "Consolas", "Courier New", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(exp, 0, 0);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  bagMaterial.map?.dispose();
  bagMaterial.map = tex;
  bagMaterial.needsUpdate = true;
}

loadImg(textureUri).then((img) => {
  baseTextureImg = img;
  rebuildTexture();
});

new GLTFLoader().load(modelUri, ({ scene: model }) => {
  model.traverse((obj) => { if (obj.isMesh) obj.material = bagMaterial; });
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  model.position.sub(box.getCenter(new THREE.Vector3()));
  const s = 2.86 / Math.max(size.y, 0.001);
  model.scale.set(s * 1.08, s, s * 1.05);
  bagGroup.add(model);
});

window.addEventListener('message', ({ data }) => {
  if (data?.type !== 'config') return;
  let dirty = false;
  if (typeof data.blessingText === 'string' && data.blessingText !== blessingText) {
    blessingText = data.blessingText;
    dirty = true;
  }
  if (typeof data.expiryDate === 'string' && data.expiryDate !== expiryDate) {
    expiryDate = data.expiryDate;
    dirty = true;
  }
  if (dirty) rebuildTexture();
});

renderer.domElement.addEventListener('webglcontextlost', (e) => e.preventDefault());

new ResizeObserver(() => {
  camera.aspect = stage.clientWidth / Math.max(stage.clientHeight, 1);
  camera.updateProjectionMatrix();
  renderer.setSize(stage.clientWidth, stage.clientHeight);
}).observe(stage);

let last = performance.now(), t = 0;
function animate() {
  requestAnimationFrame(animate);
  const now = performance.now();
  const dt = Math.min((now - last) / 1000, 0.06);
  last = now;
  if (document.hidden) return;
  t += dt;
  bagGroup.rotation.y += 0.72 * dt;
  bagGroup.position.y = Math.sin(t * 2.0) * 0.065;
  controls.update();
  renderer.render(scene, camera);
}

vscode.postMessage({ type: 'ready' });
animate();
