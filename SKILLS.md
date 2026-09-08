---
name: senangwebs-kiln
description: Interactive 3D modeling editor built on Three.js with shapes, text, transforms, grouping, selection, undo/redo, and export.
version: 1.0.3
package: senangwebs-kiln
---

# SenangWebs Kiln (SWK)

## Quick Reference

- **Purpose**: Browser-based 3D modeling editor with 19 primitives, 3D text, transforms, grouping, and multi-format export
- **Browser bundle**: `dist/swk.min.js` with styles in `dist/swk.min.css`
- **Types**: TypeScript declarations are bundled at types/swk.d.ts
- **Dependencies**: `@bookklik/senangstart-icons`, `three`
- **Scripts**: `npm run dev`, `npm run build`, `npm run watch`, `npm run clean`
- **Lifecycle**: call `editor.destroy()` before removing or replacing an editor

## Workflow

Start in `C:\wamp64\www\sw-libraries\senangwebs-kiln`. Read `README.md`, `package.json`, and touched source files. Match existing patterns. **This is a canvas/WebGL library - the primary surface must be nonblank and interactive after changes.**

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

// Auto-init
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
```
