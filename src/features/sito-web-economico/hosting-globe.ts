// Simplified geographic outlines in longitude and latitude.
const continents = [
  [[-168,65],[-146,70],[-128,69],[-118,55],[-98,51],[-83,57],[-76,63],[-59,53],[-69,44],[-82,36],[-80,26],[-89,21],[-97,19],[-105,28],[-115,30],[-126,49],[-143,58]],
  [[-98,21],[-88,20],[-83,10],[-76,8],[-80,15],[-88,17]],
  [[-80,10],[-69,12],[-59,5],[-49,1],[-35,-7],[-42,-21],[-52,-32],[-62,-49],[-69,-56],[-74,-38],[-71,-20],[-80,-5]],
  [[-59,61],[-48,60],[-31,68],[-22,77],[-42,82],[-60,77]],
  [[-17,35],[-6,37],[13,33],[31,31],[43,11],[51,11],[44,-4],[36,-11],[29,-28],[19,-35],[11,-24],[10,-10],[-1,4],[-14,6],[-18,19]],
  [[-10,36],[-8,44],[4,47],[10,56],[20,59],[29,71],[44,70],[57,66],[64,72],[92,74],[115,72],[138,71],[160,63],[178,64],[167,53],[144,49],[140,40],[125,39],[123,27],[109,20],[104,9],[98,8],[91,22],[82,24],[77,8],[71,19],[58,26],[53,15],[44,13],[37,28],[30,40],[15,39],[5,43]],
  [[-9,51],[-6,57],[-2,59],[1,52]],
  [[112,-23],[117,-16],[126,-14],[138,-17],[145,-11],[154,-26],[149,-37],[137,-38],[127,-33],[115,-35]],
  [[95,5],[105,1],[109,-6],[119,-8],[131,-4],[144,-8],[140,-2],[124,1],[116,7],[110,3]],
  [[48,-13],[50,-17],[46,-26],[43,-24]],
];

const tau = 2 * Math.PI;
const globeSize = 264;
const textureWidth = 720;
const textureHeight = 360;
const center = { x: 150, y: 105 };

