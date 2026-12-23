import { models, euros, specs, estimate, number } from './range';
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const state = { angle: -0.7, view: -0.49, index: 2, progress: 0, values: {}, paused: reduce.matches };
let refresh = () => {};
const menu = (open) => {
  $('header').classList.toggle('open', open);
  $('#toggle').setAttribute('aria-expanded', String(open));
};
$('#toggle').onclick = () => menu($('#toggle').getAttribute('aria-expanded') !== 'true');
$('header').addEventListener('click', (e) => {
  if (e.target.closest('a')) menu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') menu(false);
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('header')) menu(false);
});

const seq = $('.sequence'),
  stage = $('.stage'),
  chapters = all('.chapter'),
  ticks = all('.ticks a');
let frame = 0,
  previous = -1;
function scroll() {
  frame = 0;
  $('header').classList.toggle('solid', window.scrollY > 38);
  const p = Math.max(0, Math.min(4, -seq.getBoundingClientRect().top / Math.max(1, $('.marker').offsetTop)));
  if (state.progress === p && previous !== -1) return;
  state.progress = p;
  const opacity = reduce.matches ? Number(p < 0.5) : Math.min(1, Math.max(0, (0.91 - p) / 0.66));
  stage.style.setProperty('--hero', String(opacity));
  $('.hero').inert = p >= 0.56;
  $('.breakdown').inert = p < 0.56;
  const current = Math.max(0, Math.round(p) - 1);
  if (current !== previous) {
    chapters.forEach((c, i) => {
      c.classList.toggle('active', i === current);
      ticks[i].classList.toggle('active', i === current);
    });
    previous = current;
  }
  refresh();
}
function update() {
  if (!frame) frame = requestAnimationFrame(scroll);
}
window.addEventListener('scroll', update, { passive: true });
window.addEventListener('resize', update);
scroll();

const choices = all('.choices button');
function show(i) {
  state.index = i;
  const model = models[i];
  choices.forEach((button, j) => button.setAttribute('aria-pressed', String(i === j)));
  $('#name').textContent = 'AERIS ' + model.name;
  $('#about').textContent = model.copy;
  $('#price').textContent = euros(model.price);
  all('[data-spec]').forEach((x) => (x.textContent = specs[Number(x.dataset.spec)][1](model)));
  refresh();
}
choices.forEach((b, i) => (b.onclick = () => show(i)));
show(2);
all('[data-turn]').forEach(
  (b) =>
    (b.onclick = () => {
      state.angle += (Number(b.dataset.turn) * Math.PI) / 6;
      refresh();
    }),
);
for (const [el, key] of [
  [$('#product'), 'angle'],
  [$('#garden'), 'view'],
]) {
  let start = 0,
    origin = 0;
  el.onpointerdown = (e) => {
    if (!e.isPrimary) return;
    el.setPointerCapture(e.pointerId);
    start = e.clientX;
    origin = state[key];
  };
  el.onpointermove = (e) => {
    if (el.hasPointerCapture(e.pointerId)) {
      state[key] = origin + ((e.clientX - start) * Math.PI * 2) / el.clientWidth;
      refresh();
    }
  };
}
const selectors = all('select');
function compare(changed) {
  if (selectors[0].value === selectors[1].value)
    selectors[1 - changed].selectedIndex = (selectors[changed].selectedIndex + 1) % models.length;
  all('tbody tr').forEach((row, i) => {
    const values = selectors.map((s) => specs[i][1](models[s.selectedIndex]));
    values.forEach((v, j) => (row.cells[j + 1].textContent = v));
    row.classList.toggle('diff', values[0] !== values[1]);
  });
}
selectors.forEach((el, i) => (el.onchange = () => compare(i)));
compare(0);

function configure() {
  all('input[type="range"]').forEach((el) => {
    const value = Number(el.value);
    state.values[el.id] = value;
    const out = $('output[for="' + el.id + '"]');
    out.value = number(value) + (el.id === 'area' ? ' ' : '') + out.dataset.unit;
    el.setAttribute('aria-valuetext', out.value);
  });
  const { area, slope, trees, zones } = state.values;
  const { model, base, extra, total } = estimate(state.values);
  const name = 'AERIS ' + model.name;
  $('#result').textContent = name;
  $('#why').textContent =
    'Il primo modello della gamma adatto ai valori scelti. Copre fino a ' +
    number(model.area) +
    ' m² con pendenze fino al ' +
    model.slope +
    '%. ' +
    (trees > 3
      ? 'Con più di tre ostacoli suggeriamo il LiDAR.'
      : trees
        ? 'Per gli ostacoli abbiamo incluso la visione con telecamera.'
        : '');
  $('#robot-cost').textContent = euros(model.price);
  $('#base').textContent = euros(base);
  $('#extra').textContent = euros(extra);
  $('#total').textContent = euros(total);
  $('.selection').textContent =
    name +
    ' · ' +
    number(area) +
    ' m² · Pendenza ' +
    slope +
    '% · Ostacoli ' +
    trees +
    ' · Zone ' +
    zones +
    '. Robot ' +
    euros(model.price) +
    ', installazione ' +
    euros(extra + base) +
    '. Totale stimato ' +
    euros(total) +
    '.';
  refresh();
}
all('input[type=range]').forEach((el) => (el.oninput = configure));
configure();
function pause(value) {
  state.paused = value;
  $('#pause').textContent = value ? 'Avvia robot' : 'Pausa';
  refresh();
}
$('#pause').onclick = () => pause(!state.paused);
reduce.addEventListener('change', () => pause(reduce.matches));
pause(state.paused);

const modal = $('dialog');
$('#request').onclick = () => modal.showModal();
$('.close').onclick = () => modal.close();
function reset(form) {
  form.reset();
  form.querySelector('[role=status]').textContent = '';
}
modal.onclose = () => reset(modal.querySelector('form'));
for (const form of all('form')) {
  form.onsubmit = (e) => e.preventDefault();
  form.querySelector('button').onclick = () => {
    if (!form.reportValidity()) return;
    reset(form);
    form.querySelector('[role=status]').textContent =
      'Simulazione completata. Nessuna richiesta è stata inviata.';
  };
  form.oninput = () => (form.querySelector('[role=status]').textContent = '');
}
window.addEventListener('pagehide', () => all('form').forEach(reset));

import('./scenes')
  .then(({ initScenes }) => {
    refresh = initScenes(state, reduce);
    refresh();
  })
  .catch(() => {
    document.body.classList.add('static');
    $('.spin').hidden = true;
    $('#pause').hidden = true;
    $('.plot span').textContent = 'Vista statica · 3D non disponibile';
  });
