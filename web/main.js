import {
  createKuaiKuaiScene,
  DEFAULT_BLESSING,
  DEFAULT_EXPIRY,
} from "./shared/kuaiKuaiRenderer.js";

const isZh = (navigator.languages?.[0] || navigator.language || "")
  .toLowerCase()
  .startsWith("zh");

const LABELS = isZh
  ? { blessing: "造句", expiry: "有效日期", lang: "zh-Hant" }
  : { blessing: "Blessings", expiry: "Expiry Date", lang: "en" };

document.documentElement.lang = LABELS.lang;
document.getElementById("blessingLabel").textContent = LABELS.blessing;
document.getElementById("expiryLabel").textContent = LABELS.expiry;

const params = new URLSearchParams(window.location.search);
const initialBlessing = params.get("text") ?? DEFAULT_BLESSING;
const initialExpiry = params.get("exp") ?? DEFAULT_EXPIRY;

const stage = document.getElementById("stage");
const blessingInput = document.getElementById("blessingInput");
const expiryInput = document.getElementById("expiryInput");

blessingInput.value = initialBlessing;
blessingInput.placeholder = DEFAULT_BLESSING;
expiryInput.value = initialExpiry;
expiryInput.placeholder = DEFAULT_EXPIRY;

const kuaiKuai = createKuaiKuaiScene({
  container: stage,
  modelUri: "./media/chip_bag.glb",
  textureUri: "./media/bag_texture.webp",
  blessingText: initialBlessing,
  expiryDate: initialExpiry,
});

function updateFromInputs() {
  const blessingText = blessingInput.value;
  const expiryDate = expiryInput.value;
  kuaiKuai.setConfig({ blessingText, expiryDate });

  const nextParams = new URLSearchParams();
  if (blessingText && blessingText !== DEFAULT_BLESSING)
    nextParams.set("text", blessingText);
  if (expiryDate && expiryDate !== DEFAULT_EXPIRY)
    nextParams.set("exp", expiryDate);
  const query = nextParams.toString();
  const nextUrl = query
    ? `${window.location.pathname}?${query}`
    : window.location.pathname;
  window.history.replaceState(null, "", nextUrl);
}

blessingInput.addEventListener("input", updateFromInputs);
expiryInput.addEventListener("input", updateFromInputs);
