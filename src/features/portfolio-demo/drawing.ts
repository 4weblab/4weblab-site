import { woods, type Config } from './quote';

export function woodGrain(canvas: HTMLCanvasElement, tone: string) {
  const ctx = canvas.getContext('2d')!,
    w = canvas.width,
    h = canvas.height;
  let seed = 213;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  ctx.fillStyle = tone;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 3 ? '#3d1c0c0a' : '#ffeecc12';
    ctx.fillRect(0, (h * i) / 8, w, h / 8);
  }
  for (let n = 0; n < h * 3; n++) {
    const y = rand() * h;
    ctx.beginPath();
    ctx.moveTo(-2, y);
    for (let i = 0; i <= 60; i++) {
      const x = (w * i) / 60;
      ctx.lineTo(
        x,
        y +
          Math.sin(i * 0.18 + y * 0.07) * h * 0.009 +
          Math.sin(i * 0.04 + y * 0.12) * h * 0.009 +
          rand() * 1.8,
      );
    }
    ctx.lineWidth = 0.25 + rand() * 2;
    ctx.strokeStyle = rand() > 0.45 ? '#3e190911' : '#fff3c518';
    ctx.stroke();
  }
}

export function draw(canvas: HTMLCanvasElement, c: Config) {
  const ctx = canvas.getContext('2d')!;
  canvas.setAttribute(
    'aria-label',
    'Piano in ' +
      woods[c.wood].name +
      ' da ' +
      c.length +
      ' per ' +
      c.width +
      ' centimetri' +
      (c.hole ? ' con passacavi' : ''),
  );
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, 600, 350);
  const scale = Math.min(466 / (c.length + c.width), 212 / (0.34 * c.length + 0.55 * c.width));
  const l = c.length * scale,
    w = c.width * scale,
    t = Math.max(8, 3 * scale);
  const x = 300 - (l + w) / 2,
    y = 160 + (0.34 * l - 0.55 * w) / 2;
  const pts = [
    [x, y],
    [x + l, y - 0.34 * l],
    [x + l + w, y - 0.34 * l + 0.55 * w],
    [x + w, y + 0.55 * w],
  ];
  function face(points: number[][], color: string) {
    ctx.beginPath();
    points.forEach(([a, b]) => ctx.lineTo(a, b));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }
  const down = ([x, y]: number[]) => [x, y + t];
  ctx.save();
  ctx.shadowBlur = 12;
  ctx.shadowOffsetX = 2;
  ctx.shadowOffsetY = 4;
  ctx.shadowColor = 'rgba(0, 0, 0, .08)';
  face(pts.map(down), '#61442d');
  ctx.restore();
  const texture = document.createElement('canvas');
  texture.width = 1040;
  texture.height = 480;
  woodGrain(texture, woods[c.wood].tone);
  for (const [i, j, shade] of [
    [0, 3, 0.44],
    [3, 2, 0.22],
  ]) {
    const side = [pts[i], pts[j], down(pts[j]), down(pts[i])];
    face(side, woods[c.wood].tone);
    face(side, 'rgba(39,12,4,' + shade + ')');
  }
  ctx.save();
  ctx.transform(1, -0.34, 1, 0.55, x, y);
  ctx.drawImage(texture, 0, 0, l, w);
  const glow = ctx.createLinearGradient(0, 0, l, w);
  glow.addColorStop(0, c.oil ? '#ff9b000d' : '#fff7dd52');
  glow.addColorStop(1, c.oil ? '#6c2f021c' : '#fff7dd30');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, l, w);
  if (c.hole) {
    ctx.beginPath();
    ctx.arc(l * 0.82, w * 0.2, Math.max(5, 3 * scale), 0, 2 * Math.PI);
    ctx.fillStyle = '#32221a';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#e3c9a9';
    ctx.stroke();
  }
  ctx.restore();
  function quote(a: number[], b: number[], value: number, offset: number) {
    ctx.save();
    ctx.translate(a[0], a[1] + t);
    ctx.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]));
    const len = Math.hypot(b[1] - a[1], b[0] - a[0]);
    ctx.strokeStyle = '#655548';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(0, offset);
    ctx.lineTo(len, offset);
    for (const z of [0, len]) {
      ctx.moveTo(z, offset - 6);
      ctx.lineTo(z, offset + 6);
    }
    ctx.stroke();
    ctx.fillStyle = '#44362d';
    ctx.font = '600 17px DM, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(value + ' cm', len / 2, offset + 21);
    ctx.restore();
  }
  quote(pts[0], pts[3], c.width, 17);
  quote(pts[3], pts[2], c.length, 17);
}
