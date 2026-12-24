export function createInput() {
  const stick = { x: 0, y: 0 };
  const keys = new Set(), pressed = new Set();
  addEventListener('keydown', e => { keys.add(e.code); if (!e.repeat) pressed.add(e.code); });
  addEventListener('keyup', e => keys.delete(e.code));
  addEventListener('blur', () => keys.clear());
  const axis = (neg, pos) => (keys.has(pos) ? 1 : 0) - (keys.has(neg) ? 1 : 0);
  return {
    setStick(x, y) { stick.x = x; stick.y = y; },
    // Đổi hướng màn hình sang hướng trong thế giới theo góc camera (radian)
    move(yaw) {
      const sx = stick.x || axis('KeyA', 'KeyD');
      const sy = stick.y || axis('KeyW', 'KeyS');
      const len = Math.hypot(sx, sy);
      if (!len) return { x: 0, z: 0, mag: 0 };
      const c = Math.cos(yaw), s = Math.sin(yaw);
      return { x: (c * sx + s * sy) / len, z: (-s * sx + c * sy) / len, mag: Math.min(1, len) };
    },
    consume(action) { return pressed.delete(action); }
  };
}
