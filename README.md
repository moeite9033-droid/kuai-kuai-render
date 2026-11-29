# vscode-kuai-kuai

[![VS Code Marketplace](https://vsmarketplacebadges.dev/version/ZuoRenChen.vscode-kuai-kuai.svg)](https://marketplace.visualstudio.com/items?itemName=ZuoRenChen.vscode-kuai-kuai) [![Open VSX Version](https://img.shields.io/open-vsx/v/ZuoRenChen/vscode-kuai-kuai)](https://open-vsx.org/extension/ZuoRenChen/vscode-kuai-kuai)

VS Code extension interactive display of a 3D 乖乖 (Kuai Kuai) render

![VS Code Kuai Kuai 3D preview](media/vscode_screen_record.gif)

- [3D Render (GIF)](media/demo.gif)
- [3D Render (MP4)](media/demo.mp4)

## Setting

```json
{
  "kuaiKuai.blessingText": "乖乖",
  "kuaiKuai.expiryDate": "20270604 B6"
}
```

## Run / Package

```bash
npm install
npm run compile
# Press F5 in VS Code to launch, or package a .vsix:
npx @vscode/vsce package
```

## Assets & Licensing
Extension source code is licensed under the MIT License (`LICENSE`). Third-party assets retain their respective rights:
- 3D mesh (`media/chip_bag.glb`): *Package Low* by Bowen154 (`https://sketchfab.com/3d-models/package-low-fb44add4533149ab9dc559ec34d1b96c`), licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). Modifications: extracted a single bag mesh from the original scene and replaced its original material/textures with a custom UV texture map.
- UV texture (`media/bag_texture.webp`): Photograph of physical Kuai Kuai (乖乖) packaging. All Kuai Kuai artwork, characters, and trademarks belong to Kuai Kuai Co., Ltd. (乖乖股份有限公司) and are included for personal/non-commercial display only.