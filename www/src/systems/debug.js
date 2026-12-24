import * as THREE from 'three';

export function createDebug(scene, renderer, colliders, warnings) {
  const el = document.getElementById('dbg');
  const lines = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: 0xE2703A, wireframe: true });
  for (const c of colliders) {
    const box = c.minX !== undefined;
    const m = new THREE.Mesh(box ? new THREE.BoxGeometry(c.maxX - c.minX, 0.1, c.maxZ - c.minZ) : new THREE.CylinderGeometry(c.r, c.r, 0.1, 12), mat);
    m.position.set(box ? (c.minX + c.maxX) / 2 : c.x, 0.06, box ? (c.minZ + c.maxZ) / 2 : c.z);
    lines.add(m);
  }
  lines.visible = false; scene.add(lines);
  document.getElementById('dbgBtn').onclick = () => { el.hidden = !el.hidden; lines.visible = !el.hidden; };
  let time = 0, frames = 0;
  return {
    tick(dt, body) {
      time += dt; frames++;
      if (time < 0.5) return;
      const info = renderer.info.render;
      el.textContent = [`FPS ${Math.round(frames / time)}`, `Draw ${info.calls}`, `Tam giác ${info.triangles}`, `Vị trí ${body.x.toFixed(1)}, ${body.z.toFixed(1)}`, ...warnings].join('\n');
      time = 0; frames = 0;
    }
  };
}
