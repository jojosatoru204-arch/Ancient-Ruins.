import * as THREE from 'three';

export function createRenderer(canvas, maxRatio, onResize) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, maxRatio));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  const resize = () => {
    renderer.setSize(innerWidth, innerHeight, false);
    onResize(innerWidth / innerHeight);
  };
  addEventListener('resize', resize);
  resize();
  return renderer;
}
