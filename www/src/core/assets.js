import * as THREE from 'three';

function placeholder(color) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = color; g.fillRect(0, 0, 64, 64);
  g.fillStyle = '#00000022'; g.fillRect(0, 0, 32, 32); g.fillRect(32, 32, 32, 32);
  return c;
}

const loadImage = src => new Promise(resolve => {
  const img = new Image();
  img.onload = () => resolve(img);
  img.onerror = () => resolve(null);
  img.src = src;
});

export function createAssets() {
  const store = new Map();
  const warnings = [];
  return {
    warnings,
    async load(manifest, onProgress) {
      let done = 0;
      await Promise.all(manifest.map(async a => {
        let img = await loadImage(a.path);
        if (!img) warnings.push(`Thiếu ${a.id}: dùng placeholder`);
        else if (img.width !== a.width || img.height !== a.height) warnings.push(`${a.id}: ${img.width}x${img.height}, cần ${a.width}x${a.height}`);
        const tex = new THREE.Texture(img || placeholder(a.fallback));
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        tex.needsUpdate = true;
        store.set(a.id, tex);
        onProgress?.(++done / manifest.length);
      }));
    },
    get: id => store.get(id)
  };
}
