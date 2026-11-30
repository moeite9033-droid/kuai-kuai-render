import * as crypto from "crypto";
import * as vscode from "vscode";

const VIEW_ID = "vscode-kuai-kuai.renderView";
const DEFAULT_BLESSING = "乖乖";
const DEFAULT_EXPIRY = "20270604";

export function activate(context: vscode.ExtensionContext) {
  let activeView: vscode.WebviewView | undefined;

  const syncConfig = () => {
    if (!activeView) return;
    const cfg = vscode.workspace.getConfiguration("kuaiKuai");
    activeView.webview.postMessage({
      type: "config",
      blessingText: cfg.get<string>("blessingText", DEFAULT_BLESSING),
      expiryDate: cfg.get<string>("expiryDate", DEFAULT_EXPIRY),
    });
  };

  const provider: vscode.WebviewViewProvider = {
    resolveWebviewView(view) {
      activeView = view;
      view.webview.options = {
        enableScripts: true,
        localResourceRoots: [
          vscode.Uri.joinPath(context.extensionUri, "media"),
          vscode.Uri.joinPath(context.extensionUri, "shared"),
          vscode.Uri.joinPath(context.extensionUri, "webview"),
          vscode.Uri.joinPath(context.extensionUri, "node_modules", "three"),
        ],
      };
      view.webview.html = renderHtml(view.webview, context.extensionUri);
      view.webview.onDidReceiveMessage((msg: { type?: string }) => {
        if (msg.type === "ready") syncConfig();
      });
      view.onDidChangeVisibility(() => {
        if (view.visible) syncConfig();
      });
      view.onDidDispose(() => {
        if (activeView === view) activeView = undefined;
      });
    },
  };

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(VIEW_ID, provider, {
      webviewOptions: { retainContextWhenHidden: true },
    }),
    vscode.workspace.onDidChangeConfiguration((e) => {
      if (e.affectsConfiguration("kuaiKuai")) syncConfig();
    }),
  );
}

function renderHtml(webview: vscode.Webview, root: vscode.Uri): string {
  const uri = (...segments: string[]) =>
    webview.asWebviewUri(vscode.Uri.joinPath(root, ...segments));
  const nonce = crypto.randomBytes(16).toString("hex");
  const csp = [
    "default-src 'none'",
    `connect-src ${webview.cspSource} data: blob:`,
    "style-src 'unsafe-inline'",
    `script-src 'nonce-${nonce}' ${webview.cspSource}`,
    `img-src ${webview.cspSource} data: blob:`,
  ].join("; ");

  return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="Content-Security-Policy" content="${csp}" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>
    html, body, #stage { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: var(--vscode-sideBar-background, #181a1f); }
    #stage { cursor: grab; }
    #stage:active { cursor: grabbing; }
  </style>
</head>
<body
  data-model="${uri("media", "chip_bag.glb")}"
  data-texture="${uri("media", "bag_texture.webp")}"
>
  <div id="stage"></div>
  <script type="importmap" nonce="${nonce}">
    {
      "imports": {
        "three": "${uri("node_modules", "three", "build", "three.module.js")}",
        "three/addons/": "${uri("node_modules", "three", "examples", "jsm")}/"
      }
    }
  </script>
  <script type="module" nonce="${nonce}" src="${uri("webview", "webview.js")}"></script>
</body>
</html>`;
}
