const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function pushOut(body, c) {
  const isBox = c.minX !== undefined;
  const px = isBox ? clamp(body.x, c.minX, c.maxX) : c.x;
  const pz = isBox ? clamp(body.z, c.minZ, c.maxZ) : c.z;
  const min = body.r + (isBox ? 0 : c.r);
  const dx = body.x - px, dz = body.z - pz, d = Math.hypot(dx, dz);
  if (d >= min) return;
  if (d > 1e-6) { body.x = px + dx / d * min; body.z = pz + dz / d * min; return; }
  if (!isBox) { body.x += min; return; }
  // Tâm nằm trong hộp: thoát qua cạnh gần nhất
  const exits = [['x', c.minX - body.r], ['x', c.maxX + body.r], ['z', c.minZ - body.r], ['z', c.maxZ + body.r]];
  const [axis, value] = exits.sort((a, b) => Math.abs(body[a[0]] - a[1]) - Math.abs(body[a[0]] - b[1]))[0];
  body[axis] = value;
}

export function createCollision(colliders) {
  return {
    colliders,
    moveCircle(body, dx, dz) {
      const steps = Math.max(1, Math.ceil(Math.hypot(dx, dz) / (body.r * 0.5)));
      for (let i = 0; i < steps; i++) {
        body.x += dx / steps; body.z += dz / steps;
        for (let k = 0; k < 2; k++) for (const c of colliders) pushOut(body, c);
      }
    }
  };
}
