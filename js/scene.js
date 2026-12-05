import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { linenTexture, backTexture, floorTexture, coverTexture, propTexture, canvas, kiriWallCanvas, kiriFloorCanvas, kiriWallHoles } from './art.js';
import { paintRiser, paintTread } from './kiri-paint.js';
import { resolve as kiriResolve, riserOutline, treadOutline, wallOutline, floorOutline, placePerson, checkKiri } from './kiri.js';
import { silhouette } from './silhouette.js';
import './scenes-art.js';
import './art-hd.js';
import { paperStack } from './art-craft.js';
import './art-craft2.js';
import './art-season.js';
import { STRUCTURES } from './structures.js';
import './structures2.js';
import { buildMemories } from './memories.js';
import { calm } from './motion.js';
import { THEMES, LIGHTS, palette } from './themes.js';
import { solid, textureFactory, standee, opaqueAt, contactShadow, desk, arch, candles, foilMap } from './pieces.js';
import { foldable, planSupports, supportPoints, wallDir } from './paper.js';

const W = 10;
const H = 7;
export const VIEWS = {
  wide: { pos: [0, 10.5, 21], target: [0, 2.9, 1.8] },
  full: { pos: [0, 9.2, 18.6], target: [0, 2.6, 1.8] },
  close: { pos: [4.5, 4.8, 11.5], target: [0.4, 2, 2.4] },
  read: { pos: [3, 6.3, 6.2], target: [3, 4.5, -1.1] },
  note: { pos: [2, 8.2, 11.5], target: [2, 3.9, -0.6] },
  top: { pos: [0, 20, 8], target: [0, 0, 2.4] },
  thumb: { pos: [2.6, 8.6, 15.6], target: [-0.1, 2.5, 2.2] },
};
const TALL = {
  wide: { pos: [0, 17, 15.5], target: [0, 2, 2.2] },
  full: { pos: [0, 15, 13.6], target: [0, 2, 2.2] },
};
// Khung dọc có ảnh người: hạ máy quay để người không bị bẹt vì nhìn từ trên xuống.
const TALL_PHOTO = {
  wide: { pos: [0, 11.4, 19.2], target: [0, 2.3, 2] },
  full: { pos: [0, 10, 17], target: [0, 2.3, 2] },
};
const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const spring = (t) => 1 + 2.1 * (t - 1) ** 3 + 1.1 * (t - 1) ** 2;
const clamp = THREE.MathUtils.clamp;

export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Không tải được ảnh'));
    img.src = src;
  });
}
const tryImage = (src) => loadImage(src).catch(() => null);

export function hasWebGL() {
  const gl = document.createElement('canvas').getContext('webgl2');
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  return Boolean(gl);
}

