import type { Prices } from './prices';
import { estimate, independent, money } from './estimate';

const root = document.querySelector<HTMLElement>('#configuratore')!;
const prices: Prices = JSON.parse(root.dataset.prices!);
const form = document.querySelector<HTMLFormElement>('#quote-form')!;
const message = form.querySelector<HTMLInputElement>('[name=message]')!;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const input = (name: string) => root.querySelector<HTMLInputElement>('input[name="' + name + '"]:checked')!;
const preparation = root.querySelector<HTMLInputElement>('[value=prepare]')!;
const pages = root.querySelectorAll<HTMLInputElement>('[name=pages]');
const art = root.querySelector<HTMLElement>('.q-art')!;

function enable(option: HTMLInputElement, show: boolean) {
  option.disabled = !show;
  option.closest('label')!.hidden = !show;
}

function update(animate: boolean) {
  const type = input('kind').value as keyof Prices;
  const offer = prices[type];
  // The two branding services have different scopes and prices. Require a fresh choice.
  if (root.dataset.kind && root.dataset.kind !== type) {
    root.querySelector<HTMLInputElement>('[value=no-brand]')!.checked = true;
  }
  const branding = input('branding').value === 'brand';
  const managed = input('hosting').value === 'managed';
  const result = estimate(prices, type, Number(input('pages').value), preparation.checked, managed, branding);
  const { plan } = result;

  pages.forEach((radio, i) => {
    const row = offer.plans[i];
    enable(radio, !!row);
    if (!row) return;
    radio.checked = row.pages === plan.pages;
    radio.closest('label')!.querySelector('span')!.textContent = money(row.price);
  });

  root.dataset.kind = type;
  root.querySelector('#pages-help')!.textContent = plan.text;
  root.querySelector('#extra')!.textContent = plan.materials === null ? 'Da definire' : '+ circa ' + money(plan.materials);
  root.querySelector('#materials-help')!.textContent = preparation.checked
      ? 'Concordiamo quali testi scrivere e quali immagini preparare. Il supplemento dipende dai materiali necessari.'
      : 'Puoi inviarci i testi e le immagini per ciascuna pagina. Li inseriamo nella struttura che abbiamo concordato.';
  root.querySelector('#brand-question')!.textContent = offer.brand.question;
  root.querySelector('#brand-name')!.textContent = offer.brand.name;
  root.querySelector('#brand-rate')!.textContent = '+ ' + money(offer.brand.price) + ' una tantum';
  root.querySelector('#brand-help')!.textContent = offer.brand.description;
  root.querySelector('#rate')!.textContent = money(offer.annual) + ' all’anno';
  root.querySelector('#hosting-help')!.textContent = managed
    ? 'Acquisto, configurazione e assistenza tecnica sono a carico di 4 Web Lab. Il dominio resta intestato a te. Il totale alla consegna comprende il primo anno.'
    : independent;

  root.querySelectorAll('.q-receipt dl div').forEach((row, i) => {
    row.querySelector('dt')!.textContent = result.lines[i][0];
    row.querySelector('dd')!.textContent = result.lines[i][1];
  });
  root.querySelectorAll('.q-receipt li').forEach((item, i) => item.textContent = offer.included[i]);
  root.querySelector('#renewal')!.textContent = result.renewal;
  document.querySelector('#chosen')!.textContent = result.site;
  message.value = result.message;
  document.querySelectorAll<HTMLElement>('[data-total]').forEach(node => {
    if (node.textContent === result.total) return;
    node.textContent = result.total;
    if (animate && !reducedMotion.matches) {
      node.animate([{ opacity: .4, transform: 'translateY(6px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 320, easing: 'ease-out' });
    }
  });

  art.dataset.count = String(plan.pages);
  art.classList.toggle('q-hosted', managed);
  art.classList.toggle('q-written', preparation.checked);
  if (animate && !reducedMotion.matches) {
    art.querySelector('.q-fan')!.animate([
      { transform: 'perspective(700px) rotateX(0)' },
      { transform: 'perspective(700px) rotateX(-12deg) translateY(-4px)' },
      { transform: 'perspective(700px) rotateX(0)' },
    ], { duration: 520, easing: 'ease-out' });
  }
}

// Leave space for the first choices before pinning the mobile total.
const controls = root.querySelector<HTMLElement>('.quote-controls')!;
const bar = root.querySelector<HTMLElement>('.quote-bar')!;
new IntersectionObserver(([entry]) => {
  bar.classList.toggle('is-visible', entry.isIntersecting);
}, { rootMargin: '0px 0px -180px 0px' }).observe(controls);

root.addEventListener('change', () => update(true));
window.addEventListener('pageshow', () => update(false));
update(false);
form.querySelector('button')!.disabled = false;
