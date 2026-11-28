---
name: senangwebs-kiln
description: Interactive 3D modeling editor built on Three.js with shapes, text, transforms, grouping, selection, undo/redo, and export.
version: 1.0.4
package: senangwebs-kiln
---

# SenangWebs Kiln (SWK)

## Quick Reference

- **Purpose**: Browser-based 3D modeling editor with 19 primitives, 3D text, transforms, grouping, and multi-format export
- **Entry**: `src/js/swk.js` → `dist/swk.min.js` (main/browser), `dist/swk.min.css`
- **Global**: `SWK`
- **Types**: `types/swk.d.ts`
- **Dependencies**: `@bookklik/senangstart-icons`, `three`
- **Scripts**: `npm run dev`, `npm run build`, `npm run build:dev`, `npm run build:prod`, `npm run watch`, `npm run clean`, `npm test`, `npm run prepack`

## Workflow

Work from the repository root. Read `README.md`, `package.json`, and the source files you will touch before editing. Match existing patterns and the `swk-` CSS prefix. **This is a canvas/WebGL library - the primary surface must be nonblank and interactive after changes.**

## HTML Data Attributes

`SWK.autoInit()` initializes every `[data-swk]` container. Options map from kebab-case attributes through the dataset table in `src/js/utils/Helpers.js` (for example `data-swk-grid-center-color` → `grid.centerColor`).

| Attribute | Option |
|---|---|
| `data-swk` | Editor container flag |
| `data-swk-width`, `data-swk-height` | `width`, `height` |
| `data-swk-viewport-background` | `viewportBackground` |
| `data-swk-outline-color`, `data-swk-outline-thickness` | `outlineColor`, `outlineThickness` |
| `data-swk-grid-show`, `-grid-size`, `-grid-divisions`, `-grid-center-color`, `-grid-lines-color` | `grid.*` |
| `data-swk-camera-mode`, `-camera-fov`, `-camera-near`, `-camera-far`, `-camera-position` | `camera.*` |
| `data-swk-transform-mode`, `-transform-space`, `-transform-snap-unit` | `transform.*` |
| `data-swk-ui-enabled`, `-ui-panels-shapes`, `-ui-panels-properties`, `-ui-panels-outliner`, `-ui-panels-controls` | `ui.*` |
| `data-swk-features-grouping`, `-features-undo`, `-features-export` | `features.*` |
| `data-swk-history-enabled`, `-history-max-size` | `history.*` |

## JavaScript API

```js
const swk = new SWK(container, options)

// Object creation
swk.addShape('box' | 'sphere' | 'cylinder' | 'cone' | 'torus' | 'plane' |
  'pyramid' | 'torusknot' | 'dodecahedron' | 'icosahedron' | 'octahedron' |
  'tetrahedron' | 'polygon' | 'wedge' | 'halfcylinder' | 'halfsphere' |
  'roof' | 'heart' | 'tube' | 'text', options)

// Selection & transforms
swk.selectObject(id)
swk.deselectAll()
swk.deleteObject(id)
swk.setTransformMode('translate' | 'rotate' | 'scale')
swk.groupSelected()
swk.ungroupSelected()

// History
swk.undo()
swk.redo()          // 50-action stack

// Camera
swk.setCameraMode('perspective' | 'orthographic')

// Export/Import
swk.exportGLTF()
swk.exportGLB()
swk.exportSTL()
swk.exportJSON()
swk.importJSON(data)

// Lifecycle
swk.destroy()       // call before removing or replacing an editor
SWK.autoInit()
```

### Events
`initialized`, `objectAdded`, `objectRemoved`, `selectionChanged`, `historyChanged`, `exportComplete`

## Focus Areas

- Three.js scene, camera (PerspectiveCamera/OrthographicCamera), renderer lifecycle
- TransformControls for translate/rotate/scale with snap-to-grid
- Object selection with outlining (EffectComposer or custom)
- Group/ungroup: parent-child hierarchy in Three.js
- Undo/redo: snapshot or command pattern, 50-action limit
- Export: GLTFExporter, STLExporter
- Keyboard shortcuts: T (translate), R (rotate), S (scale), Ctrl+Z/Y, Delete
- Visual verification required - renderer must produce visible output

## Implementation Guidance

- Preserve backward compatibility for all method names, event names, and export formats
- Store DOM and Three.js event callbacks once so `destroy()` can remove the exact registered function
- Dispose controls, listeners, animation frames, and WebGL resources in lifecycle changes
- Always verify the 3D canvas renders correctly after changes
- Icon integration via senangstart-icons
- Large scenes: test performance with 50+ objects

## Validation

```bash
npm run build
npm run dev      # webpack serve for visual verification
npm run clean    # clean dist/ before rebuild
npm test         # node tests/verify.cjs
```

Ask the user before running any unit tests, including scripts that run them, unless they have already allowed it in this session.
