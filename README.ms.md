# SenangWebs Kiln (SWK)

<!-- README translations -->
[English](README.md) | [Bahasa Melayu](README.ms.md) | [Español](README.es.md) | [简体中文](README.zh-CN.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português (Brasil)](README.pt-BR.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [हिन्दी](README.hi.md)
<!-- /README translations -->

> Terjemahan ini dibantu mesin. Rujuk [README bahasa Inggeris](README.md) sebagai sumber rujukan utama. Contoh kod dan pengecam API dikekalkan seperti asal.

Pustaka editor pemodelan 3D yang ringan dan kuat dibina di Three.js. Buat pengalaman pemodelan 3D interaktif dalam aplikasi web anda dengan kod minimum.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE.md)
[![Built with Three.js](https://img.shields.io/badge/Built%20with-Three.js-000000.svg)](https://threejs.org/)
[![Built with SenangStart Icons](https://img.shields.io/badge/Built%20with-SenangStart%20Icons-2563EB.svg)](https://github.com/bookklik-technologies/senangstart-icons)

![SenangWebs Kiln Preview](https://raw.githubusercontent.com/a-hakim/senangwebs-kiln/master/swk_preview.png)

<a id="features"></a>
## ciri-ciri

- **19 Dibina-in Primitives**: Kotak, Sphere, Silinder, Cone, Torus, Plane, Piramid, Knot Torus, Platonic Solids, Polygon, Wedge, Setengah Silinder, Setengah Sphere, Bulat, Hati, dan Tiub
- **Text Support**: teks 3D dengan pelbagai fon (Sans, Serif, Monospace)
- **Selection System**: Satu dan pelbagai pilihan dengan garis besar visual
- **Transform Controls**: Terjemahkan, putar, dan skala dengan snapping
- **Grouping**: Mengatur pelbagai objek ke dalam kumpulan (kelompok berbangkit tidak disokong)
- **Undo/Redo**: Sistem sejarah penuh dengan 50 kumpulan tindakan
- **Complete UI**: Panel pilihan untuk bentuk, sifat, garis besar dan kawalan
- **Eksport**: GLTF, GLB, STL, dan JSON (save/load) sokongan format
- **Mod Kamera Dual**: Pandangan perspektif dan ortografi
- **Pendekatan papan kekunci**: T/R/S untuk mod transformasi, Ctrl+Z/Y untuk undo/redo
- **Responsive**: Bekerja pada peranti desktop dan mudah alih
- **Customizable**: Pilihan konfigurasi yang luas
- **Lightweight**: ~205KB gzipped JavaScript + ~10KB CSS (bentuk pengeluaran)

<a id="installation"></a>
## Pemasangan

<a id="via-cdn-easiest"></a>
### Melalui CDN (Sederhana)

```html
<!-- SWK Library (includes Three.js and all dependencies) -->
<link
  rel="stylesheet"
  href="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.css"
/>
<script src="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.js"></script>
```

<a id="via-npm-coming-soon"></a>
### Melalui NPM (Kemari Segera)

```bash
npm install senangwebs-kiln
```

<a id="quick-start"></a>
## Permulaan Cepat

<a id="method-1-javascript-api-headless-mode"></a>
### Kaedah 1: API JavaScript (Modus Tanpa Kepala)

Sempurna untuk mengintegrasikan ke dalam aplikasi sedia ada dengan UI tersuai.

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
### Kaedah 2: Atribut HTML (Modus UI penuh)

Sempurna untuk membuat prototaip pantas atau alat pemodelan 3D bebas.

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
## Contoh

Lihat folder `examples/` untuk contoh kerja lengkap:

- `js-init.html` - JavaScript API inisialisasi (modus tanpa kepala)
- `html-init.html` - Inisialisasi atribut HTML (mode UI penuh)

<a id="core-concepts"></a>
## Konsep Utama

<a id="shapes"></a>
### Bentuk

Buat sebarang teks primitif atau 3D terbina dalam:

```javascript
const box = editor.addShape("box", { width: 2, height: 2, depth: 2 });
const sphere = editor.addShape("sphere", { radius: 1 });
const text = editor.addShape("text", { text: "Hello", fontSize: 1 });
```

<a id="selection"></a>
### Pilihan

Pilih objek untuk diubah atau diedit:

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
### Transformasi

Pindahkan, putar, dan skala objek:

```javascript
// Set transform mode
editor.setTransformMode("translate"); // 'rotate', 'scale'

// Set transform space
editor.setTransformSpace("local"); // or 'world'

// Enable snapping
editor.setSnapUnit(0.5); // Snap to 0.5 units
```

<a id="grouping"></a>
### Kumpulan

Mengatur pelbagai objek:

```javascript
// Group selected objects
const group = editor.groupSelected();

// Ungroup
editor.ungroupSelected();

// Check if object is a group
editor.isGroupContainer(object);
```

<a id="history"></a>
### Sejarah

Tindakan membatalkan dan melakukan semula:

```javascript
editor.undo();
editor.redo();

// Check availability
if (editor.canUndo()) {
  editor.undo();
}
```

<a id="cleanup"></a>
### Pembersihan

Membinasakan editor sebelum mengeluarkan bekasnya atau menggantikannya dengan yang lain
contoh. Ini menghentikan penggambaran, mengeluarkan penonton tingkap dan kanvas, dan
melepaskan kawalan Three.js dan sumber WebGL.

```javascript
editor.destroy();
```

<a id="export"></a>
### Eksport

Eksport ke format standard industri:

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
## Pendekatan papan kekunci

- **T** - Mod Penerjemah
- **R** - Mod berputar
- **S** - Mod skala
- **Delete/Backspace** - Hapus objek yang dipilih
- **Ctrl+Z** - Undo
- **Ctrl+Y** atau ** Ctrl+Shift+Z** - Redo
- **Ctrl+Click** - Multi-select (tambah ke pilihan)

<a id="configuration"></a>
## Konfigurasi

Pilihan konfigurasi penuh:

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
## Referensi API

Lihat [API.md](docs/API.md) untuk dokumentasi API lengkap.

<a id="core-methods"></a>
### Kaedah Utama

- `addShape(type, options)` - Buat bentuk
- `deleteObject(mesh)` - Hapus objek
- `duplicateObject(mesh)` - Meniru objek
- `selectObject(mesh)` - Pilih objek
- `deselectAll()` - Pilihan yang jelas
- `getSelectedObjects()` - Dapatkan objek yang dipilih
- `getAllObjects()` - Dapatkan semua objek di tempat kejadian

<a id="transform-methods"></a>
### Mengubah Kaedah

- `setTransformMode(mode)` - Set mod transformasi
- `setTransformSpace(space)` - Set ruang transformasi
- `setSnapUnit(value)` - Set unit snap

<a id="group-methods"></a>
### Kaedah Kumpulan

- `groupSelected()` - Objek yang dipilih dalam kumpulan
- `ungroupSelected()` - Kumpulan yang dipilih
- `isGroupContainer(object)` - Periksa sama ada objek adalah kumpulan

<a id="history-methods"></a>
### Kaedah Sejarah

- `undo()` - Tindakan terakhir dibatalkan
- `redo()` - Membuat tindakan terakhir yang tidak dilakukan
- `canUndo()` - Periksa jika membatalkan tersedia
- `canRedo()` - Periksa sama ada redo tersedia

<a id="export-methods"></a>
### Kaedah eksport

- `exportGLTF(options)` - Eksport sebagai GLTF
- `exportGLB(options)` - Eksport sebagai GLB
- `exportSTL(options)` - Eksport sebagai STL
- `exportSelected(format, options)` - Eksport yang dipilih sahaja
- `exportJSON(options)` - Eksport adegan sebagai JSON (memastikan fail)
- `importJSON(source)` - Import adegan dari JSON (fail muat)

<a id="camera-methods"></a>
### Kaedah Kamera

- `setCameraMode(mode)` - Set mod kamera
- `resetCamera()` - Set semula kedudukan kamera

<a id="events"></a>
### Acara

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
## Pembangunan

<a id="build-from-source"></a>
### Membina dari Sumber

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
## Mempunyai sumbangan

Sumbangan dialu-alukan! Sila bebaskan untuk menghantar Permintaan Putar.

<a id="license"></a>
## Lesen

Lisensi MIT - lihat [LICENSE.md](LICENSE.md) untuk butiran

<a id="contributing-1"></a>
## Mempunyai sumbangan

Sumbangan dialu-alukan! Sila bebas menghantar isu dan menarik permintaan.
