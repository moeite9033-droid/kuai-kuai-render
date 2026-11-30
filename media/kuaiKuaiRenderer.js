import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const DEFAULT_BLESSING = '乖乖';
export const DEFAULT_EXPIRY = '20270604';

const TEXTURE_SIZE = 2048;
const MAX_BLESSING_LEN = 16;
const MAX_EXPIRY_LEN = 20;

const loadImg = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

export function createKuaiKuaiScene({
  container,
  modelUri,
  textureUri,
  blessingText: initialBlessing = DEFAULT_BLESSING,
  expiryDate: initialExpiry = DEFAULT_EXPIRY,
}) {
  let blessingText = initialBlessing;
  let expiryDate = initialExpiry;
  let baseTextureImg = null;
  let disposed = false;
  let rafId = 0;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    36,
    container.clientWidth / Math.max(container.clientHeight, 1),
    0.1,
    40
  );
  camera.position.set(0.85, 0.23, 5.1);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  container.appendChild(renderer.domElement);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envTarget.texture;
  pmrem.dispose();

  const keyLight = new THREE.DirectionalLight(0xfff8ef, 2.15);
  keyLight.position.set(3.2, 5.2, 4.4);
  const rimLight = new THREE.DirectionalLight(0x86efac, 0.95);
  rimLight.position.set(-3.4, 3.6, -3.8);
  scene.add(keyLight, new THREE.HemisphereLight(0xeff6ff, 0x263238, 1.1), rimLight);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enablePan = false;
  controls.minDistance = 2.6;
  controls.maxDistance = 8.4;
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;

  const bagGroup = new THREE.Group();
  scene.add(bagGroup);

  const canvas = Object.assign(document.createElement('canvas'), {
    width: TEXTURE_SIZE,
    height: TEXTURE_SIZE,
  });
  const ctx = canvas.getContext('2d');

  const bagTexture = new THREE.CanvasTexture(canvas);
  bagTexture.colorSpace = THREE.SRGBColorSpace;
  bagTexture.wrapS = bagTexture.wrapT = THREE.ClampToEdgeWrapping;
  bagTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

  const bagMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    map: bagTexture,
    roughness: 0.3,
    metalness: 0.14,
    clearcoat: 0.5,
    clearcoatRoughness: 0.24,
    envMapIntensity: 0.98,
    side: THREE.DoubleSide,
  });

  function rebuildTexture() {
    if (disposed || !ctx) return;

    if (baseTextureImg) {
      ctx.drawImage(baseTextureImg, 0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
    } else {
      ctx.fillStyle = '#48a436';
      ctx.fillRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
    }

    const text = (blessingText || '').trim().slice(0, MAX_BLESSING_LEN);
    if (text) {
      const yTop = Math.round((1 - 0.8243) * TEXTURE_SIZE);
      const yBot = Math.round((1 - 0.1103) * TEXTURE_SIZE);
      const xLeft = Math.round(0.239 * TEXTURE_SIZE);
      const xRight = Math.round(0.713 * TEXTURE_SIZE);
      const fontSize = text.length > 11 ? 52 : text.length > 7 ? 64 : 78;

      ctx.save();
      ctx.translate(xLeft + (xRight - xLeft) * 0.5, yTop + (yBot - yTop) * 0.715);
      ctx.rotate(-0.015);
      ctx.fillStyle = '#111827';
      ctx.font = `900 ${fontSize}px "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 0, 0);
      ctx.restore();
    }

    const exp = (expiryDate || '').trim().slice(0, MAX_EXPIRY_LEN);
    if (exp) {
      const fontSize = exp.length > 14 ? 18 : 22;

      ctx.save();
      ctx.translate(240, 447);
      ctx.fillStyle = '#1f2937';
      ctx.font = `600 ${fontSize}px "Consolas", "Courier New", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(exp, 0, 0);
      ctx.restore();
    }

    bagTexture.needsUpdate = true;
  }

  loadImg(textureUri)
    .then((img) => {
      if (disposed) return;
      baseTextureImg = img;
      rebuildTexture();
    })
    .catch(() => rebuildTexture());

  new GLTFLoader().load(modelUri, ({ scene: model }) => {
    if (disposed) return;
    model.traverse((obj) => {
      if (obj.isMesh) obj.material = bagMaterial;
    });
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    model.position.sub(box.getCenter(new THREE.Vector3()));
    const scale = 2.86 / Math.max(size.y, 0.001);
    model.scale.set(scale * 1.08, scale, scale * 1.05);
    bagGroup.add(model);
  });

  const onContextLost = (e) => e.preventDefault();
  renderer.domElement.addEventListener('webglcontextlost', onContextLost);

  const resizeObserver = new ResizeObserver(() => {
    camera.aspect = container.clientWidth / Math.max(container.clientHeight, 1);
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
  resizeObserver.observe(container);

  let last = performance.now();
  let t = 0;
  function animate() {
    if (disposed) return;
    rafId = requestAnimationFrame(animate);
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
  animate();

  return {
    setConfig(next = {}) {
      let dirty = false;
      if (typeof next.blessingText === 'string' && next.blessingText !== blessingText) {
        blessingText = next.blessingText;
        dirty = true;
      }
      if (typeof next.expiryDate === 'string' && next.expiryDate !== expiryDate) {
        expiryDate = next.expiryDate;
        dirty = true;
      }
      if (dirty) rebuildTexture();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      bagGroup.traverse((obj) => {
        if (obj.isMesh) obj.geometry?.dispose();
      });
      bagTexture.dispose();
      bagMaterial.dispose();
      envTarget.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
