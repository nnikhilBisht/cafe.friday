// The hero's 3D still life: a porcelain cup with latte art, steam, and the
// dishes guests mention most, floating around it. Every mesh is built in code.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const colours = {
  porcelain: "#fbf3ea",
  brass: "#d9ae5b",
  rose: "#f4b3c2",
  heart: "#ef3434",
  plum: "#3a1f3f",
};

function canvasTexture(size, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  draw(canvas.getContext("2d"), size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function lathe(points, segments = 48) {
  return new THREE.LatheGeometry(
    points.map(([x, y]) => new THREE.Vector2(x, y)),
    segments,
  );
}

function drawHeartPath(ctx, cx, cy, w) {
  ctx.beginPath();
  ctx.moveTo(cx, cy + w * 0.78);
  ctx.bezierCurveTo(cx - w * 1.25, cy, cx - w * 0.62, cy - w * 0.95, cx, cy - w * 0.32);
  ctx.bezierCurveTo(cx + w * 0.62, cy - w * 0.95, cx + w * 1.25, cy, cx, cy + w * 0.78);
  ctx.closePath();
}

function buildTeaSet() {
  const set = new THREE.Group();
  const porcelain = new THREE.MeshPhysicalMaterial({
    color: colours.porcelain,
    roughness: 0.3,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
  });
  const brass = new THREE.MeshStandardMaterial({
    color: colours.brass,
    metalness: 1,
    roughness: 0.28,
  });
  const rose = new THREE.MeshStandardMaterial({ color: colours.rose, roughness: 0.45 });

  const saucer = new THREE.Mesh(
    lathe(
      [
        [0, 0],
        [0.6, 0],
        [0.66, 0.03],
        [1.34, 0.1],
        [1.46, 0.17],
        [1.42, 0.19],
        [1.3, 0.14],
        [0.72, 0.08],
        [0, 0.08],
      ],
      72,
    ),
    porcelain,
  );
  const saucerRim = new THREE.Mesh(new THREE.TorusGeometry(1.44, 0.018, 10, 96), brass);
  saucerRim.rotation.x = Math.PI / 2;
  saucerRim.position.y = 0.18;

  const cup = new THREE.Group();
  cup.position.y = 0.08;
  const body = new THREE.Mesh(
    lathe(
      [
        [0, 0],
        [0.5, 0],
        [0.58, 0.05],
        [0.76, 0.34],
        [0.9, 0.78],
        [0.97, 1.04],
        [0.95, 1.08],
        [0.9, 1.05],
        [0.84, 0.8],
        [0.68, 0.36],
        [0.48, 0.1],
        [0, 0.1],
      ],
      72,
    ),
    porcelain,
  );
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.955, 0.024, 12, 96), brass);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 1.07;
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.03, 12, 96), rose);
  band.rotation.x = Math.PI / 2;
  band.position.y = 0.6;
  const fineBand = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.012, 8, 96), brass);
  fineBand.rotation.x = Math.PI / 2;
  fineBand.position.y = 0.46;

  const handle = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.065, 16, 48, Math.PI * 1.25),
    porcelain,
  );
  handle.rotation.z = -Math.PI * 0.625;
  handle.position.set(0.97, 0.6, 0);

  const latte = canvasTexture(512, (ctx, size) => {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, size * 0.05, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, "#8a5634");
    gradient.addColorStop(0.72, "#6b3c22");
    gradient.addColorStop(0.92, "#c48a58");
    gradient.addColorStop(1, "#7a4528");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#f6e4cc";
    drawHeartPath(ctx, size / 2, size * 0.47, size * 0.25);
    ctx.fill();
    ctx.fillStyle = "#8a5634";
    drawHeartPath(ctx, size / 2, size * 0.5, size * 0.11);
    ctx.fill();
  });
  const coffee = new THREE.Mesh(
    new THREE.CircleGeometry(0.86, 64),
    new THREE.MeshStandardMaterial({ map: latte, roughness: 0.35 }),
  );
  coffee.rotation.x = -Math.PI / 2;
  coffee.position.y = 0.9;

  cup.add(body, rim, band, fineBand, handle, coffee);

  const shadowTexture = canvasTexture(128, (ctx, size) => {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, "rgba(20, 6, 18, 0.55)");
    gradient.addColorStop(1, "rgba(20, 6, 18, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  });
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.6, 3.6),
    new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.02;

  set.add(shadow, saucer, saucerRim, cup);
  return set;
}

