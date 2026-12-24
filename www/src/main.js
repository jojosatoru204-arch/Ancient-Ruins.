import * as THREE from 'three';
import { createEvents } from './core/events.js';
import { createAssets } from './core/assets.js';
import { createInput } from './core/input.js';
import { createLoop } from './core/loop.js';
import { createRenderer } from './core/renderer.js';
import { createCamera } from './core/camera.js';
import { createCollision } from './systems/collision.js';
import { createDebug } from './systems/debug.js';
import { createJoystick } from './ui/joystick.js';

const json = async p => { const r = await fetch(p); if (!r.ok) throw new Error(`${p}: ${r.status}`); return r.json(); };
const cfg = await json('./data/config.json');
const assets = createAssets();
await assets.load(await json('./data/assets.json'));

const scene = new THREE.Scene();
scene.background = new THREE.Color('#24303A');
scene.add(new THREE.HemisphereLight('#8FA6C2', '#3A3226', 1.2));
const sun = new THREE.DirectionalLight('#FFE0B0', 2);
sun.position.set(-8, 14, 4); sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16 });
scene.add(sun);

const tex = assets.get('tex_ground_forest');
tex.repeat.set(8, 8);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), new THREE.MeshStandardMaterial({ map: tex }));
ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

const colliders = [];
const stone = new THREE.MeshStandardMaterial({ color: '#9A958A', flatShading: true });
function add(geo, x, y, z) {
  const m = new THREE.Mesh(geo, stone);
  m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; scene.add(m);
}
function wall(x, z, w, d, h) {
  add(new THREE.BoxGeometry(w, h, d), x, h / 2, z);
  colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
}
function pillar(x, z, r, h) {
  add(new THREE.CylinderGeometry(r * 0.85, r, h, 8), x, h / 2, z);
  colliders.push({ x, z, r });
}
// Tường bao: hai cạnh phía camera để thấp cho khỏi che
wall(-12, 0, 0.6, 24, 2); wall(0, -12, 24, 0.6, 2);
wall(12, 0, 0.6, 24, 0.4); wall(0, 12, 24, 0.6, 0.4);
wall(-3, -2, 4, 0.8, 1.4); wall(3, 3, 0.8, 4, 1.4);
for (const [x, z] of [[2, -3], [5, -3], [-4, 4], [-4, 7]]) pillar(x, z, 0.5, 2.6);

const player = new THREE.Group();
const bodyMesh = new THREE.Mesh(new THREE.CapsuleGeometry(cfg.playerRadius, 1, 4, 10), new THREE.MeshStandardMaterial({ color: '#A8433A' }));
bodyMesh.position.y = 0.85; bodyMesh.castShadow = true;
const nose = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.35, 8), new THREE.MeshStandardMaterial({ color: '#E3B66B' }));
nose.rotation.x = Math.PI / 2; nose.position.set(0, 1.2, 0.42);
player.add(bodyMesh, nose); scene.add(player);

const events = createEvents();
const input = createInput();
createJoystick(input);
const world = createCollision(colliders);
const camera = createCamera(cfg);
const renderer = createRenderer(document.getElementById('game'), cfg.maxPixelRatio, a => camera.resize(a));
const debug = createDebug(scene, renderer, colliders, assets.warnings);
const ctx = { cfg, events, assets, input, world };

const body = { x: 0, z: 0, r: cfg.playerRadius };
const prev = { x: 0, z: 0 };
let facing = camera.yaw;

function update(dt) {
  prev.x = body.x; prev.z = body.z;
  const m = ctx.input.move(camera.yaw);
  if (!m.mag) return;
  const speed = m.mag > cfg.runThreshold ? cfg.runSpeed : cfg.walkSpeed;
  ctx.world.moveCircle(body, m.x * speed * dt, m.z * speed * dt);
  facing = Math.atan2(m.x, m.z);
}
function render(alpha, dt) {
  player.position.set(prev.x + (body.x - prev.x) * alpha, 0, prev.z + (body.z - prev.z) * alpha);
  const turn = Math.atan2(Math.sin(facing - player.rotation.y), Math.cos(facing - player.rotation.y));
  player.rotation.y += turn * (1 - Math.exp(-15 * dt));
  camera.follow(player.position, dt);
  renderer.render(scene, camera.cam);
  debug.tick(dt, body);
}
createLoop(update, render).start();
