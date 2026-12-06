# SenangWebs Kiln (SWK)

<!-- README translations -->
[English](README.md) | [Bahasa Melayu](README.ms.md) | [Español](README.es.md) | [简体中文](README.zh-CN.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português (Brasil)](README.pt-BR.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [हिन्दी](README.hi.md)
<!-- /README translations -->

> Esta traducción se ha realizado con ayuda de traducción automática. El [README en inglés](README.md) es la fuente de referencia. Los ejemplos de código y los identificadores de la API se conservan sin cambios.

Una biblioteca de editores de modelado 3D ligera y poderosa construida en Three.js. Crea experiencias de modelado 3D interactivo en tus aplicaciones web con un código mínimo.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE.md)
[![Built with Three.js](https://img.shields.io/badge/Built%20with-Three.js-000000.svg)](https://threejs.org/)
[![Built with SenangStart Icons](https://img.shields.io/badge/Built%20with-SenangStart%20Icons-2563EB.svg)](https://github.com/bookklik-technologies/senangstart-icons)

![SenangWebs Kiln Preview](https://raw.githubusercontent.com/a-hakim/senangwebs-kiln/master/swk_preview.png)

<a id="features"></a>
## Características

- **19 Primitivos incorporados **: caja, esfera, cilindro, cono, toro, plano, pirámide, nodo de toro, sólidos platónicos, polígono, cuña, medio cilindro, medio esfera, techo, corazón y tubo
- **Text Support**: texto 3D con varias fuentes (Sans, Serif, Monospace)
- Sistema de selección ****: Selección única y múltiple con contorno visual
- **Transform Controls**: Traducir, girar y escalar con el snapping
- **Grouping**: Organizar múltiples objetos en grupos (grupos anidados no se admiten)
- **Undo/Redo**: Sistema de historial completo con 50 acciones
- **Completos UI**: paneles opcionales para formas, propiedades, contornos y controles
- **Exportación**: GLTF, GLB, STL y JSON (save/load) de apoyo al formato
- **Modos de cámara dual**: vistas perspectivas y ortográficas
- **Acortes de teclado**: T/R/S para los modos de transformación, Ctrl+Z/Y para undo/redo
- **Responsive**: Funciona en dispositivos de escritorio y móviles
- **Customizable**: Opciones de configuración amplias
- **Lightweight**: ~205KB gzip JavaScript + ~10KB CSS (construcción de producción)

<a id="installation"></a>
## Instalación

<a id="via-cdn-easiest"></a>
### Mediante CDN (más fácil)

```html
<!-- SWK Library (includes Three.js and all dependencies) -->
<link
  rel="stylesheet"
  href="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.css"
/>
<script src="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.js"></script>
```

<a id="via-npm-coming-soon"></a>
### Por medio de NPM (en breve)

```bash
npm install senangwebs-kiln
```

<a id="quick-start"></a>
## Un comienzo rápido

<a id="method-1-javascript-api-headless-mode"></a>
### Método 1: API de JavaScript (modo sin cabeza)

Perfecto para integrarse en aplicaciones existentes con UI personalizado.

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
### Método 2: Atributos de HTML (modo de interfaz de usuario completo)

Perfecto para prototipos rápidos o herramientas de modelado 3D independientes.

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
## Ejemplos

Consulte la carpeta `examples/` para ejemplos completos de trabajo:

- `js-init.html` - inicialización de API JavaScript (modo sin cabeza)
- `html-init.html` - inicialización de los atributos HTML (modo de interfaz de usuario completo)

<a id="core-concepts"></a>
## Principales conceptos

<a id="shapes"></a>
### Las formas

Crear cualquier texto primitivo o 3D incorporado:

```javascript
const box = editor.addShape("box", { width: 2, height: 2, depth: 2 });
const sphere = editor.addShape("sphere", { radius: 1 });
const text = editor.addShape("text", { text: "Hello", fontSize: 1 });
```

<a id="selection"></a>
### Selección

Seleccione objetos para transformar o editar:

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
### Transformaciones

Mover, girar y escalar objetos:

```javascript
// Set transform mode
editor.setTransformMode("translate"); // 'rotate', 'scale'

// Set transform space
editor.setTransformSpace("local"); // or 'world'

// Enable snapping
editor.setSnapUnit(0.5); // Snap to 0.5 units
```

<a id="grouping"></a>
### Grupos

Organizar múltiples objetos:

```javascript
// Group selected objects
const group = editor.groupSelected();

// Ungroup
editor.ungroupSelected();

// Check if object is a group
editor.isGroupContainer(object);
```

<a id="history"></a>
### La historia

Acciones de anulación y reaprobación:

```javascript
editor.undo();
editor.redo();

// Check availability
if (editor.canUndo()) {
  editor.undo();
}
```

<a id="cleanup"></a>
### La limpieza

Destruye un editor antes de quitar su contenedor o reemplazarlo por otro
En el caso de la Comisión. Esto deja de renderizar, elimina los oyentes de ventanas y lienzos, y
libera los controles de Three.js y los recursos WebGL.

```javascript
editor.destroy();
```

<a id="export"></a>
### Exportación

Exportación a formatos estándar de la industria:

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
## Acortes de teclado

- **T** - Modo de traducción
- **R** - Modo de rotación
- **S** - Modo de escala
- **Delete/Backspace** - Eliminar los objetos seleccionados
- **Ctrl+Z** - Inducido
- **Ctrl+Y** o ** Ctrl+Shift+Z** - Redo
- **Ctrl+Click** - Multi-selección (agrega a la selección)

<a id="configuration"></a>
## Configuración

Opciones de configuración completas:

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
## Referencia de la API

Consulte [API.md](docs/API.md) para la documentación completa de la API.

<a id="core-methods"></a>
### Métodos fundamentales

- `addShape(type, options)` - Crea una forma
- `deleteObject(mesh)` - Eliminar un objeto
- `duplicateObject(mesh)` - Duplicar un objeto
- `selectObject(mesh)` - Seleccione un objeto
- `deselectAll()` - Selección clara
- `getSelectedObjects()` - Obtenga objetos seleccionados
- `getAllObjects()` - Pon todos los objetos en escena

<a id="transform-methods"></a>
### Transformar los métodos

- `setTransformMode(mode)` - Configurar el modo de transformación
- `setTransformSpace(space)` - Espacio de transformación fijado
- `setSnapUnit(value)` - Unidad instantánea establecida

<a id="group-methods"></a>
### Métodos de grupo

- `groupSelected()` - Objetos seleccionados en grupo
- `ungroupSelected()` - Grupo seleccionado para grupos no colectivos
- `isGroupContainer(object)` - Compruebe si el objeto es un grupo

<a id="history-methods"></a>
### Métodos de historia

- `undo()` - Anulación de la última acción
- `redo()` - Redo de la última acción cancelada
- `canUndo()` - Compruebe si está disponible el cancelado
- `canRedo()` - Compruebe si está disponible el rediseño

<a id="export-methods"></a>
### Métodos de exportación

- `exportGLTF(options)` - Exportación como GLTF
- `exportGLB(options)` - Exportación en GLB
- `exportSTL(options)` - Exportación como LST
- `exportSelected(format, options)` - Exportación seleccionada solamente
- `exportJSON(options)` - Exportar la escena como JSON (salvar archivo)
- `importJSON(source)` - Importar escena de JSON (archivo de carga)

<a id="camera-methods"></a>
### Métodos de la cámara

- `setCameraMode(mode)` - Configuración de cámara
- `resetCamera()` - Reinicio de la posición de la cámara

<a id="events"></a>
### Los acontecimientos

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
## Desarrollo

<a id="build-from-source"></a>
### Construye desde la fuente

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
## Contribución

¡Las contribuciones son bienvenidas! Por favor, siéntase libre de presentar una solicitud de retirada.

<a id="license"></a>
## Licencia

Licencia MIT - ver [LICENSE.md](LICENSE.md) para más detalles

<a id="contributing-1"></a>
## Contribución

¡Las contribuciones son bienvenidas! Por favor, siéntase libre de enviar preguntas y retirar solicitudes.