export function createStage(host, { onAngle = () => {}, onSelect = () => {}, onMove = () => {}, onPoke = () => {}, onFrame = null, editable = false, embed = false, film = false } = {}) {
  // quay video luôn đủ hiệu ứng và cố định độ nét
  const still = () => !film && calm();
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(film ? 1 : Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  host.appendChild(renderer.domElement);
  const dom = renderer.domElement;

  const scene = new THREE.Scene();
  function lightRoom() {
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
  }
  lightRoom();
  // Card đồ hoạ bị khởi động lại (hay gặp trên điện thoại): dựng lại cảnh hiện tại.
  let current = null;
  dom.addEventListener('webglcontextrestored', () => setTimeout(() => {
    lightRoom();
    if (current) build(current);
  }, 0));

  const camera = new THREE.PerspectiveCamera(36, 1, 0.5, 120);
  const controls = new OrbitControls(camera, dom);
  controls.enableDamping = true;
  controls.enablePan = false;
  // nhúng trong trang: không chặn cuộn trang
  if (embed) { controls.enableZoom = false; dom.style.touchAction = 'pan-y'; }
  controls.minDistance = 5;
  controls.maxDistance = 60;
  controls.maxPolarAngle = Math.PI * 0.47;

  const hemi = new THREE.HemisphereLight();
  const sun = new THREE.DirectionalLight();
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.04;
  sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 40 });
  sun.target.position.set(0, 1, 3);
  const candle = new THREE.PointLight('#ffa850', 0, 26, 1.5);
  candle.position.set(0, 4.5, 6.5);
  candle.userData.base = 0;
  const candleSet = candles();
  candleSet.visible = false;
  scene.add(hemi, sun, sun.target, candle, candleSet);

  const toTexture = textureFactory(renderer.capabilities.getMaxAnisotropy());
  const table = new THREE.Mesh(new THREE.PlaneGeometry(130, 130), new THREE.MeshStandardMaterial({ map: toTexture(linenTexture(), true), roughness: 0.95 }));
  table.material.map.wrapS = table.material.map.wrapT = THREE.RepeatWrapping;
  table.material.map.repeat.set(26, 26);
  table.rotation.x = -Math.PI / 2;
  table.position.set(0, -0.1, 3);
  table.receiveShadow = true;
  scene.add(table);

  const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 56), new THREE.MeshBasicMaterial({ color: '#ffc93c', transparent: true, opacity: 0.9, depthTest: false }));
  ring.rotation.x = -Math.PI / 2;
  ring.visible = false;
  ring.renderOrder = 5;
  scene.add(ring);

  let book = new THREE.Group();
  let backHinge = new THREE.Group();
  let innerMat = null;
  let outerMat = null;
  let photo = null;
  let popups = [];
  let items = [];
  let animated = [];
  let animateStructure = null;
  let grips = [];
  let angle = 0;
  let angleTween = null;
  let camTween = null;
  let openAngle = 104;
  let buildId = 0;
  let theme = THEMES.teacher;
  let selected = null;
  let artTheme = null;
  let artCache = new Map();
  let customArt = new Map();
  scene.add(book);

  function dispose(root) {
    root.traverse((o) => {
      o.geometry?.dispose();
      for (const m of [o.material].flat()) {
        if (!m) continue;
        for (const t of [m.map, m.metalnessMap]) if (t && !t.userData.keep) t.dispose();
        m.dispose();
      }
      if (o.isInstancedMesh) o.dispose();
    });
    root.removeFromParent();
  }

  function artFor(name) {
    if (customArt.has(name)) return customArt.get(name);
    if (!artCache.has(name)) artCache.set(name, propTexture(name));
    return artCache.get(name);
  }

  // mode "fold": bìa đứng dậy quanh chân; "grow": khối nâng lên từ mặt thiệp.
  function addPopup(object, z, height, mode = 'fold', shadow = null) {
    const forward = z + height <= H || z + height - H < height - z;
    book.add(object);
    if (shadow) book.add(shadow);
    const entry = { object, shadow, mode, dir: forward ? 1 : -1, delay: clamp(z / H, 0, 1) };
    popups.push(entry);
    return entry;
  }

  function addItem(key, source, spec, keepTexture) {
    const { x, z, h, lift = 0, role, bend = 0, name = '' } = spec;
    const card = standee(source, toTexture(source, keepTexture), h, bend);
    const pivot = new THREE.Group();
    pivot.add(card);
    pivot.position.set(x, lift + 0.03, z);
    const shadow = lift > 0.6 || role === 'float' ? null : contactShadow(card.userData.width);
    shadow?.position.set(x, lift + 0.025, z + 0.05);
    const popup = addPopup(pivot, z, h, 'fold', shadow);
    const item = { key, name, pivot, card, popup, lift, baseHeight: h, spec: { x, z, h }, aspect: card.userData.width / h };
    popup.mode = 'kin';
    popup.item = item;
    card.userData.front.userData.item = item;
    items.push(item);
    if (role && role !== 'figure') animated.push({ card, type: role, phase: animated.length * 1.7 });
  }

  function framed(img) {
    const border = Math.round(Math.max(img.width, img.height) * 0.05);
    const [c, g] = canvas(img.width + border * 2, img.height + border * 3);
    g.fillStyle = '#fffaf0';
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(img, border, border);
    g.strokeStyle = '#d4b26a';
    g.lineWidth = border / 4;
    g.strokeRect(border / 2, border / 2, c.width - border, c.height - border);
    return c;
  }

  let printCard = null;
  function paintText(card) {
    printCard = card;
    if (kiriWall && theme.kiri) { kiriWall.material.map?.dispose(); kiriWall.material.map = kiriTexture(kiriWallCanvas(card, theme, kiriPhoto)); kiriWall.material.needsUpdate = true; }
    innerMat.map?.dispose();
    innerMat.map = toTexture(backTexture(card, theme, photo || customArt.get(`backdrop-${theme.id}`)));
    const cover = coverTexture(card, theme);
    outerMat.map?.dispose();
    outerMat.metalnessMap?.dispose();
    outerMat.map = toTexture(cover);
    outerMat.metalnessMap = outerMat.roughnessMap = new THREE.CanvasTexture(foilMap(cover));
    innerMat.needsUpdate = outerMat.needsUpdate = true;
  }

  // urls: { tên: địa chỉ } — tranh thay cho hình vẽ cùng tên.
  async function setCustomArt(urls) {
    const loaded = await Promise.all(Object.entries(urls).map(async ([n, src]) => [n, await tryImage(src)]));
    customArt = new Map(loaded.filter(([, img]) => img));
  }

  async function build(card) {
    current = card;
    const id = ++buildId;
    const [images, newPhoto] = await Promise.all([
      Promise.all(card.layers.map((l) => tryImage(l.src))),
      card.backdrop ? tryImage(card.backdrop) : null,
    ]);
    if (id !== buildId) return;
    photo = newPhoto;
    theme = THEMES[card.theme] || THEMES.teacher;
    openAngle = card.angle;
    applyAmbient();
    const keepSelected = selected?.key;
    dispose(book);
    if (artTheme !== theme.id) {
      for (const art of artCache.values()) toTexture(art, true).dispose();
      artCache = new Map();
      artTheme = theme.id;
    }
    book = new THREE.Group();
    scene.add(book);
    popups = [];
    items = [];
    animated = [];
    animateStructure = null;

    const edge = solid('#efe3cc', 1);
    const paper = new THREE.MeshStandardMaterial({ map: toTexture(floorTexture(theme)), roughness: 0.92 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(W, 0.1, H), [edge, edge, paper, edge, edge, edge]);
    base.position.set(0, -0.04, H / 2);
    base.receiveShadow = base.castShadow = true;
    book.add(base);

    innerMat = new THREE.MeshStandardMaterial({ roughness: 0.92 });
    outerMat = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 1, envMapIntensity: 1.6 });
    paintText(card);
    const depth = theme.pad ? 0.6 : 0.08;
    let lidMat = edge;
    if (theme.pad) {
      const [pc, pg] = canvas(512, 256);
      paperStack(pg, 512, 256);
      const stack = new THREE.MeshStandardMaterial({ map: toTexture(pc), roughness: 1 });
      const binding = solid('#2b2224', 0.7);
      lidMat = [stack, stack, binding, stack, binding, binding];
    }
    const lid = new THREE.Mesh(new THREE.BoxGeometry(W, depth, H), lidMat);
    lid.position.set(0, 0.04 + depth / 2, H / 2);
    lid.castShadow = lid.receiveShadow = true;
    const inner = new THREE.Mesh(new THREE.PlaneGeometry(W, H), innerMat);
    inner.rotation.x = Math.PI / 2;
    inner.position.set(0, 0.037, H / 2);
    inner.receiveShadow = true;
    const outer = new THREE.Mesh(new THREE.PlaneGeometry(W, H), outerMat);
    outer.rotation.x = -Math.PI / 2;
    outer.position.set(0, 0.043 + depth, H / 2);
    outer.receiveShadow = true;
    backHinge = new THREE.Group();
    backHinge.add(lid, inner, outer);
    book.add(backHinge);
    grips = [inner, outer, lid];

    if (theme.arch) {
      const object = arch(theme.petals);
      object.position.set(-0.4, 0.02, 1.2);
      addPopup(object, 1.2, 3.9);
    }
    if (theme.desks) {
      for (const [x, z, w, h] of [[-1.1, 2.1, 3, 1.1], [-1.9, 4.2, 1.8, 0.75], [0.6, 4.6, 1.8, 0.75]]) {
        const object = desk(w, h, toTexture);
        object.position.set(x, 0, z);
        const shadow = contactShadow(w * 1.15);
        shadow.scale.y = 1.6;
        shadow.position.set(x, 0.02, z);
        addPopup(object, z, h, 'grow', shadow);
      }
    }
    kiriWall = null;
    kiriSteps = [];
    kiriAll = [];
    treadSet = stickSet = null;
    const photoAt = theme.kiri ? card.layers.findIndex((l, i) => l.kind === 'frame' && images[i]) : -1;
    kiriPhoto = photoAt >= 0 ? images[photoAt] : null;
    kiriPeople = [];
    kiriPeopleImages = new Set();
    if (theme.kiri) {
      card.layers.forEach((l, i) => {
        const img = images[i];
        // người dùng chọn "Đứng rời" thì giữ kiểu hình đứng trên dải đỡ
        if (!img || l.kind === 'frame' || l.loose) return;
        const sil = silhouette(img);
        if (!sil) return;
        const spot = placePerson([...theme.kiri.steps, ...kiriPeople], { x: l.x ?? 0, height: l.h ?? 1.8, aspect: sil.aspect });
        if (!spot) return;
        const step = {
          parent: spot.parent, x0: spot.x0, x1: spot.x1, at: spot.at, D: spot.D, holes: [],
          crown: [sil.crown(spot.u0, spot.at, spot.height)],
          paint: { style: 'pastel', body: '#fffaf2', crown: '#ffffff', top: '#ffffff', deco: [{ t: 'image', img, ...sil.imageRect(spot.u0, spot.at, spot.height) }] },
        };
        // chỉ nhận khi cả tờ giấy vẫn cắt gấp được
        if (checkKiri([...theme.kiri.steps, ...kiriPeople, step]).length) return;
        kiriPeople.push(step);
        kiriPeopleImages.add(img);
      });
      buildKiri(card);
    }
    supportMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(theme.paper).lerp(new THREE.Color(theme.floor), 0.45), roughness: 0.9, side: THREE.DoubleSide });
    stickMat = new THREE.MeshStandardMaterial({ color: '#8a6a42', roughness: 0.8, side: THREE.DoubleSide });
    supports = [];
    platforms = [];
    // bậc thềm: một khối vẽ gồm 4 mặt (trước, trên, hai bên), màu theo đỉnh
    for (const [x, z, w, h, d, color] of theme.tiers || []) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(16 * 3), 3));
      const tones = [new THREE.Color(color), new THREE.Color(color).lerp(new THREE.Color('#ffffff'), 0.12), new THREE.Color(color).multiplyScalar(0.72), new THREE.Color(color).multiplyScalar(0.72)];
      geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(tones.flatMap((c) => [c.r, c.g, c.b, c.r, c.g, c.b, c.r, c.g, c.b, c.r, c.g, c.b])), 3));
      geo.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15]);
      const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, side: THREE.DoubleSide }));
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      book.add(mesh);
      platforms.push({ x, zf: z + d / 2, w, h, color, mesh });
    }
    if (theme.structure) {
      const { make, x, z, height } = STRUCTURES[theme.structure];
      const object = make({ piece: (name, h, both) => { const art = artFor(name); return standee(art, toTexture(art, true), h, 0, both); } });
      animateStructure = object.userData.animate || null;
      object.position.set(x, 0.02, z);
      addPopup(object, z, height, 'grow', height > 1 ? contactShadow(4.6) : null);
      const { shadow } = popups.at(-1);
      if (shadow) { shadow.position.set(x, 0.024, z); shadow.scale.y = 3.6; }
    }
    const tweaks = card.tweaks || {};
    theme.props.forEach(([name, x, z, h, lift = 0, role, bend], i) => {
      const t = tweaks[i] || {};
      if (t.off) return;
      if (role === 'figure' && (card.hideFigure || card.layers.some((l) => l.kind === 'person'))) return;
      addItem(`prop:${i}`, artFor(name), { x: t.x ?? x, z: t.z ?? z, h: t.h ?? h, lift, role, bend, name }, true);
    });
    card.layers.forEach((l, i) => {
      if (images[i] && !(theme.kiri && (images[i] === kiriPhoto || kiriPeopleImages.has(images[i])))) addItem(`layer:${i}`, l.kind === 'frame' ? framed(images[i]) : images[i], l, false);
    });
    layoutPaper();
    selected = null;
    select(keepSelected || null);
    applyAngle(angle);
  }

  // ---------- Chọn và di chuyển ----------
  function select(key) {
    const next = items.find((i) => i.key === key) || null;
    if (next?.key === selected?.key && next === selected) return;
    selected?.card.userData.front.material.emissive.set('#000');
    selected = next;
    selected?.card.userData.front.material.emissive.set('#3a2600');
    onSelect(selected?.key || null);
  }

  function updateItem(key, { x, z, h }) {
    const item = items.find((i) => i.key === key);
    if (!item) return;
    item.spec = { x, z, h };
    layoutPaper();
    applyAngle(angle);
  }

  // ---------- Gấp giấy thật: mỗi hình đứng trên một dải đỡ, song song trang sau ----------
  const quadGeo = new THREE.PlaneGeometry(1, 1).translate(0.5, 0.5, 0);
  const vU = new THREE.Vector3();
  const vV = new THREE.Vector3();
  const vN = new THREE.Vector3();
  function quad(material) {
    const mesh = new THREE.Mesh(quadGeo, material);
    mesh.matrixAutoUpdate = false;
    mesh.castShadow = mesh.receiveShadow = true;
    book.add(mesh);
    return mesh;
  }
  const vM = new THREE.Matrix4();
  function quadMatrix(ox, oy, oz, u, v) {
    vU.set(...u);
    vV.set(...v);
    vN.crossVectors(vU, vV);
    if (vN.lengthSq() < 1e-8) vN.set(0, 1, 0);
    vN.normalize();
    vM.makeBasis(vU, vV, vN).setPosition(ox, oy, oz);
  }
  function setQuad(mesh, ox, oy, oz, u, v) {
    vU.set(...u);
    vV.set(...v);
    vN.crossVectors(vU, vV);
    if (vN.lengthSq() < 1e-8) vN.set(0, 1, 0);
    vN.normalize();
    mesh.matrix.makeBasis(vU, vV, vN).setPosition(ox, oy, oz);
    mesh.matrixWorldNeedsUpdate = true;
  }
  let paperItems = [];
  let paperPlans = [];
  let supports = [];
  let platforms = [];
  let supportMat = null;
  let treadSet = null;
  let stickSet = null;
  let stickMat = null;
  function layoutPaper() {
    paperItems = items.filter((i) => i.popup.mode === 'kin');
    for (const item of paperItems) {
      const f = foldable({ z: item.spec.z, h: item.spec.h, lift: item.lift });
      item.D = f.D;
      item.H = f.h;
      item.pivot.position.x = item.spec.x;
      item.card.scale.setScalar(f.h / item.baseHeight);
      item.popup.delay = clamp(f.D / H, 0, 1);
      const s = item.popup.shadow;
      if (s) {
        s.position.x = item.spec.x;
        s.position.z = f.D + 0.05;
        s.scale.x = item.aspect * f.h * 0.95;
      }
    }
    const list = paperItems.map((i) => ({ x: i.spec.x, D: i.D, h: i.H, w: i.aspect * i.H, lift: i.lift }));
    paperPlans = planSupports(list);
    paperItems.forEach((item, k) => {
      item.plan = paperPlans[k];
    });
    if (!treadSet && paperItems.length) {
      treadSet = new THREE.InstancedMesh(quadGeo, supportMat, paperItems.length);
      stickSet = new THREE.InstancedMesh(quadGeo, stickMat, paperItems.length * 2);
      for (const set of [treadSet, stickSet]) { set.castShadow = set.receiveShadow = true; set.frustumCulled = false; set.count = 0; book.add(set); }
    }
    paperItems.list = list;
  }
  // ---------- Kirigami một tờ: tờ giấy khoét ô, các khối xẻ ra từ chính tờ giấy ----------
  let kiriWall = null;
  // ảnh khung đầu tiên của người dùng: với mẫu kirigami được in thẳng lên tờ giấy
  let kiriPhoto = null;
  // ảnh người đã tách nền: với mẫu kirigami thành khối dáng người xẻ ra từ tờ giấy
  let kiriPeople = [];
  let kiriPeopleImages = new Set();
  let kiriSteps = [];
  let kiriAll = [];
  const toShape = (outline, holes = []) => {
    const s = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
    for (const h of holes) s.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y))));
    return s;
  };
  function kiriTexture(source) {
    const t = toTexture(source);
    t.repeat.set(1 / W, 1 / H);
    t.offset.set(0.5, 0);
    return t;
  }
  function buildKiri(card) {
    const k = theme.kiri;
    kiriAll = kiriResolve([...k.steps, ...kiriPeople]);
    const sheet = () => new THREE.MeshStandardMaterial({ color: k.paper, roughness: 0.95, side: THREE.DoubleSide });
    // trang sau: tờ giấy có lời chúc, khoét ô nơi các khối xẻ ra, khoét sao trên trời
    kiriWall = new THREE.Mesh(new THREE.ShapeGeometry(toShape(wallOutline(kiriAll), kiriWallHoles(theme, Boolean(kiriPhoto))), 4), new THREE.MeshStandardMaterial({ roughness: 0.95, side: THREE.DoubleSide, map: kiriTexture(kiriWallCanvas(card, theme, kiriPhoto)) }));
    kiriWall.rotation.x = Math.PI / 2;
    kiriWall.position.y = 0.031;
    kiriWall.receiveShadow = true;
    backHinge.add(kiriWall);
    const floor = new THREE.Mesh(new THREE.ShapeGeometry(toShape(floorOutline(kiriAll)), 4), new THREE.MeshStandardMaterial({ map: kiriTexture(kiriFloorCanvas(theme)), roughness: 0.95, side: THREE.DoubleSide }));
    floor.rotation.x = Math.PI / 2;
    floor.position.y = 0.018;
    floor.receiveShadow = true;
    book.add(floor);
    const mat = sheet();
    // mặt trên hứng sáng khác mặt đứng: tô đậm hơn một chút để tán cây, mái nhà nổi lên
    const topMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(k.paper).lerp(new THREE.Color(k.ground), 0.16), roughness: 0.95, side: THREE.DoubleSide });
    kiriSteps = kiriAll.map((st, i) => {
      const w = st.x1 - st.x0;
      const skin = (source, height) => { const t = toTexture(source); t.repeat.set(1 / w, 1 / height); t.offset.set(-st.x0 / w, 0); return t; };
      const riserMat = new THREE.MeshStandardMaterial({ map: skin(paintRiser(kiriAll, i), st.top), roughness: 0.9, side: THREE.DoubleSide });
      const riser = new THREE.Mesh(new THREE.ShapeGeometry(toShape(riserOutline(kiriAll, i), st.holes), 6), riserMat);
      riser.castShadow = riser.receiveShadow = true;
      const pivot = new THREE.Group();
      pivot.add(riser);
      book.add(pivot);
      const tread = new THREE.Mesh(new THREE.ShapeGeometry(toShape(treadOutline(kiriAll, i)), 6), new THREE.MeshStandardMaterial({ map: skin(paintTread(kiriAll, i), st.L), roughness: 0.92, side: THREE.DoubleSide }));
      tread.matrixAutoUpdate = false;
      tread.castShadow = tread.receiveShadow = true;
      book.add(tread);
      return { pivot, tread };
    });
  }
  const kiriX = new THREE.Vector3(1, 0, 0);
  const kiriY = new THREE.Vector3(0, 0, -1);
  const kiriN = new THREE.Vector3(0, 1, 0);
  function placeKiri(value) {
    if (!kiriSteps.length) return;
    const w = wallDir(value);
    const open = value > 0.5;
    kiriAll.forEach((st, i) => {
      const { pivot, tread } = kiriSteps[i];
      pivot.visible = tread.visible = open;
      pivot.position.set(0, 0.02, st.D);
      pivot.rotation.x = Math.PI / 2 - THREE.MathUtils.degToRad(value);
      // đoạn ngang: từ góc gấp (trên đỉnh thân) lùi về điểm neo, luôn song song đáy
      tread.matrix.makeBasis(kiriX, kiriY, kiriN).setPosition(0, 0.02 + st.H * w.y, st.D + st.H * w.z);
      tread.matrixWorldNeedsUpdate = true;
    });
  }

  // Mọi thứ cần cho bản in tự cắt gấp: hai nửa đế thiệp, từng hình, dải đỡ, bậc thềm.
  function paperPrint() {
    const wall = backTexture(printCard, theme, photo || customArt.get(`backdrop-${theme.id}`));
    const floor = floorTexture(theme);
    return {
      wall, floor, theme: theme.id, solid: Boolean(theme.structure || theme.arch || theme.desks), kiri: theme.kiri ? { ...theme.kiri, all: kiriAll, wallHoles: kiriWallHoles(theme, Boolean(kiriPhoto)), sheet: kiriWallCanvas(printCard, theme, kiriPhoto), ground: kiriFloorCanvas(theme), paints: kiriAll.map((st, i) => ({ riser: paintRiser(kiriAll, i), tread: paintTread(kiriAll, i) })) } : null,
      items: paperItems.map((item, k) => ({ key: item.key, name: item.name, source: item.card.userData.source, ...paperItems.list[k], plan: item.plan })),
      platforms: platforms.map(({ x, zf, w, h, color }) => ({ x, zf, w, h, color })),
    };
  }
  function placePaper(value) {
    const w = wallDir(value);
    const lean = Math.PI / 2 - THREE.MathUtils.degToRad(value);
    const open = value > 0.5;
    let treads = 0, sticks = 0;
    paperItems.forEach((item, k) => {
      const p = item.plan;
      item.pivot.visible = open;
      item.pivot.rotation.x = lean;
      item.pivot.position.y = 0.03 + item.lift * w.y;
      item.pivot.position.z = item.D + item.lift * w.z;
      const { A, B, C } = supportPoints(paperItems.list, paperPlans, k, value);
      const x0 = p.sx - p.sw / 2;
      // đoạn ngang: từ mặt neo ra tới góc gấp
      quadMatrix(x0, A.y + 0.02, A.z, [p.sw, 0, 0], [0, C.y - A.y, C.z - A.z]);
      if (p.thin) stickSet.setMatrixAt(sticks++, vM); else treadSet.setMatrixAt(treads++, vM);
      // đoạn đứng nằm khuất sau lưng hình; chỉ que treo mới lộ ra nên mới cần vẽ
      if (p.thin) { quadMatrix(x0, B.y + 0.03 - 0.025 * w.z, B.z - 0.025 * w.y, [p.sw, 0, 0], [0, C.y - B.y, C.z - B.z]); stickSet.setMatrixAt(sticks++, vM); }
      if (item.popup.shadow) { item.popup.shadow.visible = value > 25; item.popup.shadow.material.opacity = clamp((value - 25) / 50, 0, 1); }
    });
    if (treadSet) {
      treadSet.count = open ? treads : 0;
      stickSet.count = open ? sticks : 0;
      treadSet.instanceMatrix.needsUpdate = stickSet.instanceMatrix.needsUpdate = true;
    }
    for (const pl of platforms) {
      const { x, zf, w: width, h, mesh } = pl;
      const x0 = x - width / 2, x1 = x + width / 2, ty = h * w.y, tz = h * w.z;
      const a = mesh.geometry.attributes.position;
      // trước: chân trên đáy → góc gấp; trên: góc gấp → trang sau; hai bên: hình bình hành
      [[x0, 0.02, zf], [x1, 0.02, zf], [x1, 0.02 + ty, zf + tz], [x0, 0.02 + ty, zf + tz],
        [x0, ty, tz + zf], [x1, ty, tz + zf], [x1, ty, tz], [x0, ty, tz],
        [x0, 0.02, 0], [x0, 0.02, zf], [x0, ty, zf + tz], [x0, ty, tz],
        [x1, 0.02, zf], [x1, 0.02, 0], [x1, ty, tz], [x1, ty, zf + tz]].forEach(([px, py, pz], k) => a.setXYZ(k, px, py, pz));
      a.needsUpdate = true;
      mesh.geometry.computeVertexNormals();
      mesh.visible = open;
    }
  }

  function applyAngle(value) {
    angle = value;
    backHinge.rotation.x = -THREE.MathUtils.degToRad(value);
    placePaper(value);
    placeKiri(value);
    for (const { object, shadow, mode, dir, delay } of popups) {
      if (mode === 'kin') continue;
      const p = clamp((value - 20 - delay * 30) / 48, 0, 1);
      object.visible = p > 0.01;
      const rise = spring(p);
      if (mode === 'grow') object.scale.y = Math.max(0.01, rise);
      else object.rotation.x = dir * (1 - rise) * (Math.PI / 2);
      if (shadow) { shadow.visible = p > 0.3; shadow.material.opacity = p; }
    }
    onAngle(Math.round(value));
  }

  function setAngle(target, duration = 0) {
    if (!duration) { angleTween = null; applyAngle(target); return; }
    angleTween = { from: angle, to: target, start: performance.now(), duration };
  }

  // Nền và mặt bàn nhuộm theo màu của mẫu, hoà với ánh sáng đang chọn.
  let lightName = 'sunset';
  scene.background = new THREE.Color();
  scene.fog = new THREE.Fog('#efe4d2', 30, 58);
  const mood = (l) => {
    const p = palette(theme);
    return {
      back: new THREE.Color(p.back).lerp(new THREE.Color(l.bg), l.mix), table: new THREE.Color(p.table).lerp(new THREE.Color(l.table), l.mix),
      sky: new THREE.Color(l.sky), ground: new THREE.Color(l.ground), hemi: l.hemi, sunColor: new THREE.Color(l.sunColor), sun: l.sun,
      pos: new THREE.Vector3(...l.pos), env: l.env, exposure: l.exposure, candle: l.candle,
    };
  };
  function paintMood(m) {
    scene.background.copy(m.back);
    scene.fog.color.copy(m.back);
    table.material.color.copy(m.table);
    hemi.color.copy(m.sky);
    hemi.groundColor.copy(m.ground);
    hemi.intensity = m.hemi;
    sun.color.copy(m.sunColor);
    sun.intensity = m.sun;
    sun.position.copy(m.pos);
    scene.environmentIntensity = m.env;
    renderer.toneMappingExposure = m.exposure;
    candle.userData.base = m.candle;
    candleSet.visible = m.candle > 0.5;
    shown = m;
  }
  let shown = null;
  let moodTween = null;
  function applyAmbient() {
    moodTween = null;
    paintMood(mood(LIGHTS[lightName] || LIGHTS.sunset));
  }

  // Đổi ánh sáng như trời chuyển dần, không nháy.
  function setLight(name, duration = 0) {
    lightName = name;
    flame = 1;
    if (!duration || !shown) return applyAmbient();
    moodTween = { from: shown, to: mood(LIGHTS[name] || LIGHTS.sunset), start: performance.now(), duration };
  }
  function blendMood(a, b, t) {
    const out = {};
    for (const k of Object.keys(a)) out[k] = typeof a[k] === 'number' ? a[k] + (b[k] - a[k]) * t : a[k].clone().lerp(b[k], t);
    return out;
  }

  // ---------- Thổi nến ----------
  let flame = 1;
  const smokeArt = Object.assign(document.createElement('canvas'), { width: 64, height: 64 });
  {
    const g = smokeArt.getContext('2d');
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,255,255,.55)');
    r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r;
    g.fillRect(0, 0, 64, 64);
  }
  let smoke = [];
  function setFlame(k) {
    if (k === 0 && flame > 0 && !still()) {
      for (const f of candleSet.userData.flames) for (let i = 0; i < 5; i++) {
        const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(smokeArt), color: '#d8d2cc', transparent: true, opacity: 0, depthWrite: false }));
        f.getWorldPosition(s.position);
        s.userData = { age: -i * 0.16, sway: Math.random() * 6, x: s.position.x };
        s.scale.setScalar(0.2);
        scene.add(s);
        smoke.push(s);
      }
    }
    flame = k;
  }
  function updateSmoke(dt) {
    smoke = smoke.filter((s) => {
      const u = s.userData;
      u.age += dt;
      if (u.age < 0) return true;
      s.position.y += dt * 0.75;
      s.position.x = u.x + Math.sin(u.age * 2.4 + u.sway) * 0.16 * u.age;
      s.scale.setScalar(0.2 + u.age * 0.32);
      s.material.opacity = Math.max(0, 0.5 * Math.min(1, u.age * 4) * (1 - u.age / 2.4));
      if (u.age < 2.4) return true;
      s.material.map.dispose();
      s.material.dispose();
      s.removeFromParent();
      return false;
    });
  }

  // Màn hình hẹp thì lùi máy quay ra để thấy trọn thiệp.
  function viewPosition(name) {
    // khung dọc: nhìn từ cao hơn để thiệp chiếm nhiều chiều dọc
    const tall = current?.layers?.length ? TALL_PHOTO : TALL;
    const v = (camera.aspect < 0.85 && tall[name]) || VIEWS[name];
    const target = new THREE.Vector3(...v.target);
    // khung dọc (điện thoại) đã mở rộng ống kính nên lùi ít hơn
    const fit = Math.max(1, (((camera.aspect < 0.85 ? 1.12 : 1.3) / camera.aspect) * Math.tan(Math.PI / 10)) / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    return { pos: new THREE.Vector3(...v.pos).sub(target).multiplyScalar(fit).add(target), target };
  }

  let currentView = 'wide';
  function setView(name, duration = 1500) {
    currentView = name;
    const to = viewPosition(name);
    if (!duration) {
      camTween = null;
      camera.position.copy(to.pos);
      controls.target.copy(to.target);
      return;
    }
    flyTo(to, duration);
  }
  // bay theo cung quanh thiệp thay vì cắt thẳng qua cảnh
  function flyTo(to, duration) {
    const from = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
    const end = new THREE.Spherical().setFromVector3(to.pos.clone().sub(to.target));
    const turn = Math.atan2(Math.sin(end.theta - from.theta), Math.cos(end.theta - from.theta));
    camTween = { from, end, turn, fromTarget: controls.target.clone(), to, start: performance.now(), duration: still() ? Math.min(duration, 500) : duration };
  }
  // ---------- Cuộn ký ức ----------
  let gallery = null;
  let focus = 0;
  function showMemory(i, duration = 2400) {
    if (!gallery) return;
    focus = clamp(i, 0, gallery.count - 1);
    currentView = null;
    flyTo(gallery.spot(focus, camera), Math.max(1, duration));
  }
  async function enterMemories(list) {
    const photos = (await Promise.all(list.map(async (m) => ({ img: await tryImage(m.src), caption: m.caption })))).filter((p) => p.img);
    if (!photos.length) return [];
    gallery?.dispose();
    gallery = buildMemories(photos);
    scene.add(gallery.group);
    controls.enabled = false;
    showMemory(0, 4200);
    return photos.map((p) => p.caption || '');
  }
  function leaveMemories() {
    const old = gallery;
    if (!old) return;
    gallery = null;
    controls.enabled = true;
    setView('full', 3600);
    const fading = setInterval(() => { if (!camTween) { clearInterval(fading); old.dispose(); } }, 200);
  }

  controls.addEventListener('start', () => { camTween = null; currentView = null; });

  // ---------- Hoa rơi và kim tuyến ----------
  const MAX_FALL = 600;
  const fallMat = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.55 });
  const falling = new THREE.InstancedMesh(new THREE.CircleGeometry(0.13, 8).scale(1, 0.65, 1), fallMat, MAX_FALL);
  falling.frustumCulled = false;
  falling.count = 0;
  scene.add(falling);
  let petals = [];
  const dummy = new THREE.Object3D();
  const tint = new THREE.Color();
  function burst() {
    for (let i = 0; i < 220; i++) {
      const glitter = i % 2 === 0;
      petals.push({
        x: (Math.random() - 0.5) * 12, y: 6 + Math.random() * 7, z: Math.random() * 8 - 1,
        size: glitter ? 0.34 : 0.8 + Math.random() * 0.5,
        color: glitter ? '#ffd66b' : theme.petals[i % theme.petals.length],
        speed: 0.9 + Math.random() * 1.4, spin: Math.random() * 5 - 2.5, phase: Math.random() * 6, rx: 0, ry: 0,
      });
    }
    petals = petals.slice(-MAX_FALL);
  }
  function sprinkle({ x, y, z }, height) {
    for (let i = 0; i < 16; i++) {
      petals.push({
        x: x + (Math.random() - 0.5) * 1.1, y: y + height * 0.75 + Math.random() * 0.8, z: z + (Math.random() - 0.5) * 0.9,
        size: 0.3 + Math.random() * 0.3, color: i % 2 ? '#ffd66b' : theme.petals[i % theme.petals.length],
        speed: 0.7 + Math.random() * 0.7, spin: Math.random() * 5 - 2.5, phase: Math.random() * 6, rx: 0, ry: 0,
      });
    }
    petals = petals.slice(-MAX_FALL);
  }
  // Mẫu Noel: tuyết rơi nhẹ, lặng lẽ suốt lúc xem.
  let snowDue = 0;
  function snowfall(dt) {
    if (!theme?.snow || still() || petals.length > MAX_FALL - 240) return;
    snowDue += Math.min(dt, 0.1) * 11;
    for (; snowDue > 1; snowDue--) {
      petals.push({
        x: (Math.random() - 0.5) * 13, y: 7 + Math.random() * 2, z: Math.random() * 9 - 2,
        size: 0.16 + Math.random() * 0.18, color: '#ffffff', speed: 0.32 + Math.random() * 0.3, spin: Math.random() * 2 - 1, phase: Math.random() * 6, rx: 0, ry: 0,
      });
    }
  }
  function updatePetals(now, dt) {
    snowfall(dt);
    if (!petals.length && !falling.count) return;
    petals = petals.filter((p) => p.y > 0.05);
    petals.forEach((p, i) => {
      p.y -= p.speed * dt;
      p.x += Math.sin(now / 600 + p.phase) * dt * 0.6;
      p.rx += p.spin * dt;
      p.ry += p.spin * dt * 0.7;
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.rx, p.ry, 0);
      dummy.scale.setScalar(p.size);
      dummy.updateMatrix();
      falling.setMatrixAt(i, dummy.matrix);
      falling.setColorAt(i, tint.set(p.color));
    });
    falling.count = petals.length;
    falling.instanceMatrix.needsUpdate = true;
    if (falling.instanceColor) falling.instanceColor.needsUpdate = true;
  }

  const rockets = [];
  const SPARKS = 130;
  const dirs = Array.from({ length: SPARKS }, () => new THREE.Vector3().randomDirection().multiplyScalar(0.55 + Math.random() * 0.45));
  function firework() {
    const pos = new Float32Array(SPARKS * 3);
    const points = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3)), new THREE.PointsMaterial({
      color: theme.petals[Math.floor(Math.random() * theme.petals.length)], size: 0.17, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false,
    }));
    points.frustumCulled = false;
    const at = new THREE.Vector3((Math.random() - 0.5) * 15, 6.5 + Math.random() * 3.5, -3 - Math.random() * 4);
    scene.add(points);
    rockets.push({ points, pos, at, age: 0, power: 2.6 + Math.random() * 1.6 });
  }
  // Đèn trời mang tên từng người, bay lên sau điều ước.
  const lamps = [];
  function lanternFace(name) {
    const [c, g] = canvas(256, 320);
    const glow = g.createRadialGradient(128, 230, 10, 128, 170, 170);
    glow.addColorStop(0, '#fff3b8');
    glow.addColorStop(0.45, '#ffb84d');
    glow.addColorStop(1, '#d9541e');
    g.fillStyle = glow;
    g.beginPath();
    g.moveTo(56, 40);
    g.quadraticCurveTo(128, 2, 200, 40);
    g.quadraticCurveTo(246, 170, 196, 292);
    g.quadraticCurveTo(128, 312, 60, 292);
    g.quadraticCurveTo(10, 170, 56, 40);
    g.fill();
    g.strokeStyle = 'rgba(140, 50, 10, .35)';
    g.lineWidth = 3;
    for (const x of [92, 164]) { g.beginPath(); g.moveTo(x, 22); g.quadraticCurveTo(x + (x - 128) * 0.5, 170, x, 302); g.stroke(); }
    g.fillStyle = '#6b1d08';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const parts = name.length > 11 && name.includes(' ') ? [name.slice(0, name.lastIndexOf(' ', Math.ceil(name.length * 0.6))), name.slice(name.lastIndexOf(' ', Math.ceil(name.length * 0.6)) + 1)].filter(Boolean) : [name];
    let size = 46;
    do { g.font = `italic 700 ${size}px "Playfair Display", Georgia, serif`; size -= 2; } while (Math.max(...parts.map((p) => g.measureText(p).width)) > 178 && size > 14);
    parts.forEach((p, i) => g.fillText(p, 128, 172 + (i - (parts.length - 1) / 2) * (size + 8)));
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  function lanterns(names) {
    const many = Math.min(24, names.length);
    for (let i = 0; i < many; i++) {
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: lanternFace(names[i]), transparent: true, opacity: 0, depthWrite: false, fog: false, toneMapped: false }));
      const size = (camera.aspect < 0.85 ? 2.5 : 1.8) * (0.9 + Math.random() * 0.2);
      sprite.scale.set(size * 0.8, size, 1);
      const spot = many > 1 ? (i * 0.618 + 0.13) % 1 : 0.5;
      const x = (spot - 0.5) * Math.min(9, 3 + many);
      sprite.position.set(x, 1, 2.6 - Math.random() * 2);
      scene.add(sprite);
      lamps.push({ sprite, x, age: -i * Math.min(0.7, 7 / many), speed: 0.62 + Math.random() * 0.22, phase: Math.random() * 6 });
    }
  }
  function updateLamps(dt) {
    for (let i = lamps.length - 1; i >= 0; i--) {
      const l = lamps[i];
      l.age += dt;
      if (l.age < 0) continue;
      const { sprite } = l;
      sprite.position.y = 1 + l.age * l.speed;
      sprite.position.x = l.x + Math.sin(l.age * 0.7 + l.phase) * 0.35;
      sprite.material.rotation = Math.sin(l.age * 0.9 + l.phase) * 0.06;
      sprite.material.opacity = Math.min(1, l.age / 1.2) * Math.min(1, Math.max(0, (17 - l.age) / 3));
      if (l.age > 17) dropLamp(i);
    }
  }
  function dropLamp(i) {
    const [{ sprite }] = lamps.splice(i, 1);
    scene.remove(sprite);
    sprite.material.map.dispose();
    sprite.material.dispose();
  }
  function updateRockets(dt) {
    updateLamps(dt);
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.age += dt;
      const spread = r.power * (1 - Math.exp(-2.4 * r.age));
      dirs.forEach((d, k) => {
        r.pos[k * 3] = r.at.x + d.x * spread;
        r.pos[k * 3 + 1] = r.at.y + d.y * spread - 0.55 * r.age * r.age;
        r.pos[k * 3 + 2] = r.at.z + d.z * spread;
      });
      r.points.geometry.attributes.position.needsUpdate = true;
      r.points.material.opacity = Math.max(0, 1 - r.age / 2.4);
      if (r.age > 2.4) {
        r.points.geometry.dispose();
        r.points.material.dispose();
        scene.remove(r.points);
        rockets.splice(i, 1);
      }
    }
  }

  const dust = new Float32Array(110 * 3).map((_, i) => (i % 3 === 1 ? Math.random() * 8 : (Math.random() - 0.5) * 18));
  const dustGeo = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(dust, 3));
  const motes = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: '#fff3cc', size: 0.06, transparent: true, opacity: 0.7, depthWrite: false }));
  scene.add(motes);

  // ---------- Con trỏ: kéo mép bìa, chọn và kéo vật ----------
  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  let drag = null;

  function aim(e) {
    const r = dom.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(pointer, camera);
  }
  function groundPoint(lift) {
    ground.constant = -lift;
    return ray.ray.intersectPlane(ground, new THREE.Vector3());
  }
  function itemUnderPointer() {
    if (angle < 60) return null;
    const hit = ray.intersectObjects(items.map((i) => i.card.userData.front))
      .find((h) => opaqueAt(h.object.userData.item.card.userData.source, h.uv));
    return hit ? hit.object.userData.item : null;
  }

  host.addEventListener('pointerdown', (e) => {
    if (e.button || gallery) return;
    aim(e);
    const item = itemUnderPointer();
    if (item) {
      const moving = editable && item === selected;
      const start = groundPoint(item.lift);
      drag = { type: 'item', item, moving, moved: false, sx: e.clientX, sy: e.clientY, offset: start ? item.pivot.position.clone().sub(start) : null };
      if (moving) controls.enabled = false;
      return;
    }
    const hit = ray.intersectObjects(grips)[0];
    const closed = angle < 5;
    const edge = hit && backHinge.worldToLocal(hit.point.clone()).z > H * 0.78;
    if (hit && (closed || edge)) {
      controls.enabled = false;
      drag = { type: 'lid', y: e.clientY, from: angle, moved: false, closed };
      angleTween = null;
      return;
    }
    drag = { type: 'empty', moved: false, sx: e.clientX, sy: e.clientY };
  }, true);

  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    if (drag.type === 'lid') {
      const dy = drag.y - e.clientY;
      if (Math.abs(dy) > 4) drag.moved = true;
      if (drag.moved) applyAngle(clamp(drag.from + dy * 0.45, 0, 125));
      return;
    }
    if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 5) drag.moved = true;
    if (drag.type === 'item' && drag.moving && drag.moved && drag.offset) {
      aim(e);
      const p = groundPoint(drag.item.lift);
      if (!p) return;
      const x = Math.round(clamp(p.x + drag.offset.x, -4.5, 4.5) * 20) / 20;
      const z = Math.round(clamp(p.z + drag.offset.z, 0.5, 6.5) * 20) / 20;
      onMove(drag.item.key, { x, z }, false);
    }
  });
  // Người nhận chạm vào vật: vật nhún lên, tung vài cánh hoa; chạm đủ mọi vật thì mưa hoa.
  const poked = new Set();
  function poke(item) {
    if (!still()) {
      item.hop = performance.now();
      sprinkle(item.pivot.position, item.baseHeight * item.card.scale.y);
    }
    poked.add(item.key);
    const all = poked.size === items.length;
    onPoke(poked.size, items.length, item.name);
    if (all) { poked.clear(); burst(); }
  }
  const release = () => {
    if (!drag) return;
    const d = drag;
    drag = null;
    controls.enabled = !gallery;
    if (d.type === 'lid' && !d.moved && d.closed) { setAngle(openAngle, 2400); burst(); }
    if (d.type === 'empty' && !d.moved && editable) select(null);
    if (d.type === 'item') {
      if (!d.moved && !editable) poke(d.item);
      else if (!d.moved) select(d.item.key);
      else if (d.moving) onMove(d.item.key, {}, true);
    }
  };
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  host.addEventListener('pointermove', (e) => {
    if (drag || e.pointerType !== 'mouse') return;
    aim(e);
    const item = itemUnderPointer();
    dom.style.cursor = item ? (editable && item === selected ? 'move' : 'pointer') : '';
  });

  function resize() {
    if (!dom.isConnected) return;
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.fov = camera.aspect < 0.85 ? 52 : 36;
    camera.updateProjectionMatrix();
    candleSet.userData.arrange(camera.aspect < 0.85);
    if (gallery) showMemory(focus, 1);
    else if (currentView) setView(currentView, 0);
  }
  new ResizeObserver(resize).observe(host);
  resize();

  // Máy yếu: giảm dần độ phân giải để giữ chuyển động mượt.
  let ratio = Math.min(devicePixelRatio, 2);
  let slow = 0;
  let frames = 0;
  function tuneQuality(dt) {
    if (film) return;
    frames++;
    if (dt > 1 / 32) slow++;
    if (frames < 90) return;
    if (slow > 55 && ratio > 1) {
      ratio = Math.max(1, ratio - 0.35);
      renderer.setPixelRatio(ratio);
    }
    frames = slow = 0;
  }

  const orbit = new THREE.Spherical();
  const drift = new THREE.Vector3();
  const home = new THREE.Vector3();
  const lean = { x: 0, y: 0, tx: 0, ty: 0 };
  let settle = 0;
  // Máy quay thở nhẹ và nghiêng theo con trỏ, như đang cầm tấm thiệp.
  if (!editable) host.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    lean.tx = (e.clientX / innerWidth - 0.5) * 2;
    lean.ty = (e.clientY / innerHeight - 0.5) * 2;
  });
  // Nghiêng điện thoại thì cảnh nghiêng theo. Mốc là tư thế đang cầm, tự trôi về khi đổi tư thế.
  let level = null;
  function tilt(e) {
    if (e.beta === null || e.gamma === null || calm()) return;
    const side = screen.orientation?.angle || 0;
    const [x, y] = side === 90 ? [e.beta, -e.gamma] : side === 270 ? [-e.beta, e.gamma] : [e.gamma, e.beta];
    if (Math.abs(x) > 80) return;
    level ??= { x, y };
    level.x += (x - level.x) * 0.006;
    level.y += (y - level.y) * 0.006;
    lean.tx = clamp((x - level.x) / 16, -1.4, 1.4);
    lean.ty = clamp((y - level.y) / 16, -1.4, 1.4);
  }
  // iPhone đòi hỏi hộp xin phép, dễ làm hỏng khoảnh khắc mở thiệp nên bỏ qua.
  function followTilt() {
    if (editable || film || !window.DeviceOrientationEvent || DeviceOrientationEvent.requestPermission) return;
    window.addEventListener('deviceorientation', tilt);
  }
  function breathe(now, dt) {
    const k = 1 - Math.exp(-dt * 2.6);
    lean.x += (lean.tx - lean.x) * k;
    lean.y += (lean.ty - lean.y) * k;
    const far = camera.position.distanceTo(controls.target) / 18;
    drift.set((Math.sin(now / 3900) * 0.14 + lean.x * 0.55) * far, (Math.sin(now / 5100) * 0.09 - lean.y * 0.3) * far, 0).applyQuaternion(camera.quaternion);
    camera.position.add(drift);
    camera.lookAt(controls.target);
  }
  // Giấy vừa dựng xong còn rung nhẹ rồi đứng yên.
  function settlePaper(now) {
    const t = (now - settle) / 1000;
    const still = t > 2.4 || angle < 60;
    for (const { object, mode, dir, delay } of popups) {
      const wave = still ? 0 : Math.sin(t * 8.5 - delay * 2) * Math.exp(-t * 2.3) * Math.min(1, t * 5);
      if (mode === 'kin') { object.rotation.x = Math.PI / 2 - THREE.MathUtils.degToRad(angle) + wave * 0.03; continue; }
      const p = clamp((angle - 20 - delay * 30) / 48, 0, 1);
      if (mode === 'grow') object.scale.y = Math.max(0.01, spring(p) + wave * 0.018);
      else object.rotation.x = dir * (1 - spring(p)) * (Math.PI / 2) + wave * 0.055;
    }
    if (still) settle = 0;
  }
  let paused = false;
  let last = performance.now();
  renderer.setAnimationLoop((now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (paused || document.hidden) return;
    if (angleTween) {
      const t = clamp((now - angleTween.start) / angleTween.duration, 0, 1);
      applyAngle(angleTween.from + (angleTween.to - angleTween.from) * ease(t));
      if (t === 1) {
        if (angleTween.to > 60 && angleTween.from < 60 && !still()) settle = now;
        angleTween = null;
      }
    }
    if (camTween) {
      const t = ease(clamp((now - camTween.start) / camTween.duration, 0, 1));
      controls.target.lerpVectors(camTween.fromTarget, camTween.to.target, t);
      const { from, end, turn } = camTween;
      orbit.set(from.radius + (end.radius - from.radius) * t, from.phi + (end.phi - from.phi) * t, from.theta + turn * t);
      camera.position.setFromSpherical(orbit).add(controls.target);
      if (t === 1) camTween = null;
    }
    // sương luôn bắt đầu phía sau thiệp, dù máy quay lùi xa
    const away = camera.position.distanceTo(controls.target);
    scene.fog.near = Math.max(30, away + 11);
    scene.fog.far = scene.fog.near + 28;
    if (moodTween) {
      const t = clamp((now - moodTween.start) / moodTween.duration, 0, 1);
      paintMood(blendMood(moodTween.from, moodTween.to, ease(t)));
      if (t === 1) moodTween = null;
    }
    gallery?.update(now, focus);
    if (settle) settlePaper(now);
    updateSmoke(dt);
    updatePetals(now, dt);
    updateRockets(dt);
    tuneQuality(dt);
    motes.rotation.y = now / 60000;
    animateStructure?.(now / 1000);
    for (const a of animated) {
      const wave = Math.sin(now / 900 + a.phase);
      if (a.type === 'sway') a.card.rotation.z = wave * 0.016;
      if (a.type === 'float') a.card.position.y = wave * 0.14;
      if (a.type === 'bob') a.card.position.x = wave * 0.28;
      if (a.type === 'bobBack') a.card.position.x = -wave * 0.28;
    }
    for (const item of items) {
      if (!item.hop) continue;
      const t = clamp((now - item.hop) / 760, 0, 1);
      // giấy dán chặt vào dải đỡ: chạm thì gật nhún, không nhấc khỏi thiệp
      item.card.rotation.x = -Math.sin(t * Math.PI * 2) * 0.16 * (1 - t);
      const rolling = animated.some((a) => a.card === item.card && a.type === 'sway');
      item.card.rotation.z = (rolling ? item.card.rotation.z : 0) + Math.sin(t * Math.PI * 3) * 0.13 * (1 - t);
      if (t === 1) item.hop = 0;
    }
    if (candleSet.visible) {
      candle.intensity = candle.userData.base * flame * (1 + Math.sin(now / 90) * 0.05 + Math.sin(now / 37) * 0.04);
      candleSet.userData.wax.emissiveIntensity = 0.04 + 0.18 * flame;
      candleSet.userData.flames.forEach((f, i) => { const wild = (1 - flame) * 0.22; f.visible = flame > 0.02; f.scale.y = (0.84 + Math.sin(now / 80 + i * 2) * 0.07 + Math.sin(now / 29 + i) * wild) * (0.25 + 0.75 * flame); });
    } else candle.intensity = 0;
    ring.visible = Boolean(selected) && angle > 60;
    if (ring.visible) {
      const p = selected.pivot.position;
      ring.position.set(p.x, p.y + 0.02, p.z);
      ring.scale.setScalar(Math.max(0.5, (selected.card.userData.width * selected.card.scale.x) / 2));
    }
    controls.update();
    const floating = !editable && !still() && !camTween && !drag;
    if (floating) {
      home.copy(camera.position);
      breathe(now, dt);
    }
    renderer.render(scene, camera);
    onFrame?.(dom, now);
    if (floating) {
      camera.position.copy(home);
      camera.lookAt(controls.target);
    }
  });

  return {
    build,
    setCustomArt,
    refreshText: paintText,
    followTilt,
    updateItem,
    paperPrint,
    select,
    setAngle,
    setLight,
    enterMemories,
    showMemory,
    leaveMemories,
    setFlame,
    setView,
    burst,
    hopping: () => items.filter((i) => i.hop).length,
    // Vị trí các vật trên màn hình (dùng cho kiểm thử).
    itemSpots() {
      camera.updateMatrixWorld();
      return items.map((i) => {
        const p = i.card.localToWorld(new THREE.Vector3(0, i.baseHeight * 0.45, 0)).project(camera);
        return { x: ((p.x + 1) / 2) * host.clientWidth, y: ((1 - p.y) / 2) * host.clientHeight };
      });
    },
    lanterns,
    get lanternCount() { return lamps.length; },
    fireworks(count = 12) { for (let i = 0; i < count; i++) setTimeout(firework, i * 420); },
    // Tỉ lệ ô lời chúc nhìn thấy từ góc máy hiện tại (dùng cho kiểm thử).
    noteVisibility() {
      scene.updateMatrixWorld(true);
      const probe = new THREE.Raycaster();
      const targets = [];
      book.traverse((o) => { if (o.isMesh && !grips.includes(o) && o !== kiriWall && o.visible) targets.push(o); });
      let seen = 0, total = 0;
      for (let i = 0; i <= 12; i++) for (let j = 0; j <= 12; j++) {
        const px = theme.kiri ? 200 + (1000 * i) / 12 : 905 + (430 * i) / 12, py = theme.kiri ? 1000 * (1 - 6.8 / H) + (1000 * (6.8 - theme.kiri.text - 0.2) / H) * (j / 12) : 100 + (480 * j) / 12;
        const at = backHinge.localToWorld(new THREE.Vector3((px / 1400) * W - W / 2, 0.04, H - (py / 1000) * H));
        const dir = at.clone().sub(camera.position);
        probe.set(camera.position, dir.clone().normalize());
        probe.far = dir.length() - 0.05;
        const hit = probe.intersectObjects(targets, false).find((h) => {
          for (let o = h.object; o; o = o.parent) if (!o.visible) return false;
          if (h.object.material?.map === undefined || !h.object.material.alphaTest || !h.uv) return !h.object.material.transparent;
          const art = h.object.parent?.userData.source;
          return art ? opaqueAt(art, h.uv) : true;
        });
        total++;
        if (!hit) seen++;
      }
      return seen / total;
    },
    // Phần màn hình mà thiệp mở chiếm (dùng cho kiểm thử).
    cardOnScreen() {
      camera.updateMatrixWorld();
      scene.updateMatrixWorld(true);
      const pts = [[-W / 2, 0, H], [W / 2, 0, H], [-W / 2, 0, 0], [W / 2, 0, 0]].map((p) => new THREE.Vector3(...p));
      for (const x of [-W / 2, W / 2]) pts.push(backHinge.localToWorld(new THREE.Vector3(x, 0, H)));
      const s = pts.map((p) => p.project(camera));
      const span = (k) => (Math.max(...s.map((p) => p[k])) - Math.min(...s.map((p) => p[k]))) / 2;
      return { width: +span('x').toFixed(2), height: +span('y').toFixed(2) };
    },
    stats: () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, textures: renderer.info.memory.textures, geometries: renderer.info.memory.geometries, ratio, clear: camera.position.distanceTo(controls.target) + 8 < scene.fog.near }),
    getAngle: () => angle,
    setPaused: (v) => { paused = v; },
    setOpenAngle: (v) => { openAngle = v; },
    // Mở điện ảnh: gập lại, bay từ trên xuống rồi mở dần.
    cinematic() {
      setAngle(0);
      setView('top', 0);
      setView('full', 5600);
      setTimeout(() => setAngle(openAngle, 4000), 900);
      setTimeout(burst, 3700);
    },
    snapshot() {
      controls.update();
      const wasVisible = ring.visible;
      ring.visible = false;
      selected?.card.userData.front.material.emissive.set('#000');
      renderer.render(scene, camera);
      const url = dom.toDataURL('image/png');
      ring.visible = wasVisible;
      selected?.card.userData.front.material.emissive.set('#3a2600');
      return url;
    },
    destroy() {
      gallery?.dispose();
      renderer.setAnimationLoop(null);
      dispose(scene);
      for (const art of artCache.values()) toTexture(art, true).dispose();
      scene.environment?.dispose();
      window.removeEventListener('deviceorientation', tilt);
      renderer.dispose();
      renderer.forceContextLoss();
      dom.remove();
    },
    stream: (fps) => dom.captureStream(fps),
  };
}
