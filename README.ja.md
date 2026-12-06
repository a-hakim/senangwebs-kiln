# SenangWebs Kiln (SWK)

<!-- README translations -->
[English](README.md) | [Bahasa Melayu](README.ms.md) | [Español](README.es.md) | [简体中文](README.zh-CN.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português (Brasil)](README.pt-BR.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [हिन्दी](README.hi.md)
<!-- /README translations -->

> この翻訳は機械翻訳を利用しています。[英語版 README](README.md) を正式な参照元としてください。コード例と API 識別子は原文のままです。

3Dモデリングエディタライブラリが3d.jsで作られています 3Dモデリングのインタラクティブな体験を Web アプリケーションで最小限のコードで作成します

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE.md)
[![Built with Three.js](https://img.shields.io/badge/Built%20with-Three.js-000000.svg)](https://threejs.org/)
[![Built with SenangStart Icons](https://img.shields.io/badge/Built%20with-SenangStart%20Icons-2563EB.svg)](https://github.com/bookklik-technologies/senangstart-icons)

![SenangWebs Kiln Preview](https://raw.githubusercontent.com/a-hakim/senangwebs-kiln/master/swk_preview.png)

<a id="features"></a>
## 特徴

- **19 内蔵原始物**:箱,球,円筒,コーン,トロス,平面,ピラミッド,トロスノード,プラトニック固体,多角形,ウェッジ,半円筒,半球,屋根,心臓,チューブ
- **Text Support**: 3Dテキストは複数のフォント (Sans, Serif, Monospace)
- **Selection System**: 視覚的概要付きの単一の選択と複数選択
- ** 変換制御**: スナップで翻訳,回転,スケール
- ** 群集**:複数のオブジェクトをグループに組織する (巣組はサポートされていません)
- **Undo/Redo**: 50 つのアクションスタックを持つ完全な履歴システム
- **完全な UI**:形状,性質,ラインナー,制御のためのオプションパネル
- **輸出**:GLTF,GLB,STL,JSON (save/load) フォーマットサポート
- ** 双カメラモード**: 視角と綴り方
- **キーボードショートカット**: T/R/S トランスフォーメーションモードについては,Ctrl+Z/Y について undo/redo
- ** 対応型**: デスクトップおよびモバイルデバイスで動作する
- **Customizable**: 幅広い構成オプション
- **Lightweight**: ~205KB gzipped JavaScript + ~10KB CSS (生産ビルド)

<a id="installation"></a>
## 設置

<a id="via-cdn-easiest"></a>
### CDN (最も簡単)

```html
<!-- SWK Library (includes Three.js and all dependencies) -->
<link
  rel="stylesheet"
  href="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.css"
/>
<script src="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.js"></script>
```

<a id="via-npm-coming-soon"></a>
### NPM経由で (すぐ)

```bash
npm install senangwebs-kiln
```

<a id="quick-start"></a>
## 迅速なスタート

<a id="method-1-javascript-api-headless-mode"></a>
### メソッド 1: JavaScript API (ヘッドレスモード)

カスタム UI で既存のアプリケーションに統合するのに最適です.

```html
<!DOCTYPE html>
<html>
  <head>
    <style>
      #editor {
        width: 100vw;
        height: 100vh;
      }
    </style>
    <link
      rel="stylesheet"
      href="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.css"
    />
  </head>
  <body>
    <div id="editor"></div>

    <!-- Load SWK (includes all Three.js dependencies) -->
    <script src="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.js"></script>

    <script>
      // Initialize editor
      const editor = new SWK('#editor', {
          viewportBackground: '#e2e8f0',
          grid: { show: true },
          camera: {
              mode: 'perspective',
              position: [5, 5, 5]
          }
      });

      // Add shapes
      const box = editor.addShape('box');
      editor.selectObject(box);

      // Listen to events
      editor.on('selectionChanged', (selected) => {
          console.log('Selected:', selected.length, 'objects');
      });

      // Transform controls
      editor.setTransformMode('translate'); // or 'rotate', 'scale'

      // Undo/Redo
      editor.undo();
      editor.redo();

      // Export
      await editor.exportGLTF();
    </script>
  </body>
</html>
```

<a id="method-2-html-attributes-full-ui-mode"></a>
### メソッド 2: HTML アトリブ (フル UI モード)

スピード・プロトタイプや 3Dモデリングツールに最適です

```html
<!DOCTYPE html>
<html>
  <head>
    <link
      rel="stylesheet"
      href="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.css"
    />
  </head>
  <body>
    <!-- Container with HTML attributes -->
    <div
      id="editor"
      data-swk
      data-swk-viewport-background="#e2e8f0"
      data-swk-grid-show="true"
      data-swk-camera-mode="perspective"
      data-swk-camera-position="5,5,5"
      data-swk-ui-enabled="true"
      data-swk-history-enabled="true"
    ></div>

    <!-- Load SWK (includes all Three.js dependencies) -->
    <script src="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.js"></script>

    <script>
      // Auto-initialize on page load
      const editors = SWK.autoInit();
      console.log("Initialized:", editors.length, "editors");
    </script>
  </body>
</html>
```

<a id="examples"></a>
## 例

`examples/`フォルダを参照してください.

- `js-init.html` - JavaScript API初期化 (ヘッドレスモード)
- `html-init.html` - HTML属性初期化 (フル UIモード)

<a id="core-concepts"></a>
## 核心概念

<a id="shapes"></a>
### 形状

組み込みの原始的なテキストまたは3Dテキストを作成します

```javascript
const box = editor.addShape("box", { width: 2, height: 2, depth: 2 });
const sphere = editor.addShape("sphere", { radius: 1 });
const text = editor.addShape("text", { text: "Hello", fontSize: 1 });
```

<a id="selection"></a>
### 選択

変換または編集するオブジェクトを選択します:

```javascript
// Single selection
editor.selectObject(box);

// Multi-selection (Ctrl+Click in UI)
editor.addToSelection(sphere);

// Get selected objects
const selected = editor.getSelectedObjects();

// Deselect all
editor.deselectAll();
```

<a id="transforms"></a>
### 変換

物体を移動,回転,スケールする:

```javascript
// Set transform mode
editor.setTransformMode("translate"); // 'rotate', 'scale'

// Set transform space
editor.setTransformSpace("local"); // or 'world'

// Enable snapping
editor.setSnapUnit(0.5); // Snap to 0.5 units
```

<a id="grouping"></a>
### グループ化

複数のオブジェクトを整理する

```javascript
// Group selected objects
const group = editor.groupSelected();

// Ungroup
editor.ungroupSelected();

// Check if object is a group
editor.isGroupContainer(object);
```

<a id="history"></a>
### 歴史

撤回および再起動のアクション:

```javascript
editor.undo();
editor.redo();

// Check availability
if (editor.canUndo()) {
  editor.undo();
}
```

<a id="cleanup"></a>
### 清掃

エディタを削除するか,別のコンテナに置き換える前に破壊する
その例です レンダリングを停止し 窓とキャンバス聴き台を取り除きます
Three.js コントロールと WebGL リソースをリリースします.

```javascript
editor.destroy();
```

<a id="export"></a>
### 輸出

業界標準形式の輸出:

```javascript
// Export entire scene as GLTF
await editor.exportGLTF();

// Export as binary GLB
await editor.exportGLB();

// Export as STL
await editor.exportSTL();

// Export selected objects only
await editor.exportSelected('gltf');

// Export scene as JSON (save file)
await editor.exportJSON({ filename: 'my-scene' });

// Import scene from JSON (load file)
// From a File object (e.g., from <input type="file">)
const fileInput = document.getElementById('file-input');
fileInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    await editor.importJSON(file);
});

// From a JSON string or object
const saveData = { ... };
await editor.importJSON(saveData);
```

<a id="keyboard-shortcuts"></a>
## キーボードショートカット

- **T** - 翻訳モード
- **R** - 旋回モード
- **S** - スケールモード
- **Delete/Backspace** - 選択されたオブジェクトを削除する
- **Ctrl+Z** - 削除
- **Ctrl+Y** または ** Ctrl+Shift+Z** - リド
- **Ctrl+Click** - 多選 (選択に追加)

<a id="configuration"></a>
## 構成

完全な設定オプション:

```javascript
const editor = new SWK("#editor", {
  // Container & Sizing
  width: "100%",
  height: "100%",

  // Viewport
  viewportBackground: "#e2e8f0",
  outlineColor: "#10b981",

  // Grid
  grid: {
    show: true,
    size: 20,
    divisions: 20,
    centerColor: "#888888",
    linesColor: "#cccccc",
  },

  // Camera
  camera: {
    mode: "perspective", // 'perspective' or 'orthographic'
    fov: 75,
    near: 0.1,
    far: 1000,
    position: [5, 5, 5],
  },

  // Transform
  transform: {
    mode: "translate", // 'translate', 'rotate', 'scale'
    space: "local", // 'local' or 'world'
    snapUnit: 0.1,
  },

  // UI
  ui: {
    enabled: false, // Enable full UI panels
    panels: {
      shapes: true, // Shape creation panel
      properties: true, // Property editor panel
      outliner: true, // Scene hierarchy panel
      controls: true, // Bottom toolbar
    },
  },

  // History
  history: {
    enabled: true,
    maxSize: 50, // Maximum undo stack size
  },

  // Features
  features: {
    grouping: true,
    undo: true,
    export: true,
  },
});
```

<a id="api-reference"></a>
## API参照

[API.md](docs/API.md) を参照してください.

<a id="core-methods"></a>
### 主要方法

- `addShape(type, options)` - 形を作り出す
- `deleteObject(mesh)` - オブジェクトを削除する
- `duplicateObject(mesh)` - オブジェクトを複製する
- `selectObject(mesh)` - 対象を選択する
- `deselectAll()` - 明確な選択
- `getSelectedObjects()` - 選択されたオブジェクトを取得
- `getAllObjects()` - すべてのオブジェクトを現場に

<a id="transform-methods"></a>
### 方法を変える

- `setTransformMode(mode)` - 変換モードを設定する
- `setTransformSpace(space)` - 設定変換空間
- `setSnapUnit(value)` - セットスナップユニット

<a id="group-methods"></a>
### グループメソッド

- `groupSelected()` - グループ選択されたオブジェクト
- `ungroupSelected()` - 未グループ選択されたグループ
- `isGroupContainer(object)` - 対象がグループであるかどうかを確認する

<a id="history-methods"></a>
### 歴史 の 方法

- `undo()` - 最後の行動を取り消す
- `redo()` - 最後の撤回された行動を修正する
- `canUndo()` - キャンセル可能なかどうかを確認する
- `canRedo()` - リニューアルが利用可能かどうかを確認する

<a id="export-methods"></a>
### 輸出方法

- `exportGLTF(options)` - GLTFとして輸出
- `exportGLB(options)` - GLBとして輸出
- `exportSTL(options)` - STLとして輸出する
- `exportSelected(format, options)` - 選択された輸出のみ
- `exportJSON(options)` - JSON (ファイル保存) として輸出シーン
- `importJSON(source)` - JSON (ロードファイル) からインポートシーン

<a id="camera-methods"></a>
### カメラの方法

- `setCameraMode(mode)` - カメラモードを設定する
- `resetCamera()` - カメラの位置をリセットする

<a id="events"></a>
### 出来事

```javascript
editor.on("initialized", () => {});
editor.on("objectAdded", (object) => {});
editor.on("objectRemoved", (object) => {});
editor.on("selectionChanged", (selected, deselected) => {});
editor.on("transformModeChanged", (mode) => {});
editor.on("groupCreated", (group) => {});
editor.on("historyChanged", (data) => {});
editor.on("exportComplete", (data) => {});
```

<a id="development"></a>
## 開発

<a id="build-from-source"></a>
### 源 から 建設 する

```bash
# Install dependencies
npm install

# Development build
npm run build:dev

# Production build
npm run build:prod

# Watch mode
npm run watch
```

<a id="contributing"></a>
## 貢献する

寄付は歓迎です 引き出願書を提出してください.

<a id="license"></a>
## ライセンス

MITライセンス -詳細については[LICENSE.md](LICENSE.md)を参照してください

<a id="contributing-1"></a>
## 貢献する

寄付は歓迎です 問題を提出し,要求を撤回してください.
