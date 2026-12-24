const RADIUS = 60, DEAD = 0.12;
export function createJoystick(input) {
  const zone = document.getElementById('stickZone');
  const base = document.getElementById('stick');
  const knob = base.firstElementChild;
  let id = null, ox = 0, oy = 0;
  const release = e => {
    if (e.pointerId !== id) return;
    id = null; base.hidden = true; input.setStick(0, 0);
  };
  zone.addEventListener('pointerdown', e => {
    if (id !== null) return;
    id = e.pointerId; ox = e.clientX; oy = e.clientY;
    zone.setPointerCapture(id);
    base.style.left = ox + 'px'; base.style.top = oy + 'px';
    knob.style.transform = ''; base.hidden = false;
  });
  zone.addEventListener('pointermove', e => {
    if (e.pointerId !== id) return;
    let x = (e.clientX - ox) / RADIUS, y = (e.clientY - oy) / RADIUS;
    const len = Math.hypot(x, y);
    if (len > 1) { x /= len; y /= len; }
    knob.style.transform = `translate(${x * RADIUS}px,${y * RADIUS}px)`;
    input.setStick(len < DEAD ? 0 : x, len < DEAD ? 0 : y);
  });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) zone.addEventListener(t, release);
  document.addEventListener('visibilitychange', () => { id = null; base.hidden = true; input.setStick(0, 0); });
}
