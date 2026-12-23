import { number } from './projects';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');

export function reader(root: HTMLElement) {
  const track = root.querySelector<HTMLElement>('.track')!;
  const slides = Array.from(track.querySelectorAll<HTMLElement>(':scope > section'));
  const prev = root.querySelector<HTMLButtonElement>('.prev')!;
  const next = root.querySelector<HTMLButtonElement>('.next')!;
  const current = root.querySelector<HTMLElement>('.number')!;
  let index = -1;
  let target = 0;
  let moving = false;
  function paint() {
    const n = Math.round(track.scrollLeft / track.clientWidth) || 0;
    if (n === index || !slides[n]) return;
    index = n;
    slides.forEach((s,i) => {
      s.classList.toggle('active', i===index);
      s.inert = i!==index;
    });
    current.textContent = number(n+1);
    root.style.setProperty('--position',String(n));
    prev.disabled = n===0;
    next.disabled = n===slides.length-1;
    if (document.body.classList.contains('home')) {
      document.body.dataset.light = String(slides[n].hasAttribute('data-light'));
    }
  }
  function go(n: number, instant = false) {
    target = Math.min(slides.length-1,Math.max(0,n));
    moving = true;
    track.scrollTo({left: track.clientWidth*target,behavior: instant||reduced.matches?'instant':'smooth'});
    paint();
    if (track.scrollLeft===track.clientWidth*target) moving=false;
  }
  const step = (direction: number) => go((moving ? target : index) + direction);
  prev.addEventListener('click',()=>step(-1));
  next.addEventListener('click',()=>step(1));
  let settleTimer = 0;
  track.addEventListener('scroll',()=>{
    paint();
    // Older touch browsers do not dispatch scrollend.
    if (!('onscrollend' in track)) {
      clearTimeout(settleTimer);
      settleTimer = window.setTimeout(()=>{moving=false;},120);
    }
  },{passive:true});
  track.addEventListener('scrollend',()=>{moving=false;paint()});
  track.addEventListener('touchstart',()=>{moving=false},{passive:true});

  // Keep horizontal touchpad gestures native. Convert a vertical wheel gesture into one spread.
  let lastWheel = -Infinity;
  root.addEventListener('wheel', (e) => {
    if (e.ctrlKey || Math.abs(e.deltaX)>=Math.abs(e.deltaY)) return;
    e.preventDefault();
    const time = performance.now();
    const fresh = time-lastWheel > 175;
    lastWheel = time;
    if (fresh && !moving) step(Math.sign(e.deltaY));
  },{passive:false});
  document.addEventListener('keydown', (e) => {
    if (!root.clientWidth || document.querySelector('#navigation[open]') || e.altKey || e.ctrlKey || e.metaKey) return;
    const actions: Record<string,()=>void> = {
      ArrowRight:()=>step(1),ArrowDown:()=>step(1),PageDown:()=>step(1),
      ArrowLeft:()=>step(-1),ArrowUp:()=>step(-1),PageUp:()=>step(-1),
      Home:()=>go(0),End:()=>go(slides.length-1)
    };
    if (Object.hasOwn(actions,e.key)) { e.preventDefault(); actions[e.key](); }
  });

  // Capture the mouse only after travel, so a stationary click still follows a link.
  let drag: {start:number; left:number; page:number} | undefined;
  track.addEventListener('pointerdown', e => {
    if(e.pointerType==='mouse' && e.button===0) drag={start:e.clientX,left:track.scrollLeft,page:index};
  });
  track.addEventListener('dragstart',e=>e.preventDefault());
  track.addEventListener('pointermove', e => {
    if (!drag || !(e.buttons&1)) return;
    const delta=drag.start-e.clientX;
    if (Math.abs(delta)<6 && !track.hasPointerCapture(e.pointerId)) return;
    track.setPointerCapture(e.pointerId);
    track.classList.add('grabbing');
    track.scrollLeft=drag.left+delta;
  });
  function drop(e: PointerEvent) {
    if (!drag) return;
    if(track.classList.contains('grabbing')) {
      const travel = drag.start-e.clientX;
      track.classList.remove('grabbing');
      go(drag.page+(Math.abs(travel)>track.clientWidth*.08?Math.sign(travel):0));
    }
    drag=undefined;
  }
  window.addEventListener('pointerup',drop);
  window.addEventListener('pointercancel',drop);
  paint();
  return {go};
}
