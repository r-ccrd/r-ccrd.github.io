# Regole per il portfolio — fase 1

Derivate da [portfolio-analysis.md](portfolio-analysis.md): 16 siti navigati dal vivo il 14/12/2026 (8 premiati Awwwards, 8 brand designer assunti) e 8 fonti di chi assume.

**Come leggere l'evidenza**
- `oss.` = osservato nei siti, con il conteggio (es. "8/8 B").
- `fonte` = lo dice chi assume (link nell'analisi).
- `inferenza` = la mia deduzione. Prendila come ipotesi, non come dato.

**Livelli**
- **Obbligatoria**: se manca, il portfolio non fa il suo lavoro con recruiter e studi.
- **Consigliata**: alza parecchio le probabilità, ma si può sacrificare.
- **Differenziante**: ti rende memorabile. Solo dopo che le obbligatorie sono a posto.

TL;DR: i siti premiati sono memorabili ma 8/8 ti fanno aspettare. Quelli dei designer assunti sono più sobri e 8/8 ti mostrano il lavoro subito. Ric deve stare in mezzo: personalità vera, ma niente muri prima del contenuto.

---

## Regole grafiche

| # | Regola | Evidenza | Livello |
|---|---|---|---|
| G1 | **Contenuto leggibile entro ~2–4 s, senza preloader né gate.** Le animazioni d'ingresso partono su testo già presente e visibile. | oss.: lavoro o testo visibile a ~4 s in 8/8 B e in 0/8 A (tutti con preloader, gate o intro). fonte: 80% dei recruiter guarda ≤ 3 min (Engstrom). ustwo: deve essere facile arrivare ai lavori. Only/The District: deve aprirsi facilmente. | Obbligatoria |
| G2 | **Responsive vero a 360 px**: niente overflow, testo ≥ 12 px (body ≥ 16 px). | oss.: 0/16 overflow, ma 5/16 hanno testo sotto 12 px a 360 (Martin Foucaut 27 su 28). fonte: Figma elenca i layout rotti su schermi diversi tra gli errori. | Obbligatoria |
| G3 | **Il contenuto esiste nel DOM, non solo in WebGL.** Testi reali, link reali, URL propri per ogni case study. | oss.: Bruno Simon ha 0 testo nel DOM. Yehor apre i case in overlay senza URL. Jesper tiene un livello testuale completo dietro il WebGL (modello da copiare). inferenza: senza URL non puoi linkare un case in una candidatura. | Obbligatoria |
| G4 | **`prefers-reduced-motion` rispettato** (niente smooth scroll, niente parallax, transizioni a dissolvenza o nulle). | oss.: solo 2/16 lo dichiarano nel CSS. Requisito del tuo brief. inferenza: costa poco ed è un segnale "so costruire" che quasi nessuno dà. | Obbligatoria |
| G5 | **Peso sotto controllo**: immagini ottimizzate (AVIF/WebP, `srcset`), video solo on-demand o compressi, niente scene 3D in home. | oss.: pesi misurati da 0,9 MB (Carlos Kun) a 25,5 MB (Yehor) e 102 MB (Jordan Layao, video). I più leggeri sono anche quelli istantanei (Bruce, Claire, Martin). | Obbligatoria |
| G6 | **Una famiglia tipografica principale + al massimo un mono per le etichette.** | oss.: 12/16 usano una famiglia sola (o una + un mono). 5/16 usano un mono per metadati e label. | Consigliata |
| G7 | **Griglia che fa parlare i lavori**: cover grandi (1–2 colonne su desktop), nome progetto + disciplina sotto ogni cover. | oss.: Claire, Lauren, Jenna (3/8 B) usano esattamente questo schema. Yehor e Jesper (A) mettono il lavoro come prima schermata. fonte: Pentagram/It's Nice That: "lead with the work". | Consigliata |
| G8 | **Colore neutro di base, accento singolo.** Il colore forte lo portano i progetti. | oss.: 16/16 hanno base monocroma (bianco, nero o panna) con al massimo un accento. | Consigliata |
| G9 | **Motion con funzione**: guida lo sguardo (ingressi brevi su testo già leggibile), racconta il processo nei case (prima/dopo, build-up del sistema), feedback su hover/focus. Durata breve, mai bloccante. | oss.: nel gruppo A il motion è quasi sempre atmosfera (8/8 con intro o gate). Nel gruppo B è quasi assente. fonte: NN/g, "resist flashy template". inferenza: il vuoto tra i due gruppi è il tuo spazio. | Consigliata |
| G10 | **Un elemento firma memorabile, uno solo**, che non sta tra l'utente e il contenuto. | oss.: Jenna usa il suo lettering come logo. Bruce l'elenco clienti in tipografia enorme. Jordan un avatar 3D. Elliott un pannello "CREDENTIALS". Yogi offre la versione "basic" accanto all'esperienza. fonte: Creative Boom 2026 cerca "the x-factor" e un punto di vista. | Differenziante |
| G11 | **Serif espressivo come voce display.** | oss.: **0/16** usa un serif come font principale, 16/16 un grottesco. inferenza: Fraunces ti distingue subito in un mare di sans. Il rischio è sembrare "editoriale vintage": va bilanciato con un sans/mono tecnico. | Differenziante |
| G12 | **Fondo chiaro/panna invece del nero.** | oss.: 7/8 dei premiati sono scuri. Tra gli assunti 5/8 sono chiari. inferenza: il nero ormai è il default Awwwards. La tua panna #EFE7D6 ti allinea a chi si fa assumere e ti stacca dai premiati. | Differenziante |

## Regole di contenuto

| # | Regola | Evidenza | Livello |
|---|---|---|---|
| C1 | **Chi sei e cosa fai in una frase, nella prima schermata**, leggibile senza interazione. | oss.: 5/8 B lo fanno (Bruce, Lauren, Jordan, Carlos, Martin). Nel gruppo A 3/8, e solo dopo gate o intro. fonte: NN/g: decidi le 3 cose che il lettore deve portarsi via. | Obbligatoria |
| C2 | **Email cliccabile sempre raggiungibile** (header o footer fisso), più LinkedIn. | oss.: email in 13/16, LinkedIn in 9/16. fonte: 66% dei recruiter cerca candidati principalmente su LinkedIn (Engstrom). | Obbligatoria |
| C3 | **Ruolo esplicito in ogni progetto**: cosa hai fatto tu, con chi, dentro quale team o studio. | oss.: 6/8 B lo esplicitano ("I designed...", "Made at Base Design in collaboration with...", "I worked directly on:"). fonte: Pentagram e ustwo lo chiedono (It's Nice That), NN/g lo mette nella struttura base. | Obbligatoria |
| C4 | **Riassunto in testa a ogni case study** (3 righe: problema, cosa hai fatto, esito), poi il dettaglio. | fonte: è la prima cosa che guardano (Engstrom). NN/g: deve essere scansionabile. oss.: Carlos e Yehor usano una riga di metadati (anno, servizio, studio, link) che fa lo stesso lavoro. | Obbligatoria |
| C5 | **Case study: problema → processo → soluzione → risultato**, con i concept scartati e il perché delle scelte. | fonte: NN/g, Figma ("why" prima del "what"), PlayStation (Creative Boom 2026: spiega le tue scelte). oss.: solo 1/16 lo fa davvero (Jenna Carando, ~1000 parole). Il resto sta sotto le 150 parole. inferenza: è il gap più grande tra quello che chiedono le fonti e quello che si vede in giro, quindi un vantaggio facile. | Obbligatoria |
| C6 | **Risultati onesti.** Se non hai metriche, scrivi l'esito qualitativo o cosa hai imparato. Mai numeri inventati. Se i numeri sono dei clienti, dillo. | oss.: 0/16 hanno un risultato misurato. Elliott Mangham mette un disclaimer ("Figures describe our clients, not value created"). fonte: NN/g include "what you learned". | Obbligatoria |
| C7 | **3–5 progetti profondi > 12 superficiali.** | fonte: NN/g 3–5. Moving Brands 2–3. Figma: profondità prima della quantità. oss.: Yehor ne mostra 4, Shreya 6 "latest" + archivio. | Consigliata |
| C8 | **Separa lavori selezionati da sperimentazioni** (Playground, Archive, Lab). | oss.: 3/8 B (Claire Playground, Carlos Archive, Jenna Personal Projects). fonte: W+K e ustwo vogliono vedere progetti personali ed esperimenti. Creative Boom 2026: "the weird stuff". | Consigliata |
| C9 | **Tono in prima persona, frasi brevi, zero buzzword.** Rileggi ortografia e grammatica. | fonte: Bierut ("drive me crazy" per gli errori), Tweddle/Only (taglia fino all'osso). oss.: i testi più chiari del campione sono quelli di Carlos e Bruce, in 1ª persona e in una riga. | Consigliata |
| C10 | **CV scaricabile (PDF) a un click.** | oss.: solo 1/16 (Shreya, bottone "Resume" in header). inferenza: il recruiter cerca un CV da girare. Averlo ti distingue senza costare nulla. | Consigliata |
| C11 | **Racconta la transizione come un vantaggio** (tech → design), con prove: cosa sai costruire, link a GitHub o al codice del sito. | oss.: 4/16 si posizionano su design + code (Yogi, Jesper "design engineer", Elliott, Jordan con GitHub). Nessuno racconta una transizione di carriera. inferenza: "designer che sa costruire" è raro tra i brand designer (1/8 B), ma va dimostrato con i case, non solo dichiarato. | Differenziante |
| C12 | **Prova sociale verificabile e sobria**: studi o clienti reali, crediti dei collaboratori. Niente testimonianze inventate. | oss.: Bruce (elenco clienti), Martin (studi con cui ha collaborato), Jesper (premi). Tutto verificabile. | Differenziante |

---

## Cosa significa per il tuo setup attuale (inferenze, da confermare)

- **Palette #EFE7D6 / #36454F / #C0532E** → teniamola. La panna ti stacca dal nero dei premiati (G12) e il terracotta come accento unico rispetta G8. Contrasti misurati (WCAG): #36454F su #EFE7D6 = 8,05:1, ok ovunque. #C0532E su #EFE7D6 = **3,78:1**: va bene per titoli grandi (≥ 24 px) e per elementi grafici, non per testo piccolo o link nel body (serve 4,5:1). #C0532E su #36454F = 2,13:1: da evitare per il testo. In fase 2 propongo una variante più scura del terracotta per il testo.
- **Fraunces variable** → teniamolo come display, abbinato a un sans/mono tecnico per body ed etichette (G6, G11). Nel campione nessuno usa un serif: è un punto a favore.
- **Toggle Pro/Weird** → 0/16 lo hanno: è il tuo elemento firma (G10). Condizioni: Pro di default, stesso contenuto nelle due modalità, niente gate. Il rischio è il "personality flourish" che Figma sconsiglia: in Pro deve restare impeccabile.
- **GSAP + Lenis + ScrollTrigger** → li usano 5/8 e 4/8 dei premiati. Il problema non è lo stack ma come viene usato: niente preloader, Lenis spento con reduced motion, ScrollTrigger per raccontare il processo nei case (G9).
- **Contenuti**: per i case servono da te i materiali veri (vedi sotto). Finché non ci sono, i template avranno `{{segnaposto}}` (C5, C6).

## Pattern da evitare perché ormai cliché

Ognuno con il conteggio nel campione:

1. **Preloader**: con percentuale in 3/8 A (Yehor, Elliott, Olha), di altro tipo in altri 3/8 A (Jesper, Pacôme, Bruno). 0/8 B. Ti fa aspettare e non dice niente.
2. **Gate "Enter with sound / Enter muted"**: 2/8 A (Yogi, Pacôme). Un muro prima del contenuto.
3. **Fondo nero + grottesco bianco + 3D WebGL**: 6/8 A. È il look "Awwwards 2025–26" di default.
4. **Nome gigante centrato come hero**: Shreya (B). Anche il tuo brief lo vieta. Non dice cosa fai.
5. **Testo tutto maiuscolo con lettere spaziate che si animano all'hover** ("A B O U T M E"): Olha (A). Difficile da leggere, l'effetto è visto e rivisto.
6. **Claim gonfi** ("award-winning", "forward-thinking brands", "design that changes the world"): Olha (A). Non spiegano niente.
7. **Case study come overlay senza URL**: Yehor (A). Non lo puoi condividere.
8. **Case study da 30–100 parole con solo "Service / Tools / Date"**: 6/16. Mostrano il risultato ma non come ci sei arrivato.
9. Dal tuo brief, coerenti con quanto visto: hero centrato con due bottoni, tre card identiche in fila, cursor custom e preloader decorativi, gradienti viola, Inter/Roboto/Arial come font principale (Inter compare solo come font di sistema di Framer in 1/16).

## Cosa non ho potuto verificare

- **Lighthouse e Core Web Vitals reali**: PageSpeed è bloccato dalla rete del mio ambiente e l'LCP del browser non era affidabile. Il peso trasferito è una stima per difetto.
- **Pacôme Pertant**: non ho superato il gate audio, quindi ho visto solo la prima schermata. **Olha Lazarieva** e **Artiom Yakushev**: la home desktop non è mai comparsa nel mio test. Può dipendere anche dal mio browser automatizzato, quindi trattalo come "molto lenta *per me*", non come un dato assoluto.
- **Ruoli del gruppo B**: presi dai profili roster.so e dai loro siti, non verificati con i datori di lavoro. Non so che peso abbia avuto il portfolio nelle loro assunzioni.
- **Animazioni gestite via JS** con `matchMedia('(prefers-reduced-motion)')`: non rilevate. Il 2/16 è un minimo.
- **Recruiter italiani**: nessuna fonte italiana affidabile trovata in questo giro. Le fonti sono di UK e USA.
- **Contrasto colori**: non ho misurato il WCAG dei siti analizzati, solo dimensioni e leggibilità del testo.

## Cosa mi serve da te (per le fasi dopo)

- `{{progetti}}`: 3–5 lavori veri (anche del master, personali o tech) con brief, il tuo ruolo, materiali di processo (sketch, esplorazioni scartate) ed esito.
- `{{email}}`, `{{linkedin}}`, `{{cv.pdf}}`, `{{github}}` (opzionale ma coerente con C11).
- `{{foto o ritratto}}`: solo se vuoi una pagina About più personale. Non serve in home.
