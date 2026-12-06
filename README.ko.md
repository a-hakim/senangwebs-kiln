# SenangWebs Kiln (SWK)

<!-- README translations -->
[English](README.md) | [Bahasa Melayu](README.ms.md) | [Español](README.es.md) | [简体中文](README.zh-CN.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português (Brasil)](README.pt-BR.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [हिन्दी](README.hi.md)
<!-- /README translations -->

> 이 번역은 기계 번역의 도움을 받았습니다. [영문 README](README.md)를 기준으로 참고하세요. 코드 예제와 API 식별자는 원문 그대로 유지됩니다.

3D 모델링 편집자 라이브러리 최소한의 코드로 웹 애플리케이션에서 인터랙티브 3D 모델링 경험을 만듭니다.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE.md)
[![Built with Three.js](https://img.shields.io/badge/Built%20with-Three.js-000000.svg)](https://threejs.org/)
[![Built with SenangStart Icons](https://img.shields.io/badge/Built%20with-SenangStart%20Icons-2563EB.svg)](https://github.com/bookklik-technologies/senangstart-icons)

![SenangWebs Kiln Preview](https://raw.githubusercontent.com/a-hakim/senangwebs-kiln/master/swk_preview.png)

<a id="features"></a>
## 특징

- **19 내장 원시물**: 박스, 구체, 실린더, 코네, 토러스, 플라인, 피라미드, 토러스의 노트, 플라톤 고체, 다각형, 윙, 반 실린더
- ** 텍스트 지원**: 여러 글꼴 (Sans, Serif, Monospace) 을 가진 3D 텍스트
- **Selection System**: 단일 및 다중 선택과 함께 시각적인 윤곽이 있습니다
- ** 변환 제어 **: 스냅으로 번역, 회전 및 확장
- **GROUPING**: 여러 객체를 그룹으로 정리 (호둥이 그룹은 지원되지 않습니다)
- **Undo/Redo**: 50개의 액션 스택을 가진 전체 역사 시스템
- **완전 UI**: 모양, 특성, 윤곽 및 제어 장치의 선택형 패널
- **수출**: GLTF, GLB, STL 및 JSON (save/load) 형식 지원
- ** 쌍방향 카메라 모드**: 전망 및 철문 시각
- **키보드 단축키**: T/R/S 변환 모드에서는 Ctrl+Z/Y 이 경우 undo/redo
- ** 응답자**: 데스크톱 및 모바일 장치에서 작동합니다
- **Customizable**: 광범위한 구성 옵션
- **Lightweight**: ~205KB gzipped 자바스크립트 + ~10KB CSS (생산 빌드)

<a id="installation"></a>
## 설치

<a id="via-cdn-easiest"></a>
### CDN를 통해

```html
<!-- SWK Library (includes Three.js and all dependencies) -->
<link
  rel="stylesheet"
  href="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.css"
/>
<script src="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.js"></script>
```

<a id="via-npm-coming-soon"></a>
### NPM를 통해

```bash
npm install senangwebs-kiln
```

<a id="quick-start"></a>
## 빠른 시작

<a id="method-1-javascript-api-headless-mode"></a>
### 방법 1: 자바스크립트 API (헤더리스 모드)

사용자 정의 UI를 가진 기존 애플리케이션에 통합하기 위해 완벽합니다.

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
### 방법 2: HTML 속성 (완전 UI 모드)

빠른 프로토타입 제작이나 독립적인 3D 모델링 도구에 적합합니다.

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
## 예제

완전한 작업 예제를 위해 `examples/` 폴더를 참조하십시오.

- `js-init.html` - 자바스크립트 API 초기화 (머리 없는 모드)
- `html-init.html` - HTML 속성 초기화 (완전 UI 모드)

<a id="core-concepts"></a>
## 핵심 개념

<a id="shapes"></a>
### 형태

내장된 원시적 또는 3D 텍스트를 생성:

```javascript
const box = editor.addShape("box", { width: 2, height: 2, depth: 2 });
const sphere = editor.addShape("sphere", { radius: 1 });
const text = editor.addShape("text", { text: "Hello", fontSize: 1 });
```

<a id="selection"></a>
### 선택

변환 또는 편집하는 객체를 선택:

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
### 변형

물체를 움직이고 회전하고 확장:

```javascript
// Set transform mode
editor.setTransformMode("translate"); // 'rotate', 'scale'

// Set transform space
editor.setTransformSpace("local"); // or 'world'

// Enable snapping
editor.setSnapUnit(0.5); // Snap to 0.5 units
```

<a id="grouping"></a>
### 그룹화

여러 객체를 정리:

```javascript
// Group selected objects
const group = editor.groupSelected();

// Ungroup
editor.ungroupSelected();

// Check if object is a group
editor.isGroupContainer(object);
```

<a id="history"></a>
### 역사

취소 및 재개 작업:

```javascript
editor.undo();
editor.redo();

// Check availability
if (editor.canUndo()) {
  editor.undo();
}
```

<a id="cleanup"></a>
### 청소

컨테이너를 제거하거나 다른 컨테이너로 교체하기 전에 편집기를 파괴하십시오.
예를 들어 이것은 렌더링을 멈추고, 창과 캔버스 청취자를 제거하고,
Three.js 컨트롤 및 WebGL 리소스를 공개합니다.

```javascript
editor.destroy();
```

<a id="export"></a>
### 수출

산업 표준 형식으로 수출:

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
## 키보드 단축키

- **T** - 번역 모드
- **R** - 회전 모드
- **S** - 스케일 모드
- **Delete/Backspace** - 선택된 객체를 삭제
- **Ctrl+Z** - 취소
- **Ctrl+Y** 또는 ** Ctrl+Shift+Z** - 리도
- **Ctrl+Click** - 다중 선택 (선택에 추가)

<a id="configuration"></a>
## 구성

전체 구성 옵션:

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
## API 참조

전체 API 문서에 대해 [API.md](docs/API.md)를 참조하십시오.

<a id="core-methods"></a>
### 핵심 방법

- `addShape(type, options)` - 모양을 만들어
- `deleteObject(mesh)` - 객체를 삭제
- `duplicateObject(mesh)` - 객체를 복제
- `selectObject(mesh)` - 객체를 선택
- `deselectAll()` - 명확한 선택
- `getSelectedObjects()` - 선택된 객체를 얻으십시오
- `getAllObjects()` - 모든 물체를 현장에 가져와

<a id="transform-methods"></a>
### 방법 을 변화 시키십시오

- `setTransformMode(mode)` - 변환 모드를 설정
- `setTransformSpace(space)` - 설정 변환 공간
- `setSnapUnit(value)` - 설정된 스냅 단위

<a id="group-methods"></a>
### 그룹 방법

- `groupSelected()` - 그룹으로 선택된 객체
- `ungroupSelected()` - 무그룹 선택 그룹
- `isGroupContainer(object)` - 객체가 그룹인지 확인

<a id="history-methods"></a>
### 역사 방법

- `undo()` - 마지막 조치 취소
- `redo()` - 마지막으로 취소된 조치를 재개
- `canUndo()` - 취소할 수 있는지 확인
- `canRedo()` - 리도가 가능한지 확인

<a id="export-methods"></a>
### 수출 방법

- `exportGLTF(options)` - GLTF로 수출
- `exportGLB(options)` - GLB로 수출
- `exportSTL(options)` - STL로 수출
- `exportSelected(format, options)` - 선택된 수출만
- `exportJSON(options)` - JSON (파일 저장) 로 수출 장면
- `importJSON(source)` - JSON (로드 파일) 에서 수입 장면

<a id="camera-methods"></a>
### 카메라 방법

- `setCameraMode(mode)` - 카메라 모드를 설정
- `resetCamera()` - 카메라 위치를 다시 설정

<a id="events"></a>
### 사건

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
## 개발

<a id="build-from-source"></a>
### 근원 에서 건축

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
## 공헌

기증은 환영합니다! 당첨 신청서를 제출할 수 있습니다.

<a id="license"></a>
## 라이센스

MIT 라이선스 - 자세한 내용은 [LICENSE.md](LICENSE.md) 참조

<a id="contributing-1"></a>
## 공헌

기증은 환영합니다! 질문과 요청을 제출할 수 있습니다.
