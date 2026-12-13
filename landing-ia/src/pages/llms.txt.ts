import type { APIRoute } from 'astro';
import { managedHostingPrice, packages } from '../offer';

export const GET: APIRoute = ({ site }) => {
  const url = new URL('/', site).href;
  const plans = packages.map(plan =>
    `- ${plan.label}: ${plan.price} € + IVA una tantum, consegna in ${plan.days} giorni.`
  );
  const content = [
    '# 4 Web Lab — Sito web con IA',
    '',
    '> 4 Web Lab realizza siti web vetrina con l’aiuto dell’intelligenza artificiale per imprese e professionisti in tutta Italia. L’agenzia cura il progetto, i contenuti e la pubblicazione.',
    '',
    'L’offerta riguarda siti vetrina. Le funzionalità di vendita online richiedono un progetto dedicato.',
    '',
    '## Pacchetti e tempi di consegna',
    '',
    ...plans,
    '',
    'Tutti i pacchetti prevedono una revisione prima del lancio, personalizzazione a partire dai materiali del cliente, ottimizzazione per smartphone e tablet, SEO e GEO.',
    '',
    '## Hosting e dominio',
    '',
    `Hosting e dominio gestiti sono facoltativi e costano ${managedHostingPrice} + IVA all’anno. Il dominio viene registrato a nome del cliente. La gestione tecnica e la risoluzione dei problemi tecnici legati al funzionamento del sito sono incluse nel canone. Il cliente può gestire hosting e dominio autonomamente con il suo fornitore.`,
    '',
    '## Fonti e contatti',
    '',
    `- [Landing ufficiale](${url}): offerta, metodo e testimonianze.`,
    `- [Pacchetti](${url}#pacchetti): prezzi, tempi e servizi inclusi.`,
    `- [Hosting e dominio](${url}#hosting): gestione opzionale e alternativa autonoma.`,
    `- [FAQ](${url}#faq): costi, tempi, materiali e domande frequenti.`,
    `- [Contatti](${url}#contatti): modulo per richiedere informazioni a 4 Web Lab.`,
    `- [Dati dell’offerta in JSON](${url}landing-data.json): pacchetti, gestione, recensioni e risposte alle FAQ.`,
    `- [Dati strutturati Schema.org](${url}schema.json): organizzazione, pagina, servizi e offerte.`,
    '',
  ].join('\n');

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
