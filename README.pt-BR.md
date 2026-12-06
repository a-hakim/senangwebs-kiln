# SenangWebs Kiln (SWK)

<!-- README translations -->
[English](README.md) | [Bahasa Melayu](README.ms.md) | [Español](README.es.md) | [简体中文](README.zh-CN.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português (Brasil)](README.pt-BR.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [हिन्दी](README.hi.md)
<!-- /README translations -->

> Esta tradução foi feita com auxílio de tradução automática. O [README em inglês](README.md) é a referência principal. Os exemplos de código e os identificadores da API foram mantidos sem alterações.

Uma biblioteca de editor de modelagem 3D leve e poderosa construída em Three.js. Crie experiências de modelagem 3D interativas em suas aplicações web com código mínimo.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE.md)
[![Built with Three.js](https://img.shields.io/badge/Built%20with-Three.js-000000.svg)](https://threejs.org/)
[![Built with SenangStart Icons](https://img.shields.io/badge/Built%20with-SenangStart%20Icons-2563EB.svg)](https://github.com/bookklik-technologies/senangstart-icons)

![SenangWebs Kiln Preview](https://raw.githubusercontent.com/a-hakim/senangwebs-kiln/master/swk_preview.png)

<a id="features"></a>
## Características

- **19 Primitivos incorporados **: Caixa, Esfera, cilindro, cone, tório, plano, pirâmide, nó de tório, sólidos platônicos, polígono, cunha, meio cilindro, metade esfera, telhado, coração e tubo
- **Text Support**: texto 3D com várias fontes (Sans, Serif, Monospace)
- **Selection System**: Seleção única e múltipla com contorno visual
- **Transform Controls**: Traduzir, girar e escalar com snapping
- **Grouping**: Organizar múltiplos objetos em grupos (grupos aninhados não são suportados)
- **Undo/Redo**: Sistema completo de histórico com 50 pilhas de ação
- **Complete UI**: Painéis opcionais para formas, propriedades, contornos e controles
- **Exportação**: GLTF, GLB, STL e JSON (save/load) apoio ao formato
- **Módos de câmera dupla**: visualizações de perspectiva e ortografia
- **Cortareta de teclado**: T/R/S para os modos de transformação, Ctrl+Z/Y para undo/redo
- **Responsive**: Funciona em dispositivos de desktop e móveis
- **Customizable**: Opções de configuração amplas
- **Lightweight**: ~205KB JavaScript gzip + ~10KB CSS (construção de produção)

<a id="installation"></a>
## Instalação

<a id="via-cdn-easiest"></a>
### Via CDN (mais fácil)

```html
<!-- SWK Library (includes Three.js and all dependencies) -->
<link
  rel="stylesheet"
  href="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.css"
/>
<script src="https://unpkg.com/senangwebs-kiln@latest/dist/swk.min.js"></script>
```

<a id="via-npm-coming-soon"></a>
### Via NPM (Vindo em breve)

```bash
npm install senangwebs-kiln
```

<a id="quick-start"></a>
## Começo rápido

<a id="method-1-javascript-api-headless-mode"></a>
### Método 1: API JavaScript (modo sem cabeça)

Perfeito para integrar em aplicações existentes com UI personalizado.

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
### Método 2: Atributos HTML (Modo de interfaz completa)

Perfeito para prototipagem rápida ou ferramentas de modelagem 3D independentes.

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
## Exemplos

Consulte a pasta `examples/` para exemplos completos de trabalho:

- `js-init.html` - inicialização da API JavaScript (modo sem cabeça)
- `html-init.html` - Inicialização de atributos HTML (modo UI completo)

<a id="core-concepts"></a>
## Conceptos fundamentais

<a id="shapes"></a>
### Formas

Criar qualquer texto primitivo ou 3D incorporado:

```javascript
const box = editor.addShape("box", { width: 2, height: 2, depth: 2 });
const sphere = editor.addShape("sphere", { radius: 1 });
const text = editor.addShape("text", { text: "Hello", fontSize: 1 });
```

<a id="selection"></a>
### Seleção

Selecionar objetos para transformar ou editar:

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
### Transformações

Mover, girar e escalar objetos:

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

Organizar múltiplos objetos:

```javascript
// Group selected objects
const group = editor.groupSelected();

// Ungroup
editor.ungroupSelected();

// Check if object is a group
editor.isGroupContainer(object);
```

<a id="history"></a>
### História

Ações de anulação e reformulação:

```javascript
editor.undo();
editor.redo();

// Check availability
if (editor.canUndo()) {
  editor.undo();
}
```

<a id="cleanup"></a>
### Limpeza

Destruir um editor antes de remover seu recipiente ou substituí-lo por outro
O caso. Isto deixa de render, remove os ouvintes de janela e tela, e
libera controles Three.js e recursos WebGL.

```javascript
editor.destroy();
```

<a id="export"></a>
### Exportação

Exportação para formatos padrão industrial:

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
## Cortareta de teclado

- **T** - Modo de tradução
- **R** - Modo de rotação
- **S** - Modo de escala
- **Delete/Backspace** - Eliminar objetos selecionados
- **Ctrl+Z** - Anulação
- **Ctrl+Y** ou ** Ctrl+Shift+Z** - Redo
- **Ctrl+Click** - Multi-seleção (adicionar à seleção)

<a id="configuration"></a>
## Configuração

Opções de configuração completas:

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
## Referência de API

Ver [API.md](docs/API.md) para a documentação completa da API.

<a id="core-methods"></a>
### Métodos essenciais

- `addShape(type, options)` - Criar uma forma
- `deleteObject(mesh)` - Eliminar um objeto
- `duplicateObject(mesh)` - Duplicar um objeto
- `selectObject(mesh)` - Selecionar um objeto
- `deselectAll()` - Seleção clara
- `getSelectedObjects()` - Obter objetos selecionados
- `getAllObjects()` - Coloque todos os objetos na cena

<a id="transform-methods"></a>
### Métodos de transformação

- `setTransformMode(mode)` - Configuração de modo de transformação
- `setTransformSpace(space)` - Espaço de transformação definido
- `setSnapUnit(value)` - Estabelecimento da unidade snap

<a id="group-methods"></a>
### Métodos de grupo

- `groupSelected()` - Objetos selecionados em grupo
- `ungroupSelected()` - Grupo selecionado de grupo não associado
- `isGroupContainer(object)` - Verifique se o objeto é um grupo

<a id="history-methods"></a>
### Métodos de História

- `undo()` - Anulação da última ação
- `redo()` - Redo da última ação anulada
- `canUndo()` - Verifique se o cancelamento está disponível
- `canRedo()` - Verifique se o redo está disponível

<a id="export-methods"></a>
### Métodos de exportação

- `exportGLTF(options)` - Exportação como GLTF
- `exportGLB(options)` - Exportação em GLB
- `exportSTL(options)` - Exportação como STL
- `exportSelected(format, options)` - Exportação apenas selecionada
- `exportJSON(options)` - Exportação de cena como JSON (salvar arquivo)
- `importJSON(source)` - Importar cena a partir de JSON (arquivo de carga)

<a id="camera-methods"></a>
### Métodos de câmera

- `setCameraMode(mode)` - Configuração do modo de câmera
- `resetCamera()` - Reiniciar a posição da câmera

<a id="events"></a>
### Eventos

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
## Desenvolvimento

<a id="build-from-source"></a>
### Construir a partir da Fonte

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
## Contribuição

As contribuições são bem-vindas! Por favor, sinta-se à vontade para apresentar um pedido de retirada.

<a id="license"></a>
## Licença

Licença MIT - ver [LICENSE.md](LICENSE.md) para mais informações

<a id="contributing-1"></a>
## Contribuição

As contribuições são bem-vindas! Sentem-se à vontade para enviar questões e retirar pedidos.
