# SenangWebs Kiln (SWK)

<!-- README translations -->
[English](README.md) | [Bahasa Melayu](README.ms.md) | [Español](README.es.md) | [简体中文](README.zh-CN.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português (Brasil)](README.pt-BR.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [हिन्दी](README.hi.md)
<!-- /README translations -->

> 本译文由机器辅助翻译。[英文 README](README.md) 是权威参考。代码示例和 API 标识符保持原样。

一个轻量级,强大的3D模型编辑器库, 在您的网络应用程序中创建互动3D建模体验,

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE.md)
[![Built with Three.js](https://img.shields.io/badge/Built%20with-Three.js-000000.svg)](https://threejs.org/)
[![Built with SenangStart Icons](https://img.shields.io/badge/Built%20with-SenangStart%20Icons-2563EB.svg)](https://github.com/bookklik-technologies/senangstart-icons)

![SenangWebs Kiln Preview](https://raw.githubusercontent.com/a-hakim/senangwebs-kiln/master/swk_preview.png)

<a id="features"></a>
## 特性

- **19 嵌入式原始材料**:盒子,球体,圆柱,角座,金,平面,金字塔,金节点,柏拉图固体,多边形,子,半圆柱,半球体,屋顶,心脏和管道
- **文字支持**:有多种字体的3D文本 (Sans,Serif,Monospace)
- **选择系统**:单独和多次选择,有视觉概述
- **转换控制**翻译,旋转,并用快速缩放
- ** 组分**:将多个对象组织成组 (不支持嵌套组)
- **Undo/Redo**:有50个动作堆的完整历史系统
- ** 完整的UI**:可选的形状,特性,轮和控制面板
- **出口**:GLTF,GLB,STL和JSON (save/load) 格式支持
- **双摄像机模式**:视角和拼写视图
- **键盘快捷方式**: T/R/S 在转换模式中,Ctrl+Z/Y 对于 undo/redo
- **响应性**:在桌面和移动设备上工作
- ** 可定制**:广泛的配置选项
- **Lightweight**: ~205KB gzipped JavaScript + ~10KB CSS (生产构建)

<a id="installation"></a>
## 安装

<a id="via-cdn-easiest"></a>
### 通过CDN (最简单)

```html
<!-- SWK Library (includes Three.js and all dependencies) -->
<link
  rel="stylesheet"
  href="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.css"
/>
<script src="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.js"></script>
```

<a id="via-npm-coming-soon"></a>
### 通过NPM (即将到来)

```bash
npm install senangwebs-kiln
```

<a id="quick-start"></a>
## 快速开始

<a id="method-1-javascript-api-headless-mode"></a>
### 方法1:JavaScript API (无头模式)

非常适合集成到现有应用程序中.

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
### 方法2:HTML属性 (全 UI模式)

非常适合快速的原型或独立的3D建模工具.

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
## 举例

查看`examples/`文件,以提供完整的工作例子:

- `js-init.html` - JavaScript API启动 (无头模式)
- `html-init.html` - HTML属性初始化 (完整的UI模式)

<a id="core-concepts"></a>
## 核心概念

<a id="shapes"></a>
### 形状

创建任何内置的原始或3D文本:

```javascript
const box = editor.addShape("box", { width: 2, height: 2, depth: 2 });
const sphere = editor.addShape("sphere", { radius: 1 });
const text = editor.addShape("text", { text: "Hello", fontSize: 1 });
```

<a id="selection"></a>
### 选择

选择转换或编辑的对象:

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
### 转变

移动,旋转和扩展物体:

```javascript
// Set transform mode
editor.setTransformMode("translate"); // 'rotate', 'scale'

// Set transform space
editor.setTransformSpace("local"); // or 'world'

// Enable snapping
editor.setSnapUnit(0.5); // Snap to 0.5 units
```

<a id="grouping"></a>
### 集成

组织多个对象:

```javascript
// Group selected objects
const group = editor.groupSelected();

// Ungroup
editor.ungroupSelected();

// Check if object is a group
editor.isGroupContainer(object);
```

<a id="history"></a>
### 历史

撤销和重复操作:

```javascript
editor.undo();
editor.redo();

// Check availability
if (editor.canUndo()) {
  editor.undo();
}
```

<a id="cleanup"></a>
### 清洁

在移除其容器或替换它之前,摧毁一个编辑器
在本文中, 这就停止染,删除窗户和帆布听者,
释放了三.js控制器和WebGL资源.

```javascript
editor.destroy();
```

<a id="export"></a>
### 出口

对行业标准格式的出口:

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
## 键盘快捷方式

- **T** - 翻译模式
- **R** - 旋转模式
- **S** - 尺度模式
- **Delete/Backspace** - 删除选定的对象
- **Ctrl+Z** - 无效
- **Ctrl+Y** 或 **Ctrl+Shift+Z** - 车.
- **按点击** - 多选择 (添加到选择)

<a id="configuration"></a>
## 配置

完整的配置选项:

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
## 标准指标

查看[API.md](docs/API.md)的完整API文档.

<a id="core-methods"></a>
### 主要方法

- `addShape(type, options)` - 创建一个形状
- `deleteObject(mesh)` - 删除对象
- `duplicateObject(mesh)` - 复制对象
- `selectObject(mesh)` - 选择一个对象
- `deselectAll()` - 清晰的选择
- `getSelectedObjects()` - 获取选定的对象
- `getAllObjects()` - 让所有物体进入现场

<a id="transform-methods"></a>
### 改变方法

- `setTransformMode(mode)` - 设置转换模式
- `setTransformSpace(space)` - 设置转换空间
- `setSnapUnit(value)` - 设置快速单位

<a id="group-methods"></a>
### 团体方法

- `groupSelected()` - 组选的对象
- `ungroupSelected()` - 未组选的组
- `isGroupContainer(object)` - 检查对象是否是一个组

<a id="history-methods"></a>
### 历史方法

- `undo()` - 终止最后一项行动
- `redo()` - 完成最后一次无效行动
- `canUndo()` - 检查是否可撤销
- `canRedo()` - 检查是否可重复

<a id="export-methods"></a>
### 出口方法

- `exportGLTF(options)` - 作为GLTF出口
- `exportGLB(options)` - 作为GLB出口
- `exportSTL(options)` - 作为STL出口
- `exportSelected(format, options)` - 仅选出口
- `exportJSON(options)` - 作为JSON (保存文件) 输出场景
- `importJSON(source)` - 从 JSON (载荷文件) 导入场景

<a id="camera-methods"></a>
### 摄像机方法

- `setCameraMode(mode)` - 设置摄像头模式
- `resetCamera()` - 重置摄像头位置

<a id="events"></a>
### 事件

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
## 发展

<a id="build-from-source"></a>
### 从源头开始建设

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
## 贡献

捐款是受欢迎的! 请请随时提交撤销请求.

<a id="license"></a>
## 许可证

详细见MIT许可证 - [LICENSE.md](LICENSE.md)

<a id="contributing-1"></a>
## 贡献

捐款是受欢迎的! 您可以随时提交问题和提取请求.
