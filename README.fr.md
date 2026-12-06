# SenangWebs Kiln (SWK)

<!-- README translations -->
[English](README.md) | [Bahasa Melayu](README.ms.md) | [Español](README.es.md) | [简体中文](README.zh-CN.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português (Brasil)](README.pt-BR.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [हिन्दी](README.hi.md)
<!-- /README translations -->

> Cette traduction a été réalisée avec une assistance automatique. Le [README en anglais](README.md) fait référence. Les exemples de code et les identifiants de l’API sont conservés tels quels.

Une bibliothèque d'éditeurs de modélisation 3D légère et puissante construite sur Three.js. Créez des expériences de modélisation 3D interactives dans vos applications Web avec un code minimal.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE.md)
[![Built with Three.js](https://img.shields.io/badge/Built%20with-Three.js-000000.svg)](https://threejs.org/)
[![Built with SenangStart Icons](https://img.shields.io/badge/Built%20with-SenangStart%20Icons-2563EB.svg)](https://github.com/bookklik-technologies/senangstart-icons)

![SenangWebs Kiln Preview](https://raw.githubusercontent.com/a-hakim/senangwebs-kiln/master/swk_preview.png)

<a id="features"></a>
## Caractéristiques

- **19 Primitifs intégrés **: Boîte, sphère, cylindre, cône, torus, plan, pyramide, nœud de torus, solides platoniques, polygone, branche, demi-cylindre, demi-sphère, toit, cœur et tube
- **Text Support**: texte 3D avec plusieurs polices (Sans, Serif, Monospace)
- Système de sélection ****: Sélection unique et multi-sélection avec contour visuel
- **Transform Controls**: traduire, faire tourner et étalonner avec le snapping
- **Grouping**: Organiser plusieurs objets en groupes (les groupes nés ne sont pas pris en charge)
- **Undo/Redo**: système d'historique complet avec 50 piles d'action
- **Complet UI**: panneaux optionnels pour les formes, les propriétés, le contour et les commandes
- **Export**: GLTF, GLB, STL et JSON (save/loadL'aide au format
- **Modes de caméra doubles**: vue en perspective et orthographique
- **Retours courts de clavier**: T/R/S pour les modes de transformation, Ctrl+Z/Y pour undo/redo
- **Responsive**: Fonctionne sur les appareils de bureau et mobiles
- **Customizable**: Options de configuration étendues
- **Lightweight**: ~205KB JavaScript gzipé + ~10KB CSS (construction de production)

## Installation

<a id="via-cdn-easiest"></a>
### Par CDN (le plus facile)

```html
<!-- SWK Library (includes Three.js and all dependencies) -->
<link
  rel="stylesheet"
  href="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.css"
/>
<script src="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.js"></script>
```

<a id="via-npm-coming-soon"></a>
### Par le biais de NPM (à venir bientôt)

```bash
npm install senangwebs-kiln
```

<a id="quick-start"></a>
## Un début rapide

<a id="method-1-javascript-api-headless-mode"></a>
### Météo 1: API JavaScript (mode sans tête)

Parfait pour l'intégration dans les applications existantes avec UI personnalisé.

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
### Méthode 2: Attributs HTML (Mode de l'interface utilisateur complète)

Parfait pour des prototypes rapides ou des outils de modélisation 3D indépendants.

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
## Exemples

Voir le dossier `examples/` pour des exemples de travail complets:

- `js-init.html` - Initialisation de l'API JavaScript (mode sans tête)
- `html-init.html` - Initialisation des attributs HTML (mode d'interface utilisateur complet)

<a id="core-concepts"></a>
## Concepts fondamentaux

<a id="shapes"></a>
### Les formes

Créer un texte primitif ou 3D intégré:

```javascript
const box = editor.addShape("box", { width: 2, height: 2, depth: 2 });
const sphere = editor.addShape("sphere", { radius: 1 });
const text = editor.addShape("text", { text: "Hello", fontSize: 1 });
```

<a id="selection"></a>
### Sélection

Sélectionnez des objets à transformer ou à modifier:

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
### Transformations

Les objets sont déplacés, tournés et étalonnés:

```javascript
// Set transform mode
editor.setTransformMode("translate"); // 'rotate', 'scale'

// Set transform space
editor.setTransformSpace("local"); // or 'world'

// Enable snapping
editor.setSnapUnit(0.5); // Snap to 0.5 units
```

<a id="grouping"></a>
### Groupement

Organiser plusieurs objets:

```javascript
// Group selected objects
const group = editor.groupSelected();

// Ungroup
editor.ungroupSelected();

// Check if object is a group
editor.isGroupContainer(object);
```

<a id="history"></a>
### L'histoire

Actions de suppression et de réinitialisation:

```javascript
editor.undo();
editor.redo();

// Check availability
if (editor.canUndo()) {
  editor.undo();
}
```

<a id="cleanup"></a>
### Le nettoyage

Détruire un éditeur avant de retirer son conteneur ou de le remplacer par un autre
l'exemple. Cela arrête de rendre, enlève les auditeurs de fenêtre et de toile, et
libère les contrôles Three.js et les ressources WebGL.

```javascript
editor.destroy();
```

### Export

Export dans des formats conformes aux normes de l'industrie:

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
## Retours courts de clavier

- **T** - Mode de traduction
- **R** - Mode de rotation
- **S** - Mode d'échelle
- **Delete/Backspace** - Supprimer les objets sélectionnés
- **Ctrl+Z** - Défaut
- **Ctrl+Y** ou ** Ctrl+Shift+Z** - Redo
- **Ctrl+Click** - Multi-sélection (ajouter à la sélection)

## Configuration

Options de configuration complètes:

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
## Référence de l'API

Voir [API.md](docs/API.md) pour la documentation complète de l'API.

<a id="core-methods"></a>
### Méthodes de base

- `addShape(type, options)` - Créer une forme
- `deleteObject(mesh)` - Supprimer un objet
- `duplicateObject(mesh)` - Dupliquer un objet
- `selectObject(mesh)` - Sélectionnez un objet
- `deselectAll()` - Sélection claire
- `getSelectedObjects()` - Obtenir des objets sélectionnés
- `getAllObjects()` - Mettez tous les objets sur la scène

<a id="transform-methods"></a>
### Les méthodes de transformation

- `setTransformMode(mode)` - Mode de transformation réglé
- `setTransformSpace(space)` - Espace de transformation réglé
- `setSnapUnit(value)` - Définition de l'unité d'accélération

<a id="group-methods"></a>
### Les méthodes de groupe

- `groupSelected()` - Objets sélectionnés par groupe
- `ungroupSelected()` - Groupe non groupé sélectionné
- `isGroupContainer(object)` - Vérifiez si l'objet est un groupe

<a id="history-methods"></a>
### Les méthodes de l'histoire

- `undo()` - Annulation de la dernière action
- `redo()` - Rédemption de la dernière action annulée
- `canUndo()` - Vérifiez si l'annulation est disponible
- `canRedo()` - Vérifiez si le redémarrage est disponible

<a id="export-methods"></a>
### Méthodes d'exportation

- `exportGLTF(options)` - Export en tant que GLTF
- `exportGLB(options)` - Export en GLB
- `exportSTL(options)` - Export en tant que LST
- `exportSelected(format, options)` - Export uniquement sélectionné
- `exportJSON(options)` - Exporter la scène sous forme de JSON (enregistrement du fichier)
- `importJSON(source)` - Scène d'importation à partir de JSON (fichier de chargement)

<a id="camera-methods"></a>
### Les méthodes de la caméra

- `setCameraMode(mode)` - Mode de caméra réglé
- `resetCamera()` - Réinitialisation de la position de la caméra

<a id="events"></a>
### Les événements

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
## Développement

<a id="build-from-source"></a>
### Construisez à partir de la source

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
## Contribution

Les contributions sont les bienvenues ! S'il vous plaît, n'hésitez pas à soumettre une demande de retrait.

<a id="license"></a>
## La licence

Licence MIT - voir [LICENSE.md](LICENSE.md) pour plus de détails

<a id="contributing-1"></a>
## Contribution

Les contributions sont les bienvenues ! S'il vous plaît, n'hésitez pas à soumettre des questions et à retirer les demandes.