export function renderHostingGlobe(canvas: HTMLCanvasElement) {
  const stage = canvas.getContext('2d');
  const sphere = document.createElement('canvas');
  sphere.width = sphere.height = globeSize;
  const surface = sphere.getContext('2d');
  const map = document.createElement('canvas');
  map.width = textureWidth;
  map.height = textureHeight;
  const texture = map.getContext('2d', { willReadFrequently: true });
  if (!stage || !surface || !texture) return;

  texture.fillStyle = '#fff';
  for (const outline of continents) {
    texture.beginPath();
    outline.forEach(([longitude, latitude], index) => {
      const x = (longitude + 180) * 2;
      const y = (90 - latitude) * 2;
      if (index === 0) texture.moveTo(x, y);
      else texture.lineTo(x, y);
    });
    texture.closePath();
    texture.fill();
  }
  texture.strokeStyle = '#ffffff88';
  for (let x = 0; x < textureWidth; x += 60) texture.fillRect(x, 0, 1, textureHeight);
  for (let y = 60; y < textureHeight; y += 60) texture.fillRect(0, y, textureWidth, 1);
  const pixels = texture.getImageData(0, 0, textureWidth, textureHeight).data;
  const frame = surface.createImageData(globeSize, globeSize);
  const normals = [];
  const tilt = .31;
  const half = globeSize / 2;
  for (let i = 0; i < globeSize * globeSize; i++) {
    const x = (i % globeSize + .5 - half) / (half - 1);
    const y = (Math.floor(i / globeSize) + .5 - half) / (half - 1);
    const distance = Math.hypot(x, y);
    if (distance > 1) continue;
    const z = Math.sqrt(1 - distance * distance);
    const localX = x * Math.cos(tilt) + y * Math.sin(tilt);
    const localY = y * Math.cos(tilt) - x * Math.sin(tilt);
    normals.push({
      offset: i * 4,
      column: (Math.atan2(localX, z) / tau + .5) * textureWidth,
      row: Math.min(textureHeight - 1, Math.floor((Math.asin(localY) / Math.PI + .5) * textureHeight)),
      brightness: .46 + .54 * Math.max(0, -.49 * x - .5 * y + .71 * z),
      alpha: Math.min(255, (1 - distance) * half * 255),
    });
  }

  const orbits = [
    { radius: 99, angle: -.35, inclination: .37, period: 15, phase: .42, size: 1 },
    { radius: 116, angle: .37, inclination: .32, period: 22, phase: 3.42, size: .82 },
    { radius: 94, angle: -1.02, inclination: .29, period: 18, phase: 5.38, size: .7 },
  ];

  function draw(time: number) {
    const spin = textureWidth * (.47 + (time / 21) % 1);
    for (const { offset, column, row, brightness, alpha } of normals) {
      const land = pixels[(row * textureWidth + Math.floor(column + spin) % textureWidth) * 4 + 3] / 255;
      frame.data[offset] = (34 + 176 * land) * brightness;
      frame.data[offset + 1] = (57 + 164 * land) * brightness;
      frame.data[offset + 2] = (65 + 44 * land) * brightness;
      frame.data[offset + 3] = alpha;
    }
    surface!.putImageData(frame, 0, 0);
    stage!.setTransform(2, 0, 0, 2, 0, 0);
    stage!.clearRect(0, 0, 300, 210);

    const satellites = orbits.map(orbit => {
      const phase = orbit.phase - time * tau / orbit.period;
      const x = orbit.radius * Math.cos(phase);
      const y = orbit.radius * Math.sin(phase) * orbit.inclination;
      return {
        x: center.x + x * Math.cos(orbit.angle) - y * Math.sin(orbit.angle),
        y: center.y + x * Math.sin(orbit.angle) + y * Math.cos(orbit.angle),
        depth: Math.sin(phase),
        size: orbit.size,
        angle: orbit.angle,
      };
    });

    for (const front of [false, true]) {
      for (const { radius, inclination, angle } of orbits) {
        stage!.beginPath();
        stage!.ellipse(center.x, center.y, radius, radius * inclination, angle, front ? 0 : Math.PI, front ? Math.PI : tau);
        stage!.strokeStyle = front ? '#18292e70' : '#18292e3d';
        stage!.lineWidth = .85;
        stage!.stroke();
      }
      for (const satellite of satellites) {
        if ((satellite.depth >= 0) !== front) continue;
        const { x, y, size, angle, depth } = satellite;
        stage!.save();
        stage!.translate(x, y);
        stage!.rotate(angle);
        stage!.scale(size * (1 + depth * .13), size);
        stage!.fillStyle = '#254854';
        stage!.strokeStyle = '#15272e';
        stage!.lineWidth = .9;
        for (const side of [-1, 1]) {
          stage!.beginPath();
          stage!.moveTo(side * 4, -2);
          stage!.lineTo(side * 11, -4);
          stage!.lineTo(side * 11, 1);
          stage!.lineTo(side * 4, 3);
          stage!.closePath();
          stage!.fill();
          stage!.stroke();
        }
        stage!.fillStyle = '#18292e';
        stage!.fillRect(-3, -2, 7, 7);
        stage!.fillStyle = '#f6f8e6';
        stage!.fillRect(-4, -4, 7, 7);
        stage!.strokeRect(-4, -4, 7, 7);
        stage!.restore();
      }
      if (!front) stage!.drawImage(sphere, center.x - 66, center.y - 66, 132, 132);
    }
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let request = 0;
  let lastFrame: number | undefined;
  let time = 0;
  function animate(now: number) {
    if (lastFrame === undefined || now - lastFrame >= 1000 / 32) {
      time += lastFrame === undefined ? 0 : Math.min(now - lastFrame, 100) / 1000;
      lastFrame = now;
      draw(time);
    }
    request = requestAnimationFrame(animate);
  }
  function syncMotion() {
    cancelAnimationFrame(request);
    lastFrame = undefined;
    if (visible && !reduced.matches && !document.hidden) request = requestAnimationFrame(animate);
  }

  draw(0);
  canvas.hidden = false;
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMotion();
  });
  observer.observe(canvas);
  reduced.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
}
