# SenangWebs Kiln (SWK)

<!-- README translations -->
[English](README.md) | [Bahasa Melayu](README.ms.md) | [Español](README.es.md) | [简体中文](README.zh-CN.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português (Brasil)](README.pt-BR.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [हिन्दी](README.hi.md)
<!-- /README translations -->

> Diese Übersetzung wurde maschinell unterstützt. Das [englische README](README.md) ist die maßgebliche Referenz. Codebeispiele und API-Bezeichner bleiben unverändert.

Eine leichte, leistungsstarke 3D-Modellierungs-Editor-Bibliothek auf Three.js erbaut. Erstellen Sie interaktive 3D-Modellierungserlebnisse in Ihren Webanwendungen mit minimalem Code.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE.md)
[![Built with Three.js](https://img.shields.io/badge/Built%20with-Three.js-000000.svg)](https://threejs.org/)
[![Built with SenangStart Icons](https://img.shields.io/badge/Built%20with-SenangStart%20Icons-2563EB.svg)](https://github.com/bookklik-technologies/senangstart-icons)

![SenangWebs Kiln Preview](https://raw.githubusercontent.com/a-hakim/senangwebs-kiln/master/swk_preview.png)

<a id="features"></a>
## Eigenschaften

- **19 Eingebaute Primitiven**: Kiste, Kugel, Zylinder, Scharnier, Torus, Flugzeug, Pyramide, Torusknoten, platonische Feststoffe, Polygon, Wick, Halbzylinder, Halbkugel, Dach, Herz und Rohr
- **Text Support**: 3D-Text mit mehreren Schriften (Sans, Serif, Monospace)
- **Selektionssystem**: Ein- und mehrfach ausgewählt mit visueller Beschreibung
- **Transform Controls**: Übersetzen, drehen und skalieren mit Schnappen
- **Gruppierung**: Organisieren Sie mehrere Objekte in Gruppen (Nestgruppen werden nicht unterstützt)
- **Undo/Redo**: Vollständiges Historisystem mit 50 Aktionsstack
- ** Vollständige UI**: Optionelle Platten für Formen, Eigenschaften, Umrisse und Steuerungen
- **Exporte**: GLTF, GLB, STL und JSON (save/load) Formatunterstützung
- **Duale Kameramodelle**: Perspektive und orthographische Ansichten
- **Schaltflächen**: T/R/S für Transformmodus Ctrl+Z/Y für undo/redo
- **Responsive**: Arbeitet auf Desktop- und Mobilgeräten
- **Customizable**: Umfangreiche Konfigurationsmöglichkeiten
- **Lightweight**: ~205KB gzipped JavaScript + ~10KB CSS (Produktionsbuild)

## Installation

<a id="via-cdn-easiest"></a>
### Über CDN (einfachster)

```html
<!-- SWK Library (includes Three.js and all dependencies) -->
<link
  rel="stylesheet"
  href="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.css"
/>
<script src="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.js"></script>
```

<a id="via-npm-coming-soon"></a>
### Über NPM (in Kürze)

```bash
npm install senangwebs-kiln
```

<a id="quick-start"></a>
## Ein schneller Start

<a id="method-1-javascript-api-headless-mode"></a>
### Methode 1: JavaScript API (Headless-Modus)

Perfekt für die Integration in bestehende Anwendungen mit benutzerdefinierter Benutzeroberfläche.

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
### Methode 2: HTML-Attribute (Full UI-Modus)

Perfekt für schnelle Prototypen oder eigenständige 3D-Modellierungswerkzeuge.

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
## Beispiele

Siehe den Ordner `examples/` für vollständige Arbeitsbeispiele:

- `js-init.html` - JavaScript-API-Initialisierung
- `html-init.html` - HTML-Attribute-Initialisierung (vollständiger Benutzeroberfläche)

<a id="core-concepts"></a>
## Kernkonzepte

<a id="shapes"></a>
### Formen

Erstellen Sie einen integrierten primitiven oder 3D-Text:

```javascript
const box = editor.addShape("box", { width: 2, height: 2, depth: 2 });
const sphere = editor.addShape("sphere", { radius: 1 });
const text = editor.addShape("text", { text: "Hello", fontSize: 1 });
```

<a id="selection"></a>
### Auswahl

Wählen Sie Objekte aus, um zu transformieren oder zu bearbeiten:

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
### Transformationen

Bewegung, Drehung und Skalierung von Objekten:

```javascript
// Set transform mode
editor.setTransformMode("translate"); // 'rotate', 'scale'

// Set transform space
editor.setTransformSpace("local"); // or 'world'

// Enable snapping
editor.setSnapUnit(0.5); // Snap to 0.5 units
```

<a id="grouping"></a>
### Gruppierung

Organisieren Sie mehrere Objekte:

```javascript
// Group selected objects
const group = editor.groupSelected();

// Ungroup
editor.ungroupSelected();

// Check if object is a group
editor.isGroupContainer(object);
```

<a id="history"></a>
### Die Geschichte

Entfernen und Wiederaufnehmen:

```javascript
editor.undo();
editor.redo();

// Check availability
if (editor.canUndo()) {
  editor.undo();
}
```

<a id="cleanup"></a>
### Reinigung

Vernichten Sie einen Editor, bevor Sie seinen Behälter entfernen oder ihn durch einen anderen ersetzen
In diesem Fall. Dies beendet das Rendering, entfernt Fenster und Leinwand Hörer, und
Freisetzung von Three.js-Steuerungen und WebGL-Ressourcen.

```javascript
editor.destroy();
```

<a id="export"></a>
### Exporte

Export in Industrie-Standardformate:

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
## Schaltflächen

- **T** - Übersetzungsmodus
- **R** - Drehmodus
- **S** - Skalierungsmodus
- **Delete/Backspace** - Ausgewählte Objekte löschen
- **ZCtrl+Z** - Vernichtung
- **Ctrl+Y** oder ** Ctrl+Shift+Z** - Redo
- **Ctrl+Click** - Mehrfach auswählen (zu Auswahl hinzufügen)

<a id="configuration"></a>
## Konfiguration

Vollständige Konfigurationsoptionen:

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
## Referenz der API

Siehe [API.md](docs/API.md) für die vollständige API-Dokumentation.

<a id="core-methods"></a>
### Kernmethoden

- `addShape(type, options)` - Erstellen Sie eine Form
- `deleteObject(mesh)` - Löschen Sie ein Objekt
- `duplicateObject(mesh)` - Duplizieren eines Objekts
- `selectObject(mesh)` - Wählen Sie ein Objekt aus
- `deselectAll()` - klare Auswahl
- `getSelectedObjects()` - Erhalten Sie ausgewählte Objekte
- `getAllObjects()` - Alle Gegenstände in die Szene bringen

<a id="transform-methods"></a>
### Methoden zu verändern

- `setTransformMode(mode)` - Setzen des Transformmodus
- `setTransformSpace(space)` - Set-Transformraum
- `setSnapUnit(value)` - Einheit für die Einstellung

<a id="group-methods"></a>
### Gruppenmethoden

- `groupSelected()` - Gruppen ausgewählte Objekte
- `ungroupSelected()` - Ungruppe ausgewählte Gruppe
- `isGroupContainer(object)` - Prüfen Sie, ob das Objekt eine Gruppe ist

<a id="history-methods"></a>
### Die Methoden der Geschichte

- `undo()` - Zurückweisung der letzten Maßnahme
- `redo()` - Erledigung der letzten aufgehobenen Aktion
- `canUndo()` - Überprüfen Sie, ob der Abruf verfügbar ist
- `canRedo()` - Überprüfen Sie, ob Wiederherstellung verfügbar ist

<a id="export-methods"></a>
### Methoden der Export

- `exportGLTF(options)` - Export als GLTF
- `exportGLB(options)` - Export als GLB
- `exportSTL(options)` - Export als STL
- `exportSelected(format, options)` - Export nur ausgewählt
- `exportJSON(options)` - Export-Szene als JSON (Speicherdatei)
- `importJSON(source)` - Import-Szene aus JSON (Ladedatei)

<a id="camera-methods"></a>
### Kamera-Verfahren

- `setCameraMode(mode)` - Kamera-Modus eingestellt
- `resetCamera()` - Wiederherstellung der Position der Kamera

<a id="events"></a>
### Ereignisse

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
## Entwicklung

<a id="build-from-source"></a>
### Bauen Sie von der Quelle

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
## Mitwirkung

Beiträge sind willkommen! Bitte fühlen Sie sich frei, einen Rücktrittsantrag einzureichen.

<a id="license"></a>
## Lizenz

MIT-Lizenz - siehe [LICENSE.md](LICENSE.md) für Einzelheiten

<a id="contributing-1"></a>
## Mitwirkung

Beiträge sind willkommen! Bitte fühlen Sie sich frei, Fragen einzureichen und Anfragen abzuziehen.
