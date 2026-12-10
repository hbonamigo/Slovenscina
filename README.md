# Slovenščina – impara lo sloveno dall'italiano

App web per il telefono: funziona offline, si installa sulla schermata Home e non ha bisogno di server.

## Cosa contiene
- **Percorso a tappe**: 56 unità dal livello A1 al B1, circa 1.460 parole. Ogni unità si sblocca quando hai imparato metà della precedente (oppure la sblocchi a mano).
- **Scheda parola**: genere, plurale, frase d'esempio con audio per quasi tutte le parole (tocca una parola nella lezione).
- **Frasario**: 18 situazioni, circa 180 frasi pronte.
- **Dialoghi a ruoli**: 9 conversazioni (bar, ristorante, albergo, stazione, medico…) in cui scegli tu la risposta.
- **Grammatica**: 14 schede con tabelle, esempi e mini-quiz.
- **Palestra di grammatica**: esercizi infiniti generati da regole su casi, preposizioni, coniugazione, duale, numeri e nomi, passato e futuro. Scelta multipla o scrittura.
- **Esercizi sul vocabolario**: scelta multipla, completa la frase, scrittura (con tasti č š ž), ascolto, ricomponi la frase, abbina, flashcard.
- **Parla e confronta**: ripeti le frasi, il riconoscimento vocale del telefono ti dice quali parole ha capito; puoi anche registrarti e riascoltarti.
- **Letture**: 7 testi sulla Slovenia (Lubiana, Bled, Pirano, potica, Kurentovanje, Triglav, Prešeren), con parole toccabili e domande di comprensione.
- **Dettato** e **falsi amici** (26 parole che sembrano italiane ma non lo sono).
- **Progressi**: grafico della settimana, precisione, parole per livello, 15 medaglie, test di livello che sblocca le unità, promemoria quotidiano nel calendario.
- **Sincronizzazione**: i progressi si salvano in un Gist privato del tuo GitHub e si ritrovano su ogni dispositivo.
- **Ripasso intelligente**, XP, obiettivo giornaliero, giorni di fila, dizionario.

## I file
- `index.html` – l'app
- `vocab.js` – il vocabolario e l'ordine del percorso
- `vocab2.js` – ampliamento: 22 unità e 10 situazioni del frasario in più
- `examples.js` – frasi d'esempio aggiuntive (formato `unità|parola|frase = traduzione`)
- `data.js` – frasario, schede di grammatica, dialoghi
- `drills.js` – le regole che generano gli esercizi di grammatica
- `extra.js` – letture e falsi amici
- `manifest.json`, `sw.js`, icone – installazione e funzionamento offline

## Pubblicarla su GitHub Pages (gratis)
1. Crea un account su github.com e un nuovo repository pubblico, per esempio `slovenscina`.
2. Nel repository: **Add file → Upload files**, trascina tutti i file di questa cartella e premi **Commit changes**.
3. Vai su **Settings → Pages**, alla voce *Branch* scegli `main` e cartella `/ (root)`, poi **Save**.
4. Dopo un minuto l'app è online su `https://TUO-NOME.github.io/slovenscina/`.

## Installarla sul telefono
- **Android (Chrome)**: apri il link → menu ⋮ → *Aggiungi a schermata Home* / *Installa app*.
- **iPhone (Safari)**: apri il link → pulsante Condividi → *Aggiungi alla schermata Home*.

Per una pronuncia migliore su Android: Impostazioni → Sintesi vocale → Motore Google → Installa dati vocali → Sloveno.

## Aggiungere contenuti
Il vocabolario è in `vocab.js`: ogni riga è `sloveno|italiano|nota|grammatica|esempio = traduzione`. I dialoghi sono in `data.js`: la prima risposta di ogni turno è quella giusta (l'app le mescola). Dopo una modifica, aumenta il numero in `sw.js` (es. `slovenscina-v2` → `v3`) così i telefoni scaricano la versione nuova.

I progressi restano salvati sul telefono; da *Impostazioni* puoi copiare un codice di backup e incollarlo su un altro dispositivo.

## Sincronizzare più dispositivi
1. Su GitHub apri https://github.com/settings/tokens/new?scopes=gist (Personal access token "classic"), dai un nome, scegli la scadenza e lascia spuntato solo **gist**.
2. Copia il token e incollalo nell'app: Impostazioni → Sincronizza tra dispositivi.
3. Ripeti il punto 2 sugli altri dispositivi con lo stesso token: i progressi vengono uniti automaticamente.

## Riconoscimento vocale
Funziona nell'app aperta da GitHub Pages con Chrome su Android o Safari su iPhone, dopo aver consentito il microfono. Non funziona nell'anteprima dentro Claude.
