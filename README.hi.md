# SenangWebs Kiln (SWK)

<!-- README translations -->
[English](README.md) | [Bahasa Melayu](README.ms.md) | [Español](README.es.md) | [简体中文](README.zh-CN.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português (Brasil)](README.pt-BR.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [हिन्दी](README.hi.md)
<!-- /README translations -->

> यह अनुवाद मशीन की सहायता से किया गया है। [अंग्रेज़ी README](README.md) को मुख्य संदर्भ मानें। कोड के उदाहरण और API पहचानकर्ता मूल रूप में रखे गए हैं।

तीन.जेएस पर निर्मित एक हल्के, शक्तिशाली 3 डी मॉडलिंग संपादक पुस्तकालय। न्यूनतम कोड के साथ अपने वेब अनुप्रयोगों में इंटरैक्टिव 3D मॉडलिंग अनुभव बनाएं।

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE.md)
[![Built with Three.js](https://img.shields.io/badge/Built%20with-Three.js-000000.svg)](https://threejs.org/)
[![Built with SenangStart Icons](https://img.shields.io/badge/Built%20with-SenangStart%20Icons-2563EB.svg)](https://github.com/bookklik-technologies/senangstart-icons)

![SenangWebs Kiln Preview](https://raw.githubusercontent.com/a-hakim/senangwebs-kiln/master/swk_preview.png)

<a id="features"></a>
## विशेषताएं

- **19 अंतर्निहित आदिम वस्तुएं**: बॉक्स, गोला, सिलेंडर, शंकु, टॉरस, प्लेन, पिरामिड, टोरस नोड, प्लैटोनिक ठोस पदार्थ, बहुभुज, वेज, आधा सिलेंडर , आधा गोला, छत, दिल और ट्यूब
- **Text Support**: कई फ़ॉन्ट (सैन, सेरिफ़, मोनोस्पेस) के साथ 3 डी पाठ
- **Selection System**: दृश्य रूपरेखा के साथ एकल और बहु-विकल्प
- **Transform Controls**: स्नैपिंग के साथ अनुवाद, घुमाव और स्केल करें
- **Grouping**: कई वस्तुओं को समूहों में व्यवस्थित करें (निस्ट किए गए समूहों का समर्थन नहीं किया जाता है)
- **Undo/Redo**: 50 एक्शन स्टैक के साथ पूर्ण इतिहास प्रणाली
- **पूर्ण UI**: आकार, गुणों, रेखांकन और नियंत्रण के लिए वैकल्पिक पैनल
- **निर्यात**: GLTF, GLB, STL और JSON (save/load) प्रारूप सहायता
- **Dual Camera Modes**: परिप्रेक्ष्य और वर्तनी दृश्य
- **कीबोर्ड शॉर्टकट**: T/R/S परिवर्तन मोड के लिए, Ctrl+Z/Y के लिए undo/redo
- **Responsive**: डेस्कटॉप और मोबाइल उपकरणों पर काम करता है
- **Customizable**: व्यापक विन्यास विकल्प
- **Lightweight**: ~205KB gzipped जावास्क्रिप्ट + ~10KB सीएसएस (उत्पादन निर्माण)

<a id="installation"></a>
## स्थापना

<a id="via-cdn-easiest"></a>
### CDN के माध्यम से (सबसे आसान)

```html
<!-- SWK Library (includes Three.js and all dependencies) -->
<link
  rel="stylesheet"
  href="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.css"
/>
<script src="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.js"></script>
```

<a id="via-npm-coming-soon"></a>
### एनपीएम के माध्यम से (जल्द ही आ रहा है)

```bash
npm install senangwebs-kiln
```

<a id="quick-start"></a>
## शीघ्र प्रारंभ

<a id="method-1-javascript-api-headless-mode"></a>
### विधि 1: जावास्क्रिप्ट एपीआई (हेडलेस मोड)

कस्टम UI के साथ मौजूदा अनुप्रयोगों में एकीकृत करने के लिए एकदम सही।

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
### विधि 2: HTML गुण (पूर्ण UI मोड)

त्वरित प्रोटोटाइप या स्टैंडअलोन 3D मॉडलिंग उपकरण के लिए एकदम सही।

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
## उदाहरण

पूर्ण कार्य उदाहरणों के लिए `examples/` फ़ोल्डर देखेंः

- `js-init.html` - जावास्क्रिप्ट एपीआई आरंभ (हेडलेस मोड)
- `html-init.html` - HTML गुण आरंभिकरण (पूर्ण UI मोड)

<a id="core-concepts"></a>
## मूल अवधारणाएँ

<a id="shapes"></a>
### आकार

किसी भी अंतर्निहित आदिम या 3D पाठ बनाएंः

```javascript
const box = editor.addShape("box", { width: 2, height: 2, depth: 2 });
const sphere = editor.addShape("sphere", { radius: 1 });
const text = editor.addShape("text", { text: "Hello", fontSize: 1 });
```

<a id="selection"></a>
### चयन

परिवर्तित या संपादित करने के लिए वस्तुओं का चयन करेंः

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
### परिवर्तन

वस्तुओं को स्थानांतरित करें, घुमाएं और मापेंः

```javascript
// Set transform mode
editor.setTransformMode("translate"); // 'rotate', 'scale'

// Set transform space
editor.setTransformSpace("local"); // or 'world'

// Enable snapping
editor.setSnapUnit(0.5); // Snap to 0.5 units
```

<a id="grouping"></a>
### समूह

कई वस्तुओं को व्यवस्थित करेंः

```javascript
// Group selected objects
const group = editor.groupSelected();

// Ungroup
editor.ungroupSelected();

// Check if object is a group
editor.isGroupContainer(object);
```

<a id="history"></a>
### इतिहास

निरस्त और पुनरावर्तन क्रियाएँः

```javascript
editor.undo();
editor.redo();

// Check availability
if (editor.canUndo()) {
  editor.undo();
}
```

<a id="cleanup"></a>
### सफाई

किसी संपादक को उसके कंटेनर को हटाने या उसे दूसरे से बदलने से पहले नष्ट कर दें
उदाहरण। यह रेंडर करना बंद कर देता है, खिड़की और कैनवास श्रोताओं को हटा देता है, और
Three.js नियंत्रण और WebGL संसाधनों को जारी करता है।

```javascript
editor.destroy();
```

<a id="export"></a>
### निर्यात

उद्योग मानक प्रारूपों में निर्यातः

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
## कीबोर्ड शॉर्टकट

- **T** - अनुवाद मोड
- **R** - घूर्णन मोड
- **S** - स्केल मोड
- **Delete/Backspace** - चयनित वस्तुओं को हटाएं
- **Ctrl+Z** - निरस्त
- **Ctrl+Y** या ** Ctrl+Shift+Z** - Redo
- **Ctrl+Click** - बहु चयन (सेलेक्शन में जोड़ें)

<a id="configuration"></a>
## विन्यास

पूर्ण विन्यास विकल्पः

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
## एपीआई संदर्भ

पूर्ण एपीआई प्रलेखन के लिए [API.md](docs/API.md) देखें।

<a id="core-methods"></a>
### मुख्य पद्धति

- `addShape(type, options)` - एक आकार बनाएं
- `deleteObject(mesh)` - किसी वस्तु को हटाना
- `duplicateObject(mesh)` - किसी वस्तु को दोहराएं
- `selectObject(mesh)` - वस्तु का चयन करें
- `deselectAll()` - स्पष्ट चयन
- `getSelectedObjects()` - चयनित वस्तुओं प्राप्त करें
- `getAllObjects()` - सभी वस्तुओं को दृश्य में ले

<a id="transform-methods"></a>
### विधियों का परिवर्तन

- `setTransformMode(mode)` - परिवर्तन मोड सेट करें
- `setTransformSpace(space)` - सेट ट्रांसफॉर्म स्पेस
- `setSnapUnit(value)` - सेट स्नैप यूनिट

<a id="group-methods"></a>
### समूह पद्धति

- `groupSelected()` - समूह चयनित वस्तुएं
- `ungroupSelected()` - अनग्रुप चयनित समूह
- `isGroupContainer(object)` - जांचें कि क्या वस्तु समूह है

<a id="history-methods"></a>
### इतिहास के तरीके

- `undo()` - अंतिम कार्रवाई रद्द
- `redo()` - अंतिम निरस्त कार्रवाई को पूरा करना
- `canUndo()` - जांचें कि क्या रद्द करना उपलब्ध है
- `canRedo()` - जांचें कि क्या redo उपलब्ध है

<a id="export-methods"></a>
### निर्यात की विधि

- `exportGLTF(options)` - GLTF के रूप में निर्यात
- `exportGLB(options)` - GLB के रूप में निर्यात
- `exportSTL(options)` - STL के रूप में निर्यात
- `exportSelected(format, options)` - केवल चयनित निर्यात
- `exportJSON(options)` - JSON के रूप में निर्यात दृश्य (फ़ाइल सहेजें)
- `importJSON(source)` - JSON (लोड फ़ाइल) से आयात दृश्य

<a id="camera-methods"></a>
### कैमरा विधि

- `setCameraMode(mode)` - कैमरा मोड सेट करें
- `resetCamera()` - कैमरे की स्थिति रीसेट करें

<a id="events"></a>
### घटनाएँ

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
## विकास

<a id="build-from-source"></a>
### स्रोत से निर्माण करें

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
## योगदान

योगदान का स्वागत है! कृपया एक ड्रॉप अनुरोध प्रस्तुत करने के लिए स्वतंत्र महसूस करें।

<a id="license"></a>
## लाइसेंस

MIT लाइसेंस - विवरण के लिए [LICENSE.md](LICENSE.md) देखें

<a id="contributing-1"></a>
## योगदान

योगदान का स्वागत है! कृपया प्रश्न प्रस्तुत करने और अनुरोधों को वापस लेने के लिए स्वतंत्र महसूस करें।