function buildWaffle() {
  const group = new THREE.Group();
  const top = canvasTexture(256, (ctx, size) => {
    ctx.fillStyle = "#dc9d50";
    ctx.fillRect(0, 0, size, size);
    const cell = size / 8;
    ctx.fillStyle = "#b5722f";
    for (let i = 0; i < 8; i += 1)
      for (let j = 0; j < 8; j += 1)
        ctx.fillRect(i * cell + cell * 0.2, j * cell + cell * 0.2, cell * 0.6, cell * 0.6);
    ctx.strokeStyle = "rgba(110, 52, 18, 0.9)";
    ctx.lineWidth = size * 0.035;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(size * 0.15, size * 0.35);
    ctx.bezierCurveTo(size * 0.4, size * 0.2, size * 0.5, size * 0.6, size * 0.85, size * 0.45);
    ctx.moveTo(size * 0.2, size * 0.7);
    ctx.bezierCurveTo(size * 0.45, size * 0.55, size * 0.6, size * 0.85, size * 0.82, size * 0.7);
    ctx.stroke();
  });
  const side = new THREE.MeshStandardMaterial({ color: "#d18f45", roughness: 0.7 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.18, 48), [
    side,
    new THREE.MeshStandardMaterial({ map: top, roughness: 0.62 }),
    side,
  ]);
  const strawberry = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 32, 20),
    new THREE.MeshStandardMaterial({ color: colours.rose, roughness: 0.55 }),
  );
  strawberry.scale.y = 0.82;
  strawberry.position.set(-0.08, 0.28, 0);
  const vanilla = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 32, 20),
    new THREE.MeshStandardMaterial({ color: "#fbefd9", roughness: 0.55 }),
  );
  vanilla.scale.y = 0.82;
  vanilla.position.set(0.24, 0.24, 0.1);
  group.add(body, strawberry, vanilla);
  return group;
}

function buildMomo() {
  const geometry = lathe(
    [
      [0, 0],
      [0.28, 0.01],
      [0.42, 0.08],
      [0.47, 0.2],
      [0.42, 0.33],
      [0.3, 0.45],
      [0.16, 0.55],
      [0.05, 0.63],
      [0, 0.66],
    ],
    64,
  );
  // Pleats: ripple the upper half, twisting a little toward the top knot.
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i += 1) {
    const x = position.getX(i);
    const y = position.getY(i);
    const z = position.getZ(i);
    if (Math.hypot(x, z) < 1e-4) continue;
    const theta = Math.atan2(z, x);
    const ripple = 1 + 0.11 * THREE.MathUtils.smoothstep(y, 0.18, 0.6) * Math.sin(theta * 10 + y * 7);
    position.setX(i, x * ripple);
    position.setZ(i, z * ripple);
  }
  geometry.computeVertexNormals();
  return new THREE.Mesh(
    geometry,
    new THREE.MeshPhysicalMaterial({
      color: "#f6ecdc",
      roughness: 0.5,
      sheen: 0.6,
      sheenColor: new THREE.Color("#ffffff"),
    }),
  );
}

