/**
 * SenangWebs Kiln regression suite (node).
 *
 * Runs first-party source modules through Babel module conversion with a
 * minimal DOM/FileReader adapter and exercises real behavior: scene
 * integrity, security, export/import, history, selection, and lifecycle.
 *
 * Run with: npm test
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const REPO = path.resolve(__dirname, '..');
const repoRequire = require('module').createRequire(path.join(REPO, 'package.json'));
const babel = repoRequire('@babel/core');
const THREE = repoRequire('three');

const cache = new Map();

global.THREE = THREE;
global.window = { removeEventListener() {} };
global.FileReader = class {
  readAsArrayBuffer(blob) { blob.arrayBuffer().then(v => { this.result = v; this.onloadend && this.onloadend({ target: this }); }); }
  readAsDataURL(blob) { blob.arrayBuffer().then(v => { this.result = 'data:' + blob.type + ';base64,' + Buffer.from(v).toString('base64'); this.onloadend && this.onloadend({ target: this }); }); }
  readAsText(blob) { blob.text().then(v => { this.result = v; this.onloadend && this.onloadend({ target: this }); }); }
};
window.FileReader = global.FileReader;
global.document = {
  readyState: 'loading',
  addEventListener() {},
  querySelector: () => null,
  querySelectorAll: () => [],
  activeElement: null,
  createElement: tag => new FakeElement(tag)
};

class FakeElement {
  constructor(tag) {
    this.tagName = String(tag).toUpperCase();
    this.children = [];
    this.style = {};
    this.classList = {
      _s: new Set(),
      add(...c) { c.forEach(x => this._s.add(x)); },
      remove(...c) { c.forEach(x => this._s.delete(x)); },
      contains(c) { return this._s.has(c); }
    };
    this._html = '';
    this._text = '';
  }
  setAttribute(k, v) { this['_attr_' + k] = v; }
  getAttribute(k) { return this['_attr_' + k]; }
  click() {}
  appendChild(c) { this.children.push(c); return c; }
  addEventListener() {}
  set innerHTML(v) { this._html = v; this.children = []; }
  get innerHTML() { return this._html + this.children.map(c => c.outerHTML).join(''); }
  set textContent(v) { this._text = String(v); }
  get textContent() { return this._text; }
  get outerHTML() { return `<${this.tagName.toLowerCase()}>${this.innerHTML}</${this.tagName.toLowerCase()}>`; }
}

function load(file) {
  file = path.resolve(file);
  if (cache.has(file)) return cache.get(file).exports;
  const mod = { exports: {} };
  cache.set(file, mod);
  if (file.endsWith('.json')) {
    mod.exports = JSON.parse(fs.readFileSync(file, 'utf8'));
    return mod.exports;
  }
  const src = fs.readFileSync(file, 'utf8');
  const code = babel.transformSync(src, {
    configFile: false, babelrc: false,
    plugins: [repoRequire.resolve('@babel/plugin-transform-modules-commonjs')]
  }).code;
  function req(id) {
    if (id.startsWith('@bookklik/')) return {};
    if (id.startsWith('.')) return load(path.resolve(path.dirname(file), id));
    if (id.startsWith('three/examples/')) return load(repoRequire.resolve(id));
    return repoRequire(id);
  }
  vm.runInThisContext('(function(require,module,exports){' + code + '\n})', { filename: file })(req, mod, mod.exports);
  return mod.exports;
}

const SWK = load(path.join(REPO, 'src/js/swk.js')).default;
const Config = load(path.join(REPO, 'src/js/core/Config.js')).default;
const Scene = load(path.join(REPO, 'src/js/core/Scene.js')).default;
const Factory = load(path.join(REPO, 'src/js/shapes/ShapeFactory.js')).default;
const Group = load(path.join(REPO, 'src/js/grouping/GroupManager.js')).default;
const Selection = load(path.join(REPO, 'src/js/selection/SelectionManager.js')).default;
const History = load(path.join(REPO, 'src/js/history/HistoryManager.js')).default;
const State = load(path.join(REPO, 'src/js/history/StateCapture.js')).default;
const Exporter = load(path.join(REPO, 'src/js/export/ExportManager.js')).default;
const OutlinerPanel = load(path.join(REPO, 'src/js/ui/OutlinerPanel.js')).default;
const PropertyPanel = load(path.join(REPO, 'src/js/ui/PropertyPanel.js')).default;
const Helpers = load(path.join(REPO, 'src/js/utils/Helpers.js'));

THREE.GLTFExporter = load(repoRequire.resolve('three/examples/jsm/exporters/GLTFExporter.js')).GLTFExporter;
THREE.STLExporter = load(repoRequire.resolve('three/examples/jsm/exporters/STLExporter.js')).STLExporter;

const downloaded = [];
global.URL.createObjectURL = blob => { downloaded.push(blob); return 'blob:test'; };
global.URL.revokeObjectURL = () => {};
global.File = class {};

function editor() {
  const e = Object.create(SWK.prototype);
  e.events = {};
  e.destroyed = false;
  e.config = new Config({ container: {}, grid: { show: false } });
  e.objects = []; e.groups = []; e.selectedObjects = []; e.selectedObject = null;
  e.sceneManager = new Scene(e.config);
  e.shapeFactory = new Factory(e.config);
  e.selectionManager = new Selection(e);
  e.groupManager = new Group(e.sceneManager.getScene(), e, e.config);
  e.outliner = { clearAllOutlines() {}, createOutline() {}, removeOutline() {}, removeOutlines() {}, dispose() {} };
  e.historyManager = new History(e.getScene(), e.selectionManager, e.groupManager, e.shapeFactory, { get: () => 50 });
  e.exportManager = new Exporter(e.getScene(), e, e.config);
  e.on('historyRestored', () => e.updateSelectionOutlines());
  return e;
}

function sceneMeshCount(e) {
  let n = 0;
  e.getScene().traverse(x => { if (x.isMesh) n++; });
  return n;
}

const failures = [];
let passed = 0;

// Silence library console noise during the run
const suiteLog = console.log.bind(console);
console.log = () => {};
console.warn = () => {};
console.error = () => {};

function check(name, fn, validate) {
  return Promise.resolve()
    .then(fn)
    .then(result => {
      const problems = (validate(result) || []).filter(Boolean);
      if (problems.length === 0) {
        passed++;
        suiteLog(`  ok  ${name}`);
      } else {
        failures.push({ name, result, problems });
        suiteLog(`FAIL  ${name}`);
        problems.forEach(p => suiteLog(`      - ${p}`));
      }
    })
    .catch(err => {
      failures.push({ name, harnessError: err.stack });
      suiteLog(`FAIL  ${name} (harness error)`);
      suiteLog('      ' + String(err.message || err));
    });
}

const eq = (a, b, label) => (JSON.stringify(a) === JSON.stringify(b) ? null : `${label}: expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`);
const ok = (v, label) => (v ? null : `${label}: expected truthy, got ${JSON.stringify(v)}`);

(async () => {
  console.log('SWK regression suite\n');

  // ---------------- F01: XSS ----------------
  await check('F01 outliner renders names as text', () => {
    const e = editor();
    const b = e.addShape('box');
    const evil = '<img src=x onerror="globalThis.marker=1">';
    b.name = evil;
    const panel = new OutlinerPanel(new FakeElement('div'), e, e.config);
    const item = panel.createTreeItem(b);
    return { nameText: item.children[0].children[1].textContent, markup: item.outerHTML, evil };
  }, r => [
    eq(r.nameText, r.evil, 'name textContent'),
    ok(!r.markup.includes('<img'), 'markup must not contain injected tag')
  ]);

  await check('F01 property panel escapes quotes', () => {
    return PropertyPanel.prototype.escapeHtml.call(null, '<img src=x onerror="a">');
  }, r => [
    ok(r.includes('&lt;') && r.includes('&quot;'), `escaping must cover tags+quotes, got ${r}`)
  ]);

  // ---------------- F02: group delete/clear ----------------
  await check('F02 delete group container cleans registry', () => {
    const e = editor();
    const a = e.addShape('box'), b = e.addShape('sphere');
    const g = e.groupManager.createGroup([a, b]);
    e.selectObject(g);
    e.deleteObject(g);
    return { meshes: sceneMeshCount(e), groups: e.getAllGroups().length, objects: e.objects.length, staleParent: a.parent === g };
  }, r => [
    eq(r.meshes, 0, 'scene meshes'), eq(r.groups, 0, 'group registry'),
    eq(r.objects, 0, 'object registry'), eq(r.staleParent, false, 'stale parent')
  ]);

  await check('F02 clearScene removes grouped content', () => {
    const e = editor();
    e.addShape('box');
    e.groupManager.createGroup([e.addShape('sphere'), e.addShape('cone')]);
    e.clearScene();
    return { meshes: sceneMeshCount(e), objects: e.objects.length, groups: e.getAllGroups().length };
  }, r => [eq(r.meshes, 0, 'scene meshes'), eq(r.objects, 0, 'objects'), eq(r.groups, 0, 'groups')]);

  await check('F02 delete grouped child reconciles group', () => {
    const e = editor();
    const a = e.addShape('box'), b = e.addShape('sphere');
    const g = e.groupManager.createGroup([a, b]);
    e.deleteObject(a);
    return { staleParent: a.parent === g, inRegistry: e.groupManager.getGroupChildren(g).includes(a), siblingKept: e.groupManager.getGroupChildren(g).includes(b) };
  }, r => [eq(r.staleParent, false, 'stale parent'), eq(r.inRegistry, false, 'registry'), ok(r.siblingKept, 'sibling kept')]);

  // ---------------- F03: transactional import ----------------
  await check('F03 invalid import preserves scene', async () => {
    const e = editor();
    e.addShape('box');
    const success = await e.importJSON({ metadata: { version: '1.0' }, objects: [{}] });
    return { success, preserved: e.objects.length === 1 };
  }, r => [eq(r.success, false, 'success'), ok(r.preserved, 'scene preserved')]);

  await check('F03 unknown type rejected with event', async () => {
    const e = editor();
    e.addShape('box');
    let err = null;
    e.exportManager.on('importError', d => { err = d.error; });
    const success = await e.importJSON({ metadata: { version: '1.0' }, objects: [{ type: 'unknown-type', userData: {} }] });
    return { success, preserved: e.objects.length === 1, err };
  }, r => [eq(r.success, false, 'success'), ok(r.preserved, 'scene preserved'), ok(r.err, 'importError event')]);

  await check('F03 text import before fonts rejected', async () => {
    const e = editor();
    e.addShape('box');
    const success = await e.importJSON({ metadata: { version: '1.0' }, objects: [{ type: 'text', userData: { textContent: 'Hi', textFont: 'sans' } }] });
    return { success, preserved: e.objects.length === 1 };
  }, r => [eq(r.success, false, 'success'), ok(r.preserved, 'scene preserved')]);

  await check('F03 import blocks prototype pollution', async () => {
    const e = editor();
    const doc = JSON.parse('{"metadata":{"version":"1.0"},"objects":[{"type":"box","transform":{"position":[0,0,0],"rotation":[0,0,0,1],"scale":[1,1,1]},"userData":{"__proto__":{"polluted":1}}}]}');
    const success = await e.importJSON(doc);
    return { success, polluted: ({}).polluted !== undefined };
  }, r => [eq(r.polluted, false, 'prototype polluted')]);

  // ---------------- F04/F05: exports ----------------
  await check('F04 GLB emits valid binary', async () => {
    const e = editor();
    e.addShape('box');
    const success = await e.exportGLB();
    const buf = Buffer.from(await downloaded.at(-1).arrayBuffer());
    return { success, magic: buf.subarray(0, 4).toString('ascii') };
  }, r => [eq(r.success, true, 'success'), eq(r.magic, 'glTF', 'magic')]);

  await check('baseline GLTF JSON export', async () => {
    const e = editor();
    e.addShape('box');
    const success = await e.exportGLTF();
    const j = JSON.parse(await downloaded.at(-1).text());
    return { success, asset: j.asset.version, meshes: j.meshes.length };
  }, r => [eq(r.success, true, 'success'), eq(r.asset, '2.0', 'asset version'), eq(r.meshes, 1, 'meshes')]);

  await check('F05 grouped meshes included in exports/enumeration', async () => {
    const e = editor();
    e.groupManager.createGroup([e.addShape('box'), e.addShape('sphere')]);
    const exportable = e.exportManager.prepareSceneForExport();
    const allObjects = e.getAllObjects();
    const success = await e.exportGLTF();
    const j = JSON.parse(await downloaded.at(-1).text());
    return { exportable: exportable.length, allObjects: allObjects.length, meshes: j.meshes.length, success };
  }, r => [
    eq(r.exportable, 1, 'exportable containers'), eq(r.allObjects, 2, 'getAllObjects'),
    eq(r.meshes, 2, 'gltf meshes'), eq(r.success, true, 'success')
  ]);

  // ---------------- F06: appearance ----------------
  await check('F06 color survives duplicate and JSON roundtrip', async () => {
    const e = editor();
    const b = e.addShape('box');
    b.material.color.set('#ff0000');
    b.userData.color = b.material.color.getHex();
    const dup = e.duplicateObject(b);
    await e.exportJSON();
    const imported = await e.importJSON(await downloaded.at(-1).text());
    return { dupColor: dup.material.color.getHexString(), importedColor: e.objects[0].material.color.getHexString(), imported };
  }, r => [eq(r.dupColor, 'ff0000', 'duplicate color'), eq(r.importedColor, 'ff0000', 'imported color'), eq(r.imported, true, 'import')]);

  await check('F06 visibility/opacity survive JSON roundtrip', async () => {
    const e = editor();
    const b = e.addShape('box');
    b.visible = false;
    b.material.opacity = 0.3;
    b.material.transparent = true;
    await e.exportJSON();
    const imported = await e.importJSON(await downloaded.at(-1).text());
    const o = e.objects[0];
    return { imported, visible: o.visible, opacity: o.material.opacity, transparent: o.material.transparent };
  }, r => [eq(r.imported, true, 'import'), eq(r.visible, false, 'visible'), eq(r.opacity, 0.3, 'opacity'), eq(r.transparent, true, 'transparent')]);

  await check('F17 black color preserved', () => {
    const e = editor();
    return e.addShape('box', { color: 0 }).material.color.getHexString();
  }, r => [eq(r, '000000', 'color')]);

  await check('F17 box dimensions consumed', () => {
    const e = editor();
    const b = e.addShape('box', { width: 2, height: 3, depth: 4 });
    return { dims: b.geometry.boundingBox.getSize(new THREE.Vector3()).toArray(), stored: b.userData.boxSize };
  }, r => [eq(r.dims.map(Math.round), [2, 3, 4], 'dimensions'), eq(r.stored, [2, 3, 4], 'userData.boxSize')]);

  await check('F17 documented selection methods exist', () => {
    return { add: typeof SWK.prototype.addToSelection, remove: typeof SWK.prototype.removeFromSelection };
  }, r => [eq(r.add, 'function', 'addToSelection'), eq(r.remove, 'function', 'removeFromSelection')]);

  // ---------------- F07: nested groups ----------------
  await check('F07 nested grouping rejected and roundtrip safe', () => {
    const e = editor();
    const a = e.addShape('box'), b = e.addShape('sphere'), c = e.addShape('cone');
    const g = e.groupManager.createGroup([a, b]);
    const outer = e.groupManager.createGroup([g, c]);
    const state = State.captureState(e.getScene(), e.selectionManager, e.groupManager, e.shapeFactory);
    State.restoreState(state, e.getScene(), e.selectionManager, e.groupManager, e.shapeFactory);
    return { outer, meshes: sceneMeshCount(e) };
  }, r => [eq(r.outer, null, 'nested createGroup result'), eq(r.meshes, 3, 'meshes after roundtrip')]);

  // ---------------- F08: history fidelity ----------------
  await check('F08 text geometry params survive history', () => {
    const e = editor();
    const fontData = JSON.parse(fs.readFileSync(path.join(REPO, 'src/font/DM_Mono_Regular.json'), 'utf8'));
    e.shapeFactory.fonts.sans = new THREE.FontLoader().parse(fontData);
    const b = e.addShape('text', { text: 'Hi', height: 1, bevel: 0.05 });
    const before = b.geometry.parameters.options;
    const state = State.captureState(e.getScene(), e.selectionManager, e.groupManager, e.shapeFactory);
    State.restoreState(state, e.getScene(), e.selectionManager, e.groupManager, e.shapeFactory);
    const after = e.getScene().children.find(o => o.userData.isUserObject);
    return { bh: before.height, ah: after.geometry.parameters.options.height, mh: after.userData.textHeight, bb: before.bevelSize, ab: after.geometry.parameters.options.bevelSize };
  }, r => [eq(r.ah, r.bh, 'height restored'), eq(r.mh, r.bh, 'metadata height'), eq(r.ab, r.bb, 'bevel restored')]);

  await check('F08 group child world position survives history', () => {
    const e = editor();
    const a = e.addShape('box'), b = e.addShape('box');
    b.position.x = 2;
    e.groupManager.createGroup([a, b]);
    b.position.x += 3;
    e.getScene().updateMatrixWorld(true);
    const before = b.getWorldPosition(new THREE.Vector3()).toArray();
    const state = State.captureState(e.getScene(), e.selectionManager, e.groupManager, e.shapeFactory);
    State.restoreState(state, e.getScene(), e.selectionManager, e.groupManager, e.shapeFactory);
    const restored = e.getScene().getObjectByProperty('uuid', b.uuid);
    const after = restored.getWorldPosition(new THREE.Vector3()).toArray();
    return { before, after };
  }, r => [eq(r.after, r.before, 'world position')]);

  await check('baseline undo/redo', () => {
    const e = editor();
    const b = e.addShape('box');
    b.position.x = 2;
    e.captureState('Move');
    e.undo();
    const x = e.objects[0].position.x;
    e.redo();
    return { undoX: x, redoX: e.objects[0].position.x };
  }, r => [eq(r.undoX, 0, 'undoX'), eq(r.redoX, 2, 'redoX')]);

  // ---------------- F09: entry points ----------------
  await check('F09 package entry points exist', () => {
    const p = JSON.parse(fs.readFileSync(path.join(REPO, 'package.json'), 'utf8'));
    return { main: p.main, mainOk: fs.existsSync(path.join(REPO, p.main)), types: p.types, typesOk: fs.existsSync(path.join(REPO, p.types)) };
  }, r => [ok(r.mainOk, `main ${r.main}`), ok(r.typesOk, `types ${r.types}`)]);

  // ---------------- F10: concurrent selected exports ----------------
  await check('F10 concurrent exportSelected keeps manager state', async () => {
    const e = editor();
    e.selectObject(e.addShape('box'));
    const outcome = await Promise.all([e.exportSelected('gltf'), e.exportSelected('gltf')]);
    return { outcome, sceneIntact: e.exportManager.scene === e.getScene() };
  }, r => [eq(r.outcome, [true, true], 'outcomes'), ok(r.sceneIntact, 'exporter scene untouched')]);

  // ---------------- F11: fresh transforms ----------------
  await check('F11 STL export uses latest transforms', async () => {
    const e = editor();
    const b = e.addShape('box');
    e.getScene().updateMatrixWorld(true);
    b.position.x = 10;
    const success = await e.exportSTL();
    const buf = Buffer.from(await downloaded.at(-1).arrayBuffer());
    let min = Infinity, max = -Infinity;
    for (let t = 0; t < buf.readUInt32LE(80); t++) {
      for (let v = 0; v < 3; v++) {
        const x = buf.readFloatLE(84 + t * 50 + 12 + v * 12);
        min = Math.min(min, x); max = Math.max(max, x);
      }
    }
    return { success, min: Math.round(min * 10) / 10, max: Math.round(max * 10) / 10 };
  }, r => [eq(r.success, true, 'success'), eq([r.min, r.max], [9.5, 10.5], 'x bounds')]);

  // ---------------- F12: selection consistency ----------------
  await check('F12 deleting non-primary selection stays consistent', () => {
    const e = editor();
    const a = e.addShape('box'), b = e.addShape('sphere');
    e.selectObject(a);
    e.selectionManager.addToSelection(b);
    e.updateSelectionOutlines();
    e.deleteObject(b);
    return {
      publicCount: e.getSelectedObjects().length,
      managerCount: e.selectionManager.getSelectedObjects().length,
      managerHasDeleted: e.selectionManager.isSelected(b)
    };
  }, r => [eq(r.publicCount, 1, 'public'), eq(r.managerCount, 1, 'manager'), eq(r.managerHasDeleted, false, 'deleted removed')]);

  await check('F12 duplicate() selects duplicate in manager and public getter', () => {
    const e = editor();
    e.selectObject(e.addShape('box'));
    e.duplicateObject();
    return { manager: e.selectionManager.getSelectedObject()?.name, publicName: e.getSelectedObject()?.name };
  }, r => [eq(r.manager, 'Box 2', 'manager'), eq(r.publicName, 'Box 2', 'public')]);

  // ---------------- F13: instance isolation ----------------
  await check('F13 config instances are isolated', () => {
    const a = new Config({ container: {} });
    const b = new Config({ container: {} });
    a.set('transform.mode', 'scale');
    return { b: b.get('transform.mode'), fresh: new Config({ container: {} }).get('transform.mode') };
  }, r => [eq(r.b, 'translate', 'existing instance'), eq(r.fresh, 'translate', 'new instance')]);

  await check('F13 shortcuts skip input fields', () => {
    let undoCalls = 0, prevented = false;
    SWK.prototype.onKeyDown.call(
      { undo() { undoCalls++; }, redo() {}, config: { get: () => true } },
      { target: { tagName: 'INPUT' }, ctrlKey: true, key: 'z', preventDefault() { prevented = true; } }
    );
    return { undoCalls, prevented };
  }, r => [eq(r.undoCalls, 0, 'undo calls'), eq(r.prevented, false, 'native undo preserved')]);

  // ---------------- F15: init contract ----------------
  await check('F15 autoInit available at import time', () => {
    return typeof SWK.autoInit;
  }, r => [eq(r, 'function', 'SWK.autoInit type')]);

  await check('F15 data attributes map to canonical keys', () => {
    return Helpers.parseDataAttributes({
      dataset: {
        swkViewportBackground: '#123456',
        swkGridCenterColor: '#222222',
        swkHistoryMaxSize: '10',
        swkUiPanelsShapes: 'false',
        swkFeaturesExport: 'false',
        swkCameraPosition: '5,5,5'
      }
    });
  }, r => [
    eq(r.viewportBackground, '#123456', 'viewportBackground'),
    eq(r.grid.centerColor, '#222222', 'grid.centerColor'),
    eq(r.history.maxSize, 10, 'history.maxSize'),
    eq(r.ui.panels.shapes, false, 'ui.panels.shapes'),
    eq(r.features.export, false, 'features.export'),
    eq(r.camera.position, [5, 5, 5], 'camera.position')
  ]);

  // ---------------- F16: disposal ----------------
  await check('F16 history restore disposes grouped resources', () => {
    const e = editor();
    const b = e.addShape('box');
    e.groupManager.createGroup([b]);
    const state = State.captureState(e.getScene(), e.selectionManager, e.groupManager, e.shapeFactory);
    let geo = 0, mat = 0;
    b.geometry.addEventListener('dispose', () => geo++);
    b.material.addEventListener('dispose', () => mat++);
    State.restoreState(state, e.getScene(), e.selectionManager, e.groupManager, e.shapeFactory);
    return { geo, mat };
  }, r => [eq(r.geo, 1, 'geometry disposals'), eq(r.mat, 1, 'material disposals')]);

  await check('F16 destroy disposes user resources', () => {
    const e = editor();
    const b = e.addShape('box');
    let geo = 0, mat = 0;
    b.geometry.addEventListener('dispose', () => geo++);
    b.material.addEventListener('dispose', () => mat++);
    e.destroy();
    return { geo, mat };
  }, r => [eq(r.geo, 1, 'geometry disposals'), eq(r.mat, 1, 'material disposals')]);

  // ---------------- F17: feature gates ----------------
  await check('F17 features.undo gate blocks undo', () => {
    const e = editor();
    e.addShape('box');
    e.config.set('features.undo', false);
    return e.undo();
  }, r => [eq(r, false, 'undo blocked')]);

  // ---------------- F19: file import settles ----------------
  await check('F19 file import rejects on read error', async () => {
    const e = editor();
    let captured = null;
    const OldReader = global.FileReader;
    global.FileReader = class { constructor() { captured = this; } readAsText() {} };
    window.FileReader = global.FileReader;
    let rejected = null, resolved = false;
    const p = e.importJSON(new global.File());
    p.then(() => { resolved = true; }, err => { rejected = err; });
    await Promise.resolve();
    const handlers = { onerror: typeof captured.onerror, onabort: typeof captured.onabort };
    captured.onerror && captured.onerror({ error: new Error('read failed') });
    await Promise.resolve();
    global.FileReader = OldReader;
    window.FileReader = OldReader;
    return { handlers, rejected, resolved };
  }, r => [eq(r.handlers.onerror, 'function', 'onerror'), eq(r.handlers.onabort, 'function', 'onabort'), ok(r.rejected, 'promise rejected'), eq(r.resolved, false, 'not resolved')]);

  // ---------------- F21: history contract ----------------
  await check('F21 no-op captures do not grow history', async () => {
    const e = editor();
    e.addShape('box');
    const before = e.historyManager.history.length;
    await new Promise(r => setTimeout(r, 5));
    const captured = e.captureState('No change');
    return { captured, before, after: e.historyManager.history.length };
  }, r => [eq(r.captured, false, 'no-op captured'), eq(r.after, r.before, 'history growth')]);

  await check('F21 capacity preserves baseline + N actions', () => {
    const e = editor();
    for (let i = 0; i < 50; i++) e.addShape('box');
    let undos = 0;
    while (e.undo()) undos++;
    return { undos, remaining: e.objects.length, max: e.historyManager.maxHistory };
  }, r => [eq(r.undos, r.max, 'undo count equals maxHistory'), eq(r.remaining, 0, 'back to baseline')]);

  // ---------------- Summary ----------------
  suiteLog(``); suiteLog(`${passed} passed, ${failures.length} failed`);
  if (failures.length > 0) {
    process.exit(1);
  }
})();
