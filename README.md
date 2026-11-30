# kuai-kuai-render

[![VS Code Marketplace](https://vsmarketplacebadges.dev/version/ZuoRenChen.vscode-kuai-kuai.svg)](https://marketplace.visualstudio.com/items?itemName=ZuoRenChen.vscode-kuai-kuai) [![Open VSX Version](https://img.shields.io/open-vsx/v/ZuoRenChen/vscode-kuai-kuai)](https://open-vsx.org/extension/ZuoRenChen/vscode-kuai-kuai)

Interactive 3D 乖乖 (Kuai Kuai) render.

|              [Web App](https://zuorenchen.github.io/kuai-kuai-render/)               | [VS Code Extension](https://marketplace.visualstudio.com/items?itemName=ZuoRenChen.vscode-kuai-kuai) & [open vsx](https://open-vsx.org/extension/ZuoRenChen/vscode-kuai-kuai) |
| :----------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
| <img src="docs/web_screen_record.gif" alt="Web Kuai Kuai 3D preview" height="200" /> |                                          <img src="docs/vscode_screen_record.gif" alt="VS Code Kuai Kuai 3D preview" height="200" />                                          |

- [3D Render Demo (GIF)](docs/demo.gif)
- [3D Render Demo (MP4)](docs/demo.mp4)

## Setting

```json
{
  "kuaiKuai.blessingText": "乖乖",
  "kuaiKuai.expiryDate": "20270604"
}
```

## Run / Package

```bash
npm install
npm run compile
# Press F5 in VS Code to launch, or package a .vsix:
npx @vscode/vsce package

# Build and preview the web version locally:
npm run build:web
npx serve dist-web
```

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## Assets & Licensing

Extension source code is licensed under the MIT License (`LICENSE`). Third-party assets retain their respective rights:

- 3D mesh (`media/chip_bag.glb`): _Package Low_ by Bowen154 (`https://sketchfab.com/3d-models/package-low-fb44add4533149ab9dc559ec34d1b96c`), licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). Modifications: extracted a single bag mesh from the original scene and replaced its original material/textures with a custom UV texture map.
- UV texture (`media/bag_texture.webp`): Photograph of physical 乖乖 (Kuai Kuai) packaging. All 乖乖 artwork, characters, and trademarks belong to 乖乖股份有限公司 (Kuai Kuai Co., Ltd.) and are included for personal/non-commercial display only.
