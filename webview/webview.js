import { createKuaiKuaiScene } from '../shared/kuaiKuaiRenderer.js';

const vscode = acquireVsCodeApi();
const stage = document.getElementById('stage');
const { model: modelUri, texture: textureUri } = document.body.dataset;

const kuaiKuai = createKuaiKuaiScene({
  container: stage,
  modelUri,
  textureUri,
  blessingText: '',
  expiryDate: '',
});

window.addEventListener('message', ({ data }) => {
  if (data?.type !== 'config') return;
  kuaiKuai.setConfig({
    blessingText: data.blessingText,
    expiryDate: data.expiryDate,
  });
});

vscode.postMessage({ type: 'ready' });
