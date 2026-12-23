import { demo } from './local';
import { estimate, euro, sample, woods, type Config } from './quote';
import { woodGrain, draw } from './drawing';
import { download } from './pdf';

const input = (id: string) => document.getElementById(id) as HTMLInputElement;
const radios = [...document.querySelectorAll<HTMLInputElement>('[name=wood]')];
const sizes = ['length', 'width', 'qty'] as const;
const error = document.querySelector<HTMLElement>('.error')!;
const pdf = document.querySelector<HTMLButtonElement>('#pdf')!;
const rows = document.getElementById('rows')!;
const output = document.getElementById('total')!;
const canvas = document.querySelector<HTMLCanvasElement>('#drawing')!;
document
  .querySelectorAll<HTMLCanvasElement>('.woods canvas')
  .forEach((el, i) => woodGrain(el, woods[i].tone));
function valid(c: Config) {
  return (
    !!c &&
    Number.isInteger(c.wood) &&
    !!woods[c.wood] &&
    typeof c.oil === 'boolean' &&
    typeof c.hole === 'boolean' &&
    sizes.every((k) => Number.isInteger(c[k]) && c[k] >= Number(input(k).min) && c[k] <= Number(input(k).max))
  );
}
function update(store: boolean) {
  const invalid = sizes.find((k) => !input(k).validity.valid);
  pdf.disabled = !!invalid;
  error.hidden = !invalid;
  if (invalid) {
    const field = input(invalid);
    error.textContent =
      ['Lunghezza', 'Profondità', 'Quantità'][sizes.indexOf(invalid)] +
      '. Inserisci un numero intero da ' +
      field.min +
      ' a ' +
      field.max +
      '.';
    rows.textContent = 'Completa le misure per aggiornare il preventivo.';
    output.textContent = '—';
    document.querySelector('figure')!.classList.add('invalid');
    return;
  }
  document.querySelector('figure')!.classList.remove('invalid');
  const c = {
    wood: radios.findIndex((r) => r.checked),
    length: input('length').valueAsNumber,
    width: input('width').valueAsNumber,
    qty: input('qty').valueAsNumber,
    oil: input('oil').checked,
    hole: input('hole').checked,
  };
  const { items, material, surface, total } = estimate(c);
  rows.replaceChildren();
  for (const [text, amount] of items) {
    const row = document.createElement('div'),
      price = document.createElement('b');
    price.textContent = euro(amount);
    row.append(text, price);
    rows.append(row);
  }
  output.textContent = euro(total);
  document.getElementById('species')!.textContent = material.name.toLowerCase();
  document.getElementById('area')!.textContent = surface + ' totali';
  draw(canvas, c);
  if (store) {
    session.data = c;
    session.save(c);
  }
}
function apply(c: Config) {
  radios[c.wood].checked = true;
  sizes.forEach((key) => (input(key).value = String(c[key])));
  input('hole').checked = c.hole;
  input('oil').checked = c.oil;
  update(false);
}
const session = demo('quadro', sample, valid, (c) => {
  session.data = c;
  apply(c);
});
apply(session.data);
document.fonts.ready.then(() => update(false));
document.querySelector('.config')!.addEventListener('input', () => update(true));
pdf.onclick = () => download(session.data);
