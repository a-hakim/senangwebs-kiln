# SenangWebs Kiln (SWK)

<!-- README translations -->
[English](README.md) | [Bahasa Melayu](README.ms.md) | [Español](README.es.md) | [简体中文](README.zh-CN.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português (Brasil)](README.pt-BR.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [हिन्दी](README.hi.md)
<!-- /README translations -->

> أُنجزت هذه الترجمة بمساعدة الترجمة الآلية. يُرجى الرجوع إلى [ملف README باللغة الإنجليزية](README.md) بوصفه المرجع الأساسي. تبقى أمثلة الشيفرة ومعرّفات API كما هي.

مكتبة محرر نمذجة ثلاثية الأبعاد خفيفة الوزن وقوية بنيت على Three.js. قم بإنشاء تجارب نمذجة ثلاثية الأبعاد التفاعلية في تطبيقات الويب الخاصة بك مع الحد الأدنى من الكود.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE.md)
[![Built with Three.js](https://img.shields.io/badge/Built%20with-Three.js-000000.svg)](https://threejs.org/)
[![Built with SenangStart Icons](https://img.shields.io/badge/Built%20with-SenangStart%20Icons-2563EB.svg)](https://github.com/bookklik-technologies/senangstart-icons)

(![SenangWebs Kiln Preview](https://raw.githubusercontent.com/a-hakim/senangwebs-kiln/master/swk_preview.png))

<a id="features"></a>
## الخصائص

- **19 بدائيات متكاملة **: الصندوق ، الكرة ، الأسطوانة ، القنبلة ، التوروس ، الطائرة ، الهرم ، العقدة التوروسية ، المواد الصلبة البلاتونية
- **Text Support**: نص ثلاثي الأبعاد مع العديد من الخطوط (سانس ، Serif ، Monospace)
- **Selection System**: اختيار واحد ومتعدد مع الخطوط البصرية
- **Transform Controls**: ترجمة، وتدوير، وتوسيع مع التقاط
- **GROUPING**: تنظيم العديد من الأشياء إلى مجموعات (لا يتم دعم المجموعات المتعظمة)
- **Undo/Redo**: نظام التاريخ الكامل مع 50 كومة عمل
- **UI** الكاملة: لوحات اختيارية للأشكال والخصائص والمخطط والتحكمات
- **الصادرات**: GLTF، GLB، STL، و JSON (save/load) دعم الصيغة
- ** وضعيات الكاميرا المزدوجة**: وجهات النظر والحرفية
- **اختصارات لوحة المفاتيح**: T/R/S لطرق التحويل، Ctrl+Z/Y لـ undo/redo
- **Responsive**: يعمل على أجهزة سطح المكتب والجهاز المحمول
- **Customizable**: خيارات تشكيل واسعة النطاق
- **Lightweight**: ~205KB JavaScript gzipped + ~10KB CSS (بناء الإنتاج)

<a id="installation"></a>
## التثبيت

<a id="via-cdn-easiest"></a>
### عبر CDN (الأسهل)

```html
<!-- SWK Library (includes Three.js and all dependencies) -->
<link
  rel="stylesheet"
  href="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.css"
/>
<script src="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.js"></script>
```

<a id="via-npm-coming-soon"></a>
### عبر NPM (سأتي قريبا)

```bash
npm install senangwebs-kiln
```

<a id="quick-start"></a>
## بداية سريعة

<a id="method-1-javascript-api-headless-mode"></a>
### طريقة 1: إيه بي آي جاوا سكريبت (وضع بلا رأس)

مثالية للتكامل في التطبيقات الحالية مع واجهة المستخدم المخصصة.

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
### طريقة 2: صفات HTML (وضع UI كامل)

مثالية لتصميم النماذج الأولية السريعة أو أدوات التصوير ثلاثي الأبعاد المستقلة.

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
## أمثلة

انظر المجلد `examples/` لمعرفة أمثلة عمل كاملة:

- `js-init.html` - تشغيل API JavaScript (وضع بدون رأس)
- `html-init.html` - إعادة تشكيل صفات HTML (وضع UI كامل)

<a id="core-concepts"></a>
## المفاهيم الأساسية

<a id="shapes"></a>
### الأشكال

قم بإنشاء أي نص بدائي أو ثلاثي الأبعاد:

```javascript
const box = editor.addShape("box", { width: 2, height: 2, depth: 2 });
const sphere = editor.addShape("sphere", { radius: 1 });
const text = editor.addShape("text", { text: "Hello", fontSize: 1 });
```

<a id="selection"></a>
### الاختيار

حدد الأشياء لتحويل أو تحريرها:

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
### تحويلات

تحريك، وتدوير، وتوسيع الكائنات:

```javascript
// Set transform mode
editor.setTransformMode("translate"); // 'rotate', 'scale'

// Set transform space
editor.setTransformSpace("local"); // or 'world'

// Enable snapping
editor.setSnapUnit(0.5); // Snap to 0.5 units
```

<a id="grouping"></a>
### المجموعات

تنظيم أشياء متعددة:

```javascript
// Group selected objects
const group = editor.groupSelected();

// Ungroup
editor.ungroupSelected();

// Check if object is a group
editor.isGroupContainer(object);
```

<a id="history"></a>
### التاريخ

الإجراءات القائمة على الإبطال وإعادة الإجراء:

```javascript
editor.undo();
editor.redo();

// Check availability
if (editor.canUndo()) {
  editor.undo();
}
```

<a id="cleanup"></a>
### التنظيف

تدمير المحرر قبل إزالة حاويته أو استبدالها بمحفظة أخرى
في حالة. هذا يتوقف عن تقديم، يزيل المستمعين النافذة والقماش،
إطلاق عناصر التحكم في Three.js وموارد WebGL.

```javascript
editor.destroy();
```

<a id="export"></a>
### الصادرات

التصدير إلى أشكال قياسية للصناعة:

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
## اختصارات لوحة المفاتيح

- **T** - وضع الترجمة
- **R** - وضع الدوران
- **S** - وضع القياس
- **Delete/Backspace** - حذف الأشياء المختارة
- **Ctrl+Z** - إزالة
- **Ctrl+Y** أو ** Ctrl+Shift+Z** - Redo
- **Ctrl+Click** - اختيار متعدد (إضافة إلى اختيار)

<a id="configuration"></a>
## الإعداد

خيارات التكوين الكاملة:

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
## إشارة API

انظر [API.md](docs/API.md) للحصول على وثائق API الكاملة.

<a id="core-methods"></a>
### الأساليب الأساسية

- `addShape(type, options)` - إنشاء شكل
- `deleteObject(mesh)` - حذف كائن
- `duplicateObject(mesh)` - تكرار كائن
- `selectObject(mesh)` - اختيار كائن
- `deselectAll()` - اختيار واضح
- `getSelectedObjects()` - الحصول على الأشياء المختارة
- `getAllObjects()` - احصل على جميع الأشياء في المشهد

<a id="transform-methods"></a>
### تحويل الأساليب

- `setTransformMode(mode)` - وضع التحويل المحدد
- `setTransformSpace(space)` - وضع مساحة تحويل
- `setSnapUnit(value)` - حدد الوحدة المفاجئة

<a id="group-methods"></a>
### طرق المجموعة

- `groupSelected()` - المواد المختارة في مجموعة
- `ungroupSelected()` - مجموعة غير المجموعة المختارة
- `isGroupContainer(object)` - تحقق ما إذا كان الكائن مجموعة

<a id="history-methods"></a>
### أساليب التاريخ

- `undo()` - إلغاء آخر إجراء
- `redo()` - إصلاح آخر إجراء لم يتم إلغائه
- `canUndo()` - تحقق من إمكانية إلغاء العمل
- `canRedo()` - تحقق من إعادة الإصلاح متاحة

<a id="export-methods"></a>
### طرق التصدير

- `exportGLTF(options)` - الصادرات كـ GLTF
- `exportGLB(options)` - الصادرات كـ GLB
- `exportSTL(options)` - الصادرة كـ STL
- `exportSelected(format, options)` - صادرات مختارة فقط
- `exportJSON(options)` - تصدير المشهد ك JSON (ملف حفظ)
- `importJSON(source)` - منظر استيراد من JSON (ملف تحميل)

<a id="camera-methods"></a>
### أساليب الكاميرا

- `setCameraMode(mode)` - ضبط وضع الكاميرا
- `resetCamera()` - إعادة وضع الكاميرا

<a id="events"></a>
### الأحداث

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
## التنمية

<a id="build-from-source"></a>
### بناء من المصدر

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
## المساهمة

المساهمات مرحب بها رجاءً لا تتردد في تقديم طلب السحب

<a id="license"></a>
## الترخيص

ترخيص MIT - انظر [LICENSE.md](LICENSE.md) للتفاصيل

<a id="contributing-1"></a>
## المساهمة

المساهمات مرحب بها من فضلكم لا تترددوا في تقديم المسائل والسحب من طلباتكم