function buildPizzaSlice() {
  const centre = new THREE.Vector2(0.5, 0.02);
  const radius = 0.95;
  const shape = new THREE.Shape();
  shape.moveTo(centre.x, centre.y);
  shape.absarc(centre.x, centre.y, radius, Math.PI / 3, (Math.PI * 2) / 3, false);
  shape.lineTo(centre.x, centre.y);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.07,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.035,
    bevelSegments: 3,
    curveSegments: 24,
  });
  geometry.translate(-0.5, -0.5, 0);
  const top = canvasTexture(256, (ctx, size) => {
    ctx.fillStyle = "#f2c14e";
    ctx.fillRect(0, 0, size, size);
    const spots = [
      [0.42, 0.45, 0.07, "#d2452f"],
      [0.58, 0.3, 0.06, "#d2452f"],
      [0.5, 0.62, 0.05, "#d2452f"],
      [0.36, 0.25, 0.05, "#d2452f"],
      [0.62, 0.5, 0.035, "#3f8f4a"],
      [0.45, 0.32, 0.03, "#3f8f4a"],
      [0.52, 0.18, 0.035, "#3f8f4a"],
      [0.48, 0.75, 0.028, "#ffe680"],
      [0.6, 0.22, 0.025, "#ffe680"],
    ];
    for (const [x, y, r, colour] of spots) {
      ctx.fillStyle = colour;
      ctx.beginPath();
      ctx.arc(x * size, y * size, r * size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = "#2b1d1a";
    ctx.lineWidth = size * 0.018;
    for (const [x, y] of [
      [0.47, 0.22],
      [0.56, 0.6],
      [0.4, 0.38],
    ]) {
      ctx.beginPath();
      ctx.arc(x * size, y * size, size * 0.025, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = "#c98a45";
    ctx.lineWidth = size * 0.13;
    ctx.beginPath();
    ctx.arc(centre.x * size, (1 - centre.y) * size, radius * size * 0.97, Math.PI * 1.2, Math.PI * 1.8);
    ctx.stroke();
  });
  return new THREE.Mesh(geometry, [
    new THREE.MeshStandardMaterial({ map: top, roughness: 0.6 }),
    new THREE.MeshStandardMaterial({ color: "#c98a45", roughness: 0.75 }),
  ]);
}

function buildShake() {
  const group = new THREE.Group();
  const glass = new THREE.Mesh(
    lathe([
      [0, 0],
      [0.3, 0],
      [0.32, 0.04],
      [0.37, 0.92],
      [0.39, 0.94],
      [0.36, 0.94],
      [0.33, 0.07],
      [0, 0.07],
    ]),
    new THREE.MeshPhysicalMaterial({
      color: "#ffffff",
      roughness: 0.06,
      clearcoat: 1,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
    }),
  );
  glass.renderOrder = 2;
  const shake = new THREE.Mesh(
    new THREE.CylinderGeometry(0.335, 0.305, 0.78, 40),
    new THREE.MeshStandardMaterial({ color: "#c58a50", roughness: 0.42 }),
  );
  shake.position.y = 0.46;
  const creamGeometry = lathe(
    [
      [0, 0],
      [0.36, 0],
      [0.38, 0.06],
      [0.3, 0.14],
      [0.33, 0.2],
      [0.22, 0.29],
      [0.25, 0.34],
      [0.12, 0.43],
      [0.03, 0.52],
      [0, 0.54],
    ],
    56,
  );
  const cream = new THREE.Mesh(
    creamGeometry,
    new THREE.MeshStandardMaterial({ color: "#fff4e6", roughness: 0.6 }),
  );
  cream.position.y = 0.84;
  const biscuit = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.24, 0.04),
    new THREE.MeshStandardMaterial({ color: "#b8733a", roughness: 0.8 }),
  );
  biscuit.position.set(0.12, 1.3, 0.02);
  biscuit.rotation.z = -0.45;
  const straw = new THREE.Mesh(
    new THREE.CylinderGeometry(0.026, 0.026, 1.1, 12),
    new THREE.MeshStandardMaterial({ color: colours.heart, roughness: 0.4 }),
  );
  straw.position.set(-0.14, 1.12, 0.04);
  straw.rotation.z = 0.28;
  group.add(shake, cream, biscuit, straw, glass);
  return group;
}

function buildHeart() {
  const shape = new THREE.Shape();
  shape.moveTo(5, 5);
  shape.bezierCurveTo(5, 5, 4, 0, 0, 0);
  shape.bezierCurveTo(-6, 0, -6, 7, -6, 7);
  shape.bezierCurveTo(-6, 11, -3, 15.4, 5, 19);
  shape.bezierCurveTo(12, 15.4, 16, 11, 16, 7);
  shape.bezierCurveTo(16, 7, 16, 0, 10, 0);
  shape.bezierCurveTo(7, 0, 5, 5, 5, 5);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 4,
    bevelEnabled: true,
    bevelThickness: 2.2,
    bevelSize: 1.8,
    bevelSegments: 8,
    curveSegments: 32,
  });
  geometry.center();
  geometry.rotateZ(Math.PI);
  geometry.scale(0.04, 0.04, 0.04);
  return new THREE.Mesh(
    geometry,
    new THREE.MeshPhysicalMaterial({
      color: colours.heart,
      roughness: 0.28,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
    }),
  );
}

