import { demo, notify } from './local';

const days = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì'];
const machines = ['Vega', 'Orion', 'Atlas', 'Nova'];
const types = ['Fresatura', 'Foratura', 'Finitura'];
// Slot 0–19 in ordine di macchina e giorno. -1 identifica la coda.
const jobs: [string, number, number, number][] = [
  ['Flange motore', 0, 5, 0],
  ['Staffa telaio', 1, 3, 1],
  ['Boccole', 2, 4, 1],
  ['Piastre guida', 0, 6, 2],
  ['Supporti asse', 1, 4, 4],
  ['Corpi valvola', 1, 4, 5],
  ['Carter pompa', 0, 8, 6],
  ['Distanziali', 2, 5, 8],
  ['Basette', 0, 6, 9],
  ['Anelli tenuta', 2, 6, 10],
  ['Giunti', 1, 3, 11],
  ['Mozzi ruota', 0, 5, 12],
  ['Flange riduttore', 1, 2, 14],
  ['Dime di presa', 0, 7, 13],
  ['Piastre base', 0, 4, 16],
  ['Perni guida', 2, 3, 17],
  ['Collettori', 1, 5, 18],
  ['Coperture', 2, 6, 19],
  ['Supporti cambio', 0, 4, -1],
  ['Bielle', 2, 3, -1],
  ['Dischi freno', 1, 2, -1],
];
const id = <T extends HTMLElement = HTMLElement>(name: string) => document.getElementById(name) as T;
const panel = id<HTMLDialogElement>('move'),
  day = id<HTMLSelectElement>('day'),
  machine = id<HTMLSelectElement>('machine');
const board = id('grid'),
  pool = id('pool');
const hours = (list: number[], slot: number, skip = -1) =>
  list.reduce((sum, s, i) => sum + (s === slot && i !== skip ? jobs[i][2] : 0), 0);
const valid = (data: number[]) =>
  Array.isArray(data) &&
  data.length === jobs.length &&
  data.every((s) => Number.isInteger(s) && s >= -1 && s < 20 && (s < 0 || hours(data, s) <= 8));
let activeDay = 0,
  selected = -1;
