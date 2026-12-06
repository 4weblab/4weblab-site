# Ricerca nei servizi per agenti

## Piano e criteri di accettazione

1. Censire con la revisione SEO la home, le verticali servizi e le pagine territoriali. Derivare le territoriali dalla build e verificare ogni fonte contro il suo canonical. La pagina FAQ e il blog sono fuori dal perimetro. Le domande e risposte pubblicate all’interno di una verticale fanno parte di quella fonte.
2. Estrarre dal contenuto effettivamente pubblicato in `dist` unità di testo con intestazione e URL. Le liste, le domande con relative risposte e i paragrafi mantengono l’ordine della pagina. L’estrazione scarta navigazione, moduli, componenti ripetitivi e altri elementi esclusi durante la revisione SEO.
3. Compilare MiniSearch nella build e distribuire l’indice insieme alla Function che lo usa. Il ranking combina corrispondenze lessicali, pertinenza del passaggio e intenti geografici. I risultati riportano estratti delle fonti.
4. Pubblicizzare il contratto dalla home e dalle pagine indicizzate con i meta tag `agent:*`. I deploy di anteprima pubblicizzano il proprio endpoint, mentre le fonti conservano gli URL canonici.
5. Confrontare in anteprima tre ricerche mirate a home, servizio e territorio. Verificare anche la discovery, la corrispondenza del passaggio al testo della pagina, la raggiungibilità della fonte e le risposte HTTP documentate.

## Contratto

- `GET /.well-known/search?q={query}` è il metodo pubblicizzato. Il testo valido produce una risposta `200` Markdown con fonti, eventuali ancore ed estratti. Quando nessun risultato è pertinente viene restituito un messaggio esplicito.
- `QUERY /.well-known/search` accetta un corpo UTF-8 `text/plain` oppure `application/json` con un campo stringa `q`. La compatibilità del metodo dipende anche dal CDN e si verifica su Netlify.
- `GET /.well-known/search-help` descrive perimetro, uso ed errori.
- La richiesta può contenere fino a 240 caratteri Unicode di ricerca. Per `QUERY` il corpo è limitato a 2.048 byte. Il limite di frequenza per IP è definito sulla Function Netlify.
- Le risposte della Function includono `X-Robots-Tag` e `Cache-Control: no-store`. Il testo della query non viene riportato nelle risposte o aggiunto ai log applicativi. I risultati sono ordinati per rilevanza relativa alla ricerca.
- Il formato Markdown e i meta tag seguono la [documentazione di Cloudflare Search for Agents](https://developers.cloudflare.com/ai-search/how-to/search-for-agents/). L’uso automatico da parte di un servizio esterno richiede una verifica propria.

## Manutenzione

Le esclusioni e le espressioni alternative delle verticali sono nel manifest. Il build estrae sempre il testo aggiornato dalle pagine incluse. L’indice serializzato viene scritto fuori dalla cartella pubblicata, all’interno del codice impacchettato con la Function. `npm run build` esegue anche la convalida URL esistente. `npm run test:agent-search` richiede prima una build. Per il collaudo HTTP, passare l'URL dell'anteprima come argomento allo script di verifica.