// The cafe's own badge as a brass-rimmed medallion.
function buildMedallion() {
  const face = new THREE.TextureLoader().load("./brand/cafe-friday-logo-512.png");
  face.colorSpace = THREE.SRGBColorSpace;
  face.anisotropy = 8;
  const faceMaterial = new THREE.MeshStandardMaterial({ map: face, roughness: 0.42, transparent: true });
  const brass = new THREE.MeshStandardMaterial({ color: colours.brass, metalness: 1, roughness: 0.3 });
  const radius = 0.62;
  const segments = 72;
  const geometry = new THREE.CylinderGeometry(radius, radius, 0.08, segments);
  // Cap UVs default to a rotated, mirrored layout; map them straight from x/z so
  // the badge reads upright once the coin is turned to face the camera.
  const position = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let i = (segments + 1) * 2; i < position.count; i += 1) {
    const x = position.getX(i) / (radius * 2);
    const z = position.getZ(i) / (radius * 2);
    uv.setXY(i, position.getY(i) > 0 ? 0.5 + x : 0.5 - x, 0.5 - z);
  }
  const coin = new THREE.Mesh(geometry, [brass, faceMaterial, faceMaterial]);
  coin.rotation.x = Math.PI / 2;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.63, 0.035, 12, 96), brass);
  const group = new THREE.Group();
  group.add(coin, rim);
  return group;
}

function buildBean() {
  const bean = new THREE.Mesh(
    new THREE.SphereGeometry(0.1, 24, 16),
    new THREE.MeshStandardMaterial({ color: "#4b2a1b", roughness: 0.35 }),
  );
  bean.scale.set(1, 0.7, 1.4);
  return bean;
}

function buildLeaf() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.quadraticCurveTo(0.28, 0.32, 0, 0.8);
  shape.quadraticCurveTo(-0.28, 0.32, 0, 0);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.01,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 2,
    curveSegments: 16,
  });
  geometry.center();
  return new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({ color: "#4f8a4b", roughness: 0.5, side: THREE.DoubleSide }),
  );
}

function buildSteam() {
  const texture = canvasTexture(64, (ctx, size) => {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, "rgba(255, 255, 255, 0.9)");
    gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  });
  const puffs = [];
  const group = new THREE.Group();
  for (let i = 0; i < 26; i += 1) {
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false, opacity: 0 }),
    );
    group.add(sprite);
    puffs.push({ sprite, phase: i / 26, sway: Math.random() * Math.PI * 2 });
  }
  return { group, puffs };
}

const easeOutBack = (t) => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2);
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const clamp01 = (t) => Math.min(1, Math.max(0, t));