const state = demo(
  'ritmo',
  jobs.map((j) => j[3]),
  valid,
  (data) => {
    state.data = data;
    activeDay = 0;
    render();
  },
);
const date = (d: number) => days[d] + ' ' + (15 + d);
const name = (m: number) => machines[m] + ' · CNC 0' + (m + 1);
const mobile = matchMedia('(max-width: 860px)');
const getSlot = () => Number(machine.value) * 5 + Number(day.value);
days.forEach((_, i) => {
  day.add(new Option(date(i), String(i)));
  const tab = document.createElement('button');
  tab.innerHTML = days[i].slice(0, 3) + '<b>' + (15 + i) + '</b>';
  tab.onclick = () => {
    activeDay = i;
    displayDay();
  };
  id('days').append(tab);
});
machines.forEach((_, i) => machine.add(new Option(name(i), String(i))));
function displayDay() {
  id('days')
    .querySelectorAll('button')
    .forEach((el, i) => el.setAttribute('aria-pressed', String(i === activeDay)));
  board
    .querySelectorAll<HTMLElement>('[data-slot]')
    .forEach((cell) => cell.classList.toggle('visible', Number(cell.dataset.slot) % 5 === activeDay));
}
function card(i: number) {
  const [title, type, time] = jobs[i],
    slot = state.data[i];
  const el = document.createElement('button');
  el.className = 'job type' + type;
  el.draggable = true;
  el.dataset.job = String(i);
  el.setAttribute(
    'aria-label',
    [
      title,
      types[type],
      time + ' ore',
      slot < 0 ? 'Da pianificare' : name(Math.floor(slot / 5)) + ' ' + date(slot % 5),
    ].join(', '),
  );
  el.innerHTML = '<strong>' + title + '</strong><span>OP-' + (1240 + i) + '</span><b>' + time + ' h</b>';
  el.onclick = () => edit(i);
  el.ondragstart = (e) => {
    e.dataTransfer!.effectAllowed = 'move';
    e.dataTransfer!.setData('text/plain', String(i));
    el.classList.add('dragged');
  };
  el.ondragend = clean;
  return el;
}
function render() {
  const list = state.data;
  const total = list.reduce((sum, s, i) => sum + (s >= 0 ? jobs[i][2] : 0), 0);
  id('hours').textContent = total + ' / 160 h';
  document.querySelector('progress')!.value = total;
  board.innerHTML =
    '<div class="axis">Macchine</div>' +
    days.map((_, d) => '<div class="weekday">' + date(d) + '</div>').join('');
  machines.forEach((label, m) => {
    const row = document.createElement('div');
    row.className = 'machine';
    const used = days.reduce((sum, _, d) => sum + hours(list, 5 * m + d), 0);
    row.innerHTML =
      '<span>CNC 0' + (m + 1) + '</span><strong>' + label + '</strong><small>' + used + ' / 40 h</small>';
    board.append(row);
    days.forEach((_, d) => {
      const s = m * 5 + d,
        cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.slot = String(s);
      cell.setAttribute('role', 'group');
      cell.setAttribute('aria-label', name(m) + ', ' + date(d));
      list.forEach((slot, i) => {
        if (slot === s) cell.append(card(i));
      });
      if (!cell.children.length) cell.innerHTML = '<span class="free">Disponibile</span>';
      board.append(cell);
    });
  });
  pool.replaceChildren();
  list.forEach((s, i) => {
    if (s < 0) pool.append(card(i));
  });
  id('count').textContent = String(pool.children.length);
  if (!pool.children.length) pool.textContent = 'Tutte le lavorazioni sono pianificate.';
  displayDay();
}
function move(i: number, s: number) {
  if (s >= 0 && hours(state.data, s, i) + jobs[i][2] > 8) {
    notify('Ore insufficienti. Scegli un’altra macchina o un altro giorno.');
    return;
  }
  if (panel.open) panel.close();
  state.data[i] = s;
  if (s >= 0) activeDay = s % 5;
  render();
  document.querySelector<HTMLElement>('[data-job="' + i + '"]')?.focus({ preventScroll: !mobile.matches });
  notify(
    jobs[i][0] +
      (s < 0
        ? ' torna tra le attività da pianificare'
        : ' · ' + machines[Math.floor(s / 5)] + ' · ' + date(s % 5)),
  );
  state.save(state.data);
}
function capacity() {
  const free = 8 - hours(state.data, getSlot(), selected);
  const full = free < jobs[selected][2];
  id('capacity').textContent = free + ' h disponibili su 8' + (full ? ' · Ore insufficienti' : '');
  id('capacity').classList.toggle('full', full);
  id<HTMLButtonElement>('apply').disabled = full;
}
function edit(i: number) {
  selected = i;
  const [title, type, time] = jobs[i];
  const s = state.data[i];
  id('task').textContent = title;
  id('info').textContent = 'OP-' + (1240 + i) + ' · ' + types[type] + ' · ' + time + ' h';
  day.value = String(s >= 0 ? s % 5 : activeDay);
  const first = machines.findIndex((_, m) => hours(state.data, m * 5 + activeDay) + time <= 8);
  machine.value = String(s >= 0 ? Math.floor(s / 5) : Math.max(0, first));
  id('unplan').hidden = s < 0;
  capacity();
  panel.showModal();
}
day.onchange = machine.onchange = capacity;
panel.querySelector('form')!.onsubmit = (e) => {
  e.preventDefault();
  move(selected, getSlot());
};
id('cancel').onclick = () => panel.close();
id('unplan').onclick = () => move(selected, -1);
const target = (e: DragEvent) => (e.target as Element).closest<HTMLElement>('[data-slot]');
function clean() {
  document.querySelectorAll('.over,.dragged').forEach((el) => el.classList.remove('over', 'dragged'));
}
document.addEventListener('dragover', (e) => {
  const slot = target(e);
  if (!slot || !document.querySelector('.dragged')) return;
  e.preventDefault();
  document.querySelector('.over')?.classList.remove('over');
  slot.classList.add('over');
});
document.addEventListener('drop', (e) => {
  const slot = target(e),
    source = document.querySelector<HTMLElement>('.dragged');
  if (!slot || !source) return;
  e.preventDefault();
  clean();
  move(Number(source.dataset.job), Number(slot.dataset.slot));
});
render();
