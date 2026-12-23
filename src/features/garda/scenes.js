import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { robot, mesh } from './robot.js';
import { garden } from './garden.js';

function light(scene, x, y, z, color, intensity) {
  const sun = new T.DirectionalLight(color, intensity);
  sun.position.set(x, y, z);
  scene.add(sun);
  return sun;
}
function contact(scene) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const c = canvas.getContext('2d'),
    g = c.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(12,18,17,.75)');
  g.addColorStop(0.58, 'rgba(20,25,22,.42)');
  g.addColorStop(1, 'rgba(20,25,22,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, 256, 256);
  const plane = mesh(
    scene,
    new T.PlaneGeometry(5.1, 6.1),
    new T.MeshBasicMaterial({ transparent: true, map: new T.CanvasTexture(canvas), depthWrite: false }),
    0,
    0,
    0,
  );
  plane.rotation.x = -Math.PI / 2;
  return plane;
}
export function initScenes(state, reduce) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(1);
  const pmrem = new T.PMREMGenerator(renderer),
    room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.05).texture;
  room.dispose();
  pmrem.dispose();
  const scenes = new Map();
  let activeRAF = 0,
    last = 0,
    clock = 0,
    dirty = true;
  function queue() {
    if (!activeRAF) activeRAF = requestAnimationFrame(draw);
  }
  function refresh() {
    dirty = true;
    queue();
  }
  function create(canvas) {
    const scene = new T.Scene(),
      camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 90);
    const ctx = canvas.getContext('2d');
    const plot = canvas.id === 'garden',
      cut = canvas.id === 'cut';
    let prevModel = -1,
      gardenView,
      product,
      shadow;
    const library = [];
    const key = light(scene, 5, 9, 6, 0xfff6e8, plot ? 2.45 : 1.33);
    if (plot) {
      scene.add(new T.HemisphereLight(0xfff7ea, 0xd7e3ed, 1.66));
      key.castShadow = true;
      Object.assign(key.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 0.25, far: 34 });
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.normalBias = 0.018;
      gardenView = garden(scene);
      scene.traverse((m) => {
        if (m.isMesh) m.castShadow = m.receiveShadow = true;
      });
    } else {
      scene.environment = env;
      scene.environmentIntensity = 0.48;
      light(scene, -5, 2, -3, 0xe3f6ff, 1.3);
      light(scene, -4, 4, 3, 0xd9eaff, 0.55);
      shadow = contact(scene);
    }
    function render() {
      const density = Math.min(1.75, devicePixelRatio);
      const w = Math.round(canvas.clientWidth * density),
        h = Math.round(canvas.clientHeight * density);
      if (!w || !h) return;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const aspect = w / h;
      let height, target;
      if (plot) {
        gardenView.update(state.values);
        gardenView.island.rotation.y = state.view;
        gardenView.tick(clock);
        camera.position.set(0, 15, 17);
        height = Math.max(
          11.9 + Math.sqrt(state.values.area / 5000) * (1.3 + state.values.slope * 0.039),
          15.3 / aspect,
        );
        target = 0.45;
      } else {
        const id = cut ? 2 : state.index;
        if (prevModel !== id) {
          if (product) product.root.visible = false;
          product = library[id] ??= robot(scene, id);
          product.root.visible = true;
          prevModel = id;
        }
        const t = cut ? T.MathUtils.smoothstep(state.progress, 1, 3.8) : 0;
        product.explode(t);
        shadow.position.y = -1.87 * t;
        shadow.material.opacity = 1 - 0.6 * t;
        product.root.rotation.y = cut
          ? -0.61 + (reduce.matches ? 0 : (state.progress - 1) * 0.376)
          : state.angle;
        camera.position.set(0, 4.6 + 1.35 * t, 12);
        target = cut ? 0.87 + 0.31 * t : 0.52;
        height = Math.max((cut ? 4.7 : 4.85) + t * 3.1, (cut ? 6.58 : 6.25) / aspect);
      }
      camera.lookAt(0, target, 0);
      camera.top = height / 2;
      camera.bottom = -height / 2;
      camera.right = (height * aspect) / 2;
      camera.left = -camera.right;
      camera.updateProjectionMatrix();
      renderer.shadowMap.enabled = plot;
      renderer.toneMapping = plot ? T.NoToneMapping : T.NeutralToneMapping;
      if (renderer.domElement.width !== w || renderer.domElement.height !== h) renderer.setSize(w, h, false);
      renderer.render(scene, camera);
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(renderer.domElement, 0, 0);
      canvas.classList.add('rendered');
    }
    return render;
  }
  function draw(now) {
    activeRAF = 0;
    const moving = !state.paused && scenes.has('garden');
    if (moving && !dirty && now - last < 40) {
      queue();
      return;
    }
    if (moving) clock += Math.min(90, now - last) / 22500;
    last = now;
    for (const [id, render] of scenes) {
      if (!dirty && id !== 'garden') continue;
      if (id === 'cut' && state.progress < 0.05) continue;
      render();
    }
    dirty = false;
    if (moving) queue();
  }
  const renderers = new Map();
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) {
        if (!renderers.has(target.id)) renderers.set(target.id, create(target));
        scenes.set(target.id, renderers.get(target.id));
      } else scenes.delete(target.id);
    }
    refresh();
  });
  const resize = new ResizeObserver(refresh);
  document.querySelectorAll('canvas').forEach((el) => {
    observer.observe(el);
    resize.observe(el);
  });
  return refresh;
}
