const STEP = 1 / 60;
export function createLoop(update, render) {
  let last = 0, acc = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = last ? Math.min((now - last) / 1000, 0.1) : STEP;
    last = now; acc += dt;
    while (acc >= STEP) { update(STEP); acc -= STEP; }
    render(acc / STEP, dt);
  }
  document.addEventListener('visibilitychange', () => { last = 0; acc = 0; });
  return { start: () => requestAnimationFrame(frame) };
}
