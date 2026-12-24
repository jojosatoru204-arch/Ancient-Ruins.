import * as THREE from 'three';

export function createCamera(cfg) {
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  const yaw = THREE.MathUtils.degToRad(cfg.cameraYaw);
  const pitch = THREE.MathUtils.degToRad(cfg.cameraPitch);
  const offset = new THREE.Vector3(Math.cos(pitch) * Math.sin(yaw), Math.sin(pitch), Math.cos(pitch) * Math.cos(yaw)).multiplyScalar(30);
  const focus = new THREE.Vector3();
  return {
    cam, yaw,
    resize(aspect) {
      const h = cfg.viewHeight / 2;
      cam.left = -h * aspect; cam.right = h * aspect; cam.top = h; cam.bottom = -h;
      cam.updateProjectionMatrix();
    },
    follow(target, dt) {
      focus.lerp(target, 1 - Math.exp(-8 * dt));
      cam.position.copy(focus).add(offset);
      cam.lookAt(focus);
    }
  };
}
