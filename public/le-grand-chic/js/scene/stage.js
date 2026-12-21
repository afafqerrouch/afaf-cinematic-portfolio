// Stage = één vast WebGL-canvas over de hele pagina (renderer, camera, licht).
// Alle 3D-objecten (de carnets) leven hierin; de HTML ligt erboven of eronder.
import * as THREE from 'three';

export function createStage(canvas) {
  // WebGL kan ontbreken (oude toestellen) → gooit een fout, die vangen we in lgc-motion.js
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // max 2× = scherp maar niet te zwaar
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;                    // kleuren van de beelden zo echt mogelijk

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  // Licht: zacht key light linksboven + hemisfeer (lucht/grond) voor de schaduwkant
  // (fase 8: iets feller, zodat het 3D-carnet even licht oogt als de vlakke kaartafbeelding)
  const hemi = new THREE.HemisphereLight(0xffffff, 0xe6dccd, 2.6);
  const key = new THREE.DirectionalLight(0xffffff, 1.25);
  key.position.set(-4, 5, 6);
  scene.add(hemi, key);

  const state = { width: 1, height: 1, visW: 1, visH: 1, aspect: 1, active: true };

  // zichtbare breedte/hoogte (in 3D-eenheden) op diepte z = 0
  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    state.width = w; state.height = h; state.aspect = w / h;
    state.visH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    state.visW = state.visH * state.aspect;
    listeners.forEach(fn => fn(state));
  }
  const listeners = [];
  window.addEventListener('resize', resize);

  // 3D-punt → schermpixels (voor de kleurcirkel en later de landing op de kaart)
  const v = new THREE.Vector3();
  function toScreen(obj) {
    obj.getWorldPosition(v).project(camera);
    return { x: (v.x + 1) / 2 * state.width, y: (1 - v.y) / 2 * state.height };
  }

  // schermpixels → genormaliseerde coördinaten voor raycasting (klik op een carnet)
  const raycaster = new THREE.Raycaster();
  function pick(clientX, clientY, objects) {
    const ndc = new THREE.Vector2(clientX / state.width * 2 - 1, -(clientY / state.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    return raycaster.intersectObjects(objects, true)[0] || null;
  }

  // schermpixels → 3D-punt op diepte z = 0 (voor objecten die een HTML-vak volgen)
  function toWorld(px, py) {
    return { x: (px / state.width - 0.5) * state.visW, y: -(py / state.height - 0.5) * state.visH };
  }

  // `active` = de reis heeft het canvas nodig; `keep` = andere onderdelen (parcours) die renderen vragen
  state.keep = 0;
  let wasOn = true;
  function render() {
    const on = state.active || state.keep > 0;
    if (on) renderer.render(scene, camera);
    else if (wasOn) renderer.clear();            // één keer leegmaken als er niets meer te zien is
    wasOn = on;
  }

  resize();
  return { THREE, renderer, scene, camera, state, render, resize, onResize: fn => { listeners.push(fn); fn(state); }, toScreen, toWorld, pick };
}