export function createCafeScene(canvas, { getProgress, reducedMotion }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = environment;
  scene.environmentIntensity = 0.55;

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
  scene.add(new THREE.HemisphereLight("#ffe9d6", colours.plum, 0.9));
  const key = new THREE.DirectionalLight("#ffd8a8", 2.4);
  key.position.set(3, 5, 5);
  const rimLight = new THREE.DirectionalLight(colours.rose, 2.2);
  rimLight.position.set(-5, 2, -4);
  scene.add(key, rimLight);

  const root = new THREE.Group();
  scene.add(root);
  const teaSet = buildTeaSet();
  root.add(teaSet);
  const steam = buildSteam();
  steam.group.position.set(0, 1.12, 0.42);
  root.add(steam.group);

  // Flat pieces sway so their tops stay readable; beans and leaves tumble freely.
  const floaters = [
    { mesh: buildMedallion(), base: [-1.15, 2.05, 0.45], rotation: [0.05, 0.25, 0], scale: 1, depth: 0.9 },
    { mesh: buildHeart(), base: [2.75, 2.35, -0.9], rotation: [0.05, 0, -0.2], scale: 0.8, depth: 0.4 },
    { mesh: buildWaffle(), base: [1.65, 2.05, -0.8], rotation: [0.75, 0, -0.2], scale: 0.72, depth: 0.6 },
    { mesh: buildMomo(), base: [2.05, 0.6, 0.3], rotation: [0.25, 0, -0.2], scale: 0.9, depth: 1 },
    { mesh: buildMomo(), base: [1.55, -0.55, 1.15], rotation: [0.2, 1, 0.25], scale: 0.68, depth: 1.3 },
    { mesh: buildPizzaSlice(), base: [-1.55, -1.25, 0.8], rotation: [-0.35, 0.2, 0.5], scale: 1.05, depth: 1.2 },
    { mesh: buildShake(), base: [0.75, -1.85, 0.4], rotation: [0.15, 0, 0.12], scale: 0.82, depth: 0.8 },
    { mesh: buildBean(), base: [-1.25, 1.35, 0.9], rotation: [0.4, 1, 0], scale: 1.1, depth: 1.4, tumble: true },
    { mesh: buildBean(), base: [2.4, -1.35, 0.6], rotation: [1, 0.2, 0.6], scale: 1.2, depth: 1.5, tumble: true },
    { mesh: buildBean(), base: [-0.6, -2.05, -0.3], rotation: [0.2, 0.8, 1], scale: 1, depth: 0.7, tumble: true },
    { mesh: buildLeaf(), base: [0.35, 2.65, 0.4], rotation: [0.5, 0.3, -0.8], scale: 0.7, depth: 1.1, tumble: true },
    { mesh: buildLeaf(), base: [-1.75, 0.15, 1.0], rotation: [-0.4, 0.6, 0.9], scale: 0.6, depth: 1.6, tumble: true },
  ].map((item, index) => {
    root.add(item.mesh);
    return {
      ...item,
      base: new THREE.Vector3(...item.base),
      phase: index * 1.7,
      speed: 0.6 + (index % 4) * 0.15,
      spin: new THREE.Vector3(0.12 + (index % 3) * 0.05, 0.2 + (index % 2) * 0.1, 0.05),
      delay: 0.25 + index * 0.06,
    };
  });

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let motionReduced = reducedMotion;
  let visible = true;
  let frameId = 0;
  let startTime = performance.now();
  let lastTime = startTime;

  function layout() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    const aspect = width / height;
    camera.aspect = aspect;
    if (aspect >= 1) {
      // Keep the still life in the right half, clear of the headline.
      const halfWidth = 9.4 * Math.tan(THREE.MathUtils.degToRad(17.5)) * aspect;
      camera.position.set(0, 0.9, 9.4);
      root.position.set(halfWidth * 0.5, 0.1, 0);
      root.scale.setScalar(Math.min(0.95, aspect / 1.6));
    } else {
      camera.position.set(0, 0.9, Math.min(17, 7.8 / aspect));
      root.position.set(0, 1.9, 0);
      root.scale.setScalar(0.92);
    }
    camera.lookAt(0, 0.4, 0);
    camera.updateProjectionMatrix();
    if (motionReduced) render(performance.now());
  }

  function render(now) {
    const elapsed = (now - startTime) / 1000;
    const delta = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    const time = motionReduced ? 0 : elapsed;
    const intro = motionReduced ? 1 : clamp01(elapsed / 1.4);
    const progress = motionReduced ? 0 : getProgress();

    const follow = 1 - Math.exp(-delta * 3.5);
    pointer.x += (pointer.tx - pointer.x) * follow;
    pointer.y += (pointer.ty - pointer.y) * follow;
    root.rotation.y = motionReduced ? 0 : pointer.x * 0.22;
    root.rotation.x = motionReduced ? 0 : pointer.y * 0.1;

    const setIntro = easeOutCubic(intro);
    teaSet.rotation.set(0.42 + progress * 0.35, -0.5 + time * 0.18 + progress * 1.8, 0);
    teaSet.position.y = (1 - setIntro) * -0.8 + progress * 0.9;
    teaSet.scale.setScalar(0.85 + 0.15 * setIntro);

    for (const item of floaters) {
      const appear = motionReduced ? 1 : clamp01((elapsed - item.delay) / 0.9);
      const bob = Math.sin(time * item.speed + item.phase) * 0.13;
      const spread = 1 + progress * 0.85;
      item.mesh.position.set(
        item.base.x * spread,
        item.base.y * spread + bob + progress * 0.9 * item.depth,
        item.base.z + progress * 2.4 * item.depth,
      );
      const sway = item.tumble ? time : Math.sin(time * item.speed * 0.8 + item.phase) * 1.6;
      item.mesh.rotation.set(
        item.rotation[0] + sway * item.spin.x + progress * item.depth,
        item.rotation[1] + sway * item.spin.y * (item.tumble ? 1 : 2),
        item.rotation[2] + sway * item.spin.z,
      );
      item.mesh.scale.setScalar(item.scale * (appear > 0 ? easeOutBack(appear) : 0));
    }

    steam.group.visible = !motionReduced;
    steam.group.position.y = 1.12 + teaSet.position.y;
    for (const puff of steam.puffs) {
      const life = (elapsed * 0.32 + puff.phase) % 1;
      puff.sprite.position.set(
        Math.sin(life * 5 + puff.sway) * 0.22 * life,
        life * 1.7,
        Math.cos(life * 3 + puff.sway) * 0.1,
      );
      puff.sprite.scale.setScalar(0.25 + life * 0.7);
      puff.sprite.material.opacity = Math.sin(life * Math.PI) * 0.22 * setIntro * (1 - progress);
    }

    renderer.render(scene, camera);
  }

  function tick(now) {
    frameId = 0;
    render(now);
    schedule();
  }

  function schedule() {
    if (motionReduced || !visible || document.hidden || frameId) return;
    frameId = requestAnimationFrame(tick);
  }

  function onPointerMove(event) {
    pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (event.clientY / window.innerHeight) * 2 - 1;
  }

  function onVisibility() {
    if (!document.hidden) {
      lastTime = performance.now();
      schedule();
    }
  }

  const resizeObserver = new ResizeObserver(layout);
  resizeObserver.observe(canvas);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      lastTime = performance.now();
      schedule();
    }
  });
  intersection.observe(canvas);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);

  layout();
  schedule();

  return {
    setReducedMotion(value) {
      motionReduced = value;
      if (!value) {
        startTime = performance.now() - 2000;
        lastTime = performance.now();
      }
      layout();
      schedule();
    },
    dispose() {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        const materials = [object.material].flat().filter(Boolean);
        for (const material of materials) {
          material.map?.dispose();
          material.dispose();
        }
      });
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
