let timer = 0;
export function notify(message: string) {
  const toast = document.querySelector<HTMLElement>('#toast')!;
  toast.textContent = message;
  clearTimeout(timer);
  timer = window.setTimeout(() => (toast.textContent = ''), 3600);
}

export function demo<T>(name: string, defaults: T, valid: (data: T) => boolean, reset: (data: T) => void) {
  const key = 'portfolio.' + name + '.v1';
  const restore = document.querySelector<HTMLDialogElement>('#restore')!;
  const label = document.querySelector<HTMLElement>('#storage')!;
  function unavailable() {
    label.textContent = 'Solo per questa sessione';
    label.classList.add('unavailable');
    notify('Salvataggio locale non disponibile. Le modifiche dureranno fino alla chiusura della pagina.');
  }
  function save(data: T) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      label.textContent = 'Salvato sul dispositivo';
    } catch {
      unavailable();
    }
  }
  document.querySelector('#reset')!.addEventListener('click', () => {
    restore.returnValue = '';
    restore.showModal();
  });
  restore.addEventListener('close', () => {
    if (restore.returnValue !== 'reset') return;
    const initial = structuredClone(defaults);
    reset(initial);
    notify('Dati di esempio ripristinati');
    save(initial);
  });
  let data = structuredClone(defaults);
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (valid(parsed)) data = parsed;
    }
  } catch {
    unavailable();
  }
  return { data, save };
}
