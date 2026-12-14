# Analisi portfolio — fase 1

Ricerca fatta il 14 dicembre 2026 navigando i siti dal vivo. Serve a capire cosa rende un portfolio memorabile **e** utile a chi assume, partendo da cose viste, non da vibes.

## Metodo (leggilo, cambia come pesare i numeri)

- **Selezione gruppo A (qualità visiva):** portfolio di persone singole premiati *Site of the Day* su Awwwards tra dic 2025 e dic 2026, presi dalle liste "Portfolio" e "Winner category portfolio" di Awwwards. Ho scartato studi e agenzie.
- **Selezione gruppo B (farsi assumere):** brand/visual designer junior–mid con ruolo in studio o azienda **dichiarato sul loro profilo** [roster.so/category/brand](https://roster.so/category/brand) e/o sul loro sito. Il "successo" qui vuol dire che oggi lavorano o hanno lavorato in posti noti (Base Design, Instrument, Gusto, Focus Lab...). È auto-dichiarato: non ho verificato i contratti.
- **Come ho misurato:** desktop a 1440×900 in Chrome (scheda visibile), mobile a 360×780 nel browser integrato di Claude. Per ogni sito ho fatto uno screenshot a ~4 s dal caricamento, poi ho estratto con uno script: font caricati, colori, nav, link mailto/LinkedIn/CV, peso trasferito, librerie (GSAP, Lenis, three...), regole `prefers-reduced-motion` nel CSS, testo sotto i 12 px a 360 px, overflow orizzontale. Ho aperto almeno un case study quando esisteva.
- **Limiti delle misure:** il peso è `transferSize` al momento della misura. Sottostima le risorse cross-origin e quelle caricate dopo. L'LCP del browser è risultato inaffidabile su siti con intro lunghe: **non lo uso come dato**. La "performance percepita" è binaria: a ~4 s vedevo contenuto (lavoro o testo) oppure no. Lighthouse **non** l'ho potuto lanciare: la rete del mio ambiente blocca PageSpeed. `prefers-reduced-motion` controllato solo nel CSS: se un sito lo gestisce via JS, qui risulta "no".

16 siti analizzati (8 + 8). Un nono del gruppo B ([carl-hampus.com](https://www.carl-hampus.com/), Senior Brand Designer @ Legora) al test era una pagina Cargo vuota: escluso dal conteggio.

---

## Gruppo A — premiati per qualità visiva (8)

| Sito | Struttura e nav | Hero / prima schermata (~4 s) | Griglia e tipografia | Colore | Motion (cosa e perché) | Case study | Tono | CTA e contatti | Perf percepita e mobile 360 |
|---|---|---|---|---|---|---|---|---|---|
| [Yogi Suria](https://ysuriadesign.co/) — SOTD 14/12/2026, "design engineer" | Narrazione a capitoli 01–06 ("One person", "The work", "Shipped"...). Link "Visit basic portfolio" separato. | **Gate**: schermo nero "Best with headphones" + "Enter with sound / Enter muted". Dopo: scena WebGL con rocce 3D e laser. | Geist, un solo font. Titolo 47 px. | Nero, bianco caldo, accento rosso | Scroll-driven 3D + audio. Serve all'atmosfera, non a leggere. | Non in home: rimanda al portfolio "basic" | Manifesto ("Design as we know it is dead") | mailto con oggetto precompilato, LinkedIn, X | 3,3 MB. Niente prima del click. `reduced-motion` nel CSS: sì |
| [Yehor Herasymenko](https://herasymenkox.com/) — SOTD 11/12/2026, "digital designer" | WORK (04) / PROFILE / CONNECT. Toggle vista SLIDER/LIST | **Preloader %** ancora visibile a 4 s. Poi slider fullscreen: titolo progetto enorme su mockup 3D | PP Neue Montreal + Mono. Nome a 14 px, titoli giganti | Nero, lime #CEE49F, arancio | Transizioni slider GSAP, titoli che entrano | Overlay senza URL: 1 frase + tabella Anno/Deliverable/Agenzia/Premi/Link. Niente processo | Asciutto, solo dati | Nessun mailto in home, niente LinkedIn | **25,5 MB**. Mobile: preloader ancora a 5 s, 6 testi sotto 12 px (min 6,9 px) |
| [Pacôme Pertant](https://pacomepertant.com/) — SOTD 06/2026, motion & sound designer | works / about / contact + email in header. Viste spiral/list | Preloader, poi **gate audio** su sfera 3D. Nel mio test non sono riuscito a superarlo in ~15 s | Indivisible, minuscolo, "works" a 80 px | Nero, blu elettrico, verde | Sfera 3D (OGL), Lenis. Identità sonora | Non raggiunti | Minimal, minuscolo | Email in chiaro, LinkedIn, Behance | 2,3 MB. Mobile: no overflow, testo ≥ 18 px, stesso gate |
| [Artiom Yakushev](https://www.art-yakushev.com/) — SOTD 27/12/2025, creative digital designer | HOME / WORK / INFO / CONTACT + social. Ora locale in header | **Nero per oltre 10 s** in due browser diversi. Il testo c'è nel DOM ma è invisibile | Apparel (display) + Suisse | Nero | Intro e transizioni di pagina Webflow + GSAP + Lenis | /work con label "CASE STUDY ©" per progetto | Business ("solve specific business problems") | mailto, LinkedIn, Behance | Mobile: 1 riga visibile a 4 s |
| [Jesper Landberg](https://jesperlandberg.com/) — SOTD 29/09/2026, design engineer | Angoli: nome / PROFILE / FEATURED·FULL / NEWSLETTER | Loader, poi **carosello 3D curvo** di card-progetto su griglia prospettica | Un solo sans | Nero, bianco | WebGL (three). Il lavoro è la prima schermata | /projects/...: ~96 parole, descrizione + link. Niente processo | Nel DOM (invisibile): ruolo esplicito, "lead or sole developer", 77 premi | mailto, LinkedIn | 7,6 MB. Mobile: loader a 4 s, 5 testi sotto 12 px |
| [Elliott Mangham](https://elliott.mangham.dev/) — SOTD 02/12/2025, founder & technical director | Tab Projects / Awards, pannello "CREDENTIALS OPEN[+]" | Desktop: **barra di preload ferma al 40% dopo ~8 s** (258 media). Mobile: niente preloader, bio leggibile subito | Neue Montreal + Roobert Mono | #121212, bianco, viola | Astro + Svelte + GSAP + Lenis | Card in home, niente pagine progetto | Personale ("devoted father of two"). Numeri con disclaimer ("Figures describe our clients, not value created") | mailto, LinkedIn. Fascia di costo progetti dichiarata | Mobile: testo ≥ 11 px, no overflow. `reduced-motion`: sì |
| [Olha Lazarieva](https://www.olhalazarieva.com/) — SOTD 02/10/2025, creative designer | ABOUT ME / WORKS / SERVICES / CONNECT, email e telefono in header | **Preloader "0%" su fondo chiaro**, vuoto dopo ~8 s su desktop. Mobile: anello 3D "DESIGN THAT CHANGES THE WORLD" | Sofia Sans Condensed + Spline Sans Mono, tutto maiuscolo, lettere spaziate | Grigio chiarissimo #F7F7F7, nero | three/OGL (3 canvas), GSAP, Lenis | SPA, non verificati | Claim ("award-winning", "forward-thinking brands") | 3 mailto, LinkedIn, Dribbble, Behance | 5,5 MB, JS 452 KB. Mobile: testo ≥ 14 px |
| [Bruno Simon](https://bruno-simon.com/) — SOTD 21/01/2026, creative developer | Nessuna: è un videogioco 3D (guidi un'auto) | Anello di caricamento, poi "CLICK TO START" | Amatic SC, Nunito | Bordeaux scuro, magenta | Tutto è motion: è il prodotto (insegna three.js) | Nessuno in forma testuale | Ludico | **0 testo nel DOM**, 0 mailto | 7,1 MB. Senza WebGL non vedi niente |

## Gruppo B — brand/visual designer junior–mid assunti (8)

| Sito | Struttura e nav | Hero / prima schermata (~4 s) | Griglia e tipografia | Colore | Motion | Case study | Tono | CTA e contatti | Perf percepita e mobile 360 |
|---|---|---|---|---|---|---|---|---|---|
| [Claire Chen](https://www.clairechen.cool/) — Brand Designer @ Ramp, ex Instrument | WORK / ABOUT / PLAYGROUND / CONTACT | **Niente hero**: griglia 2 colonne di cover grandi (EA, Polar...) + nome cliente e tag ("branding, packaging, 3D") | Helvetica Neue + mono | Bianco/nero, il colore lo portano i lavori | Quasi nessuno | ~105 parole: tag deliverable, contesto, ruolo in 1ª persona ("I designed..."), link al live | Diretto | 1 mailto | Istantaneo. Mobile: lista nome + tag, 13–18 px |
| [Shreya Talegaonkar](https://www.shreyatalegaonkar.com/) — leads brand design @ LangChain, ~4 anni | Hamburger + bottone **Resume** sempre visibile | Nome gigante centrato con immagini-progetto che fluttuano. Subito sotto: Latest Projects, bio, Services | Manrope | #111 / panna #F0EDDA | Immagini fluttuanti, Lenis (Framer) | ~35 parole: 1 frase + Service / Tools / Date + immagini | 3ª persona, CV-like ("Currently, she leads brand design at LangChain") | mailto, LinkedIn, Behance, **CV PDF** | 14,6 MB. Mobile: 2 testi sotto 12 px |
| [Bruce Vansteenwinkel](https://www.bruce.center/) — Senior Designer @ Base Design (da stagista) | Nome / Info / Contact | **Solo testo**: bio breve in 1ª persona + elenco clienti in tipografia enorme. I clienti con case study sono link | Walter Neue, un solo font | Bianco, nero 85% | Nessuno | ~85 parole: cosa, concept, **crediti di team** ("Made at Base Design in collaboration with...") | Umano ("honest, human and socially aware") | 1 mailto | Istantaneo (~15 KB). Mobile: elenco 34 px |
| [Lauren Scarlett](https://laurenscarlett.com/) — Designer & AD, ex DESK | Work / Journal / Information + "Skip to content" | Una riga, "Design for art, culture, and commerce.", tanto bianco, poi griglia 3 colonne di cover | Helvetica Neue | Bianco/nero | Nessuno | ~75 parole: contesto di business + obiettivo ("ahead of international expansion") + Services + Credits | Sobrio | Email, Instagram, Are.na | 4,2 MB. Mobile: 14–16 px |
| [Jenna Carando](https://jennacarando.com/) — Brand Designer @ Mill, ex Gusto e Calm | Work / About / Contact | Logo-firma in lettering (la sua specialità) + griglia 2 colonne di foto grandi | Graphik | Bianco, #333 | Nessuno | **~1000 parole** (Gusto Rebrand): contesto → perché → obiettivo → team con ruoli → "I worked directly on:" + lista → stato del brand prima/dopo | Caldo, concreto | Contact page | 3,1 MB. Mobile: 25–36 px |
| [Jordan Layao](https://www.jlayao.com/) — Brand & UI Designer @ Focus Lab, ~6 anni | Link EMAIL / INSTAGRAM / LINKEDIN / **GITHUB** sotto l'hero | Frase di posizionamento 64 px, allineata a sinistra, in maiuscolo: "...IS A BRAND DESIGNER WHO CREATES VISUAL IDENTITIES..." + avatar 3D | Geist + Geist Mono + Doto | Bianco, #1C1C1C | Video inline | One-page: paragrafo per progetto (cliente → bisogno → risposta) | 3ª persona, chiaro | 2 mailto, LinkedIn, GitHub | **102 MB** (video). Mobile: 12–32 px |
| [Carlos Kun](https://carloskun.com/) — Designer @ Twoo, ex Toptal | 4 colonne: nome / Selected Works / Archive / About & Contact | Value proposition in 1ª persona, 109 px, **in basso a sinistra** su nero: "I help businesses to create brands and websites that look good and perform well." | Beausite Classic, un solo font | Nero/bianco | Minimo | ~140 parole: metadati (anno, categoria, studio, collaboratori) → contesto cliente → obiettivo → soluzione e applicazioni | Business, semplice | mailto, LinkedIn | 0,9 MB. Mobile: 13–46 px |
| [Martin Foucaut](https://www.martinfoucaut.com/) — motion/graphic indipendente, stage a Studio Dumbar e Thonik | Griglia-tabella con filtri All/Motion/Graphic/Web | Celle tipo database: bio in 3ª persona, contatti, servizi, studi con cui ha collaborato (Base Design, Ogilvy...), formazione, mostre | Font di sistema | Scuro, #EFEFEF | Minimo | Righe con Client / Service / Year / Link / Credit | Da CV, preciso | 3 mailto, telefono | Leggero. **Mobile: 27 testi su 28 sotto 12 px** |

---

## Conteggi trasversali (osservati)

| Criterio | Gruppo A (8) | Gruppo B (8) | Totale (16) |
|---|---|---|---|
| Preloader, gate o intro che nasconde il contenuto | **8/8** | 0/8 | 8/16 |
| Lavoro o testo leggibile a ~4 s su desktop | 0/8 | **8/8** | 8/16 |
| Scena WebGL/3D (canvas) in home | 6/8 | 0/8 (1 avatar 3D) | 6/16 |
| Fondo scuro come base | 7/8 | 3/8 | 10/16 |
| Font principale grottesco/sans | 8/8 | 8/8 | **16/16** |
| Serif come font principale | 0/8 | 0/8 | **0/16** |
| Una sola famiglia (+ al massimo un mono) | 6/8 | 6/8 | 12/16 |
| Mono come font secondario per etichette | 3/8 | 2/8 | 5/16 |
| Email cliccabile in home o header | 6/8 | 7/8 | 13/16 |
| Link LinkedIn | 6/8 | 3/8 | 9/16 |
| Link a CV/Resume | 0/8 | 1/8 | 1/16 |
| Ruolo/posizionamento in una frase leggibile nella prima schermata | 3/8 (dopo gate/intro) | 5/8 | 8/16 |
| Case study con ruolo personale esplicito (1ª persona o crediti) | 2/8 | 6/8 | 8/16 |
| Case study con struttura problema → processo → soluzione → risultato | 0/8 | 1/8 (Jenna, senza metriche) | 1/16 |
| Case study con un risultato misurato | 0/8 | 0/8 | **0/16** |
| Sezione separata per lavori personali (Playground, Archive, Personal) | 0/8 | 3/8 | 3/16 |
| `prefers-reduced-motion` nel CSS | 2/8 | 0/8 | 2/16 |
| Overflow orizzontale a 360 px | 0/8 | 0/8 | 0/16 |
| Testo sotto 12 px nella prima schermata mobile | 3/8 | 2/8 | 5/16 |
| Toggle di vista (slider/lista, featured/full, filtri) | 4/8 | 1/8 | 5/16 |
| Toggle di "modalità/personalità" tipo Pro/Weird | 0/8 | 0/8 | **0/16** |
| Si presentano come design + code ("design engineer", GitHub, tech director) | 3/8 | 1/8 | 4/16 |

Stack visti: Webflow 3, Framer 2, Squarespace 2, Cargo 1, Nuxt 3, Astro 1. GSAP in 5/8 del gruppo A, Lenis in 4/8 A + 1 B, three/OGL in 5/8 A.

---

## Fonti sul recruiting (cosa dice chi assume)

| Fonte | Chi parla | Data | Punti chiave |
|---|---|---|---|
| [NN/g, 5 Steps to Creating a UX-Design Portfolio](https://www.nngroup.com/articles/ux-design-portfolios/) | Rachel Krause. Survey su **204 professionisti UX che assumono** | ago 2019 | 3–5 case study. Ogni case: problema, **ruolo e collaborazione**, come sei arrivato alla soluzione, sfide e concept scartati, impatto su utenti e business, cosa hai imparato. Deve essere scansionabile. "Resist the urge to go overboard on a flashy template." |
| [uxdesign.cc, survey di Garron Engstrom](https://uxdesign.cc/ever-wonder-how-recruiters-look-at-your-design-portfolio-cc8dd1ecb698) | Director of Product Design @ Meta Social Impact. 100+ risposte da recruiter e manager | lug 2020 | **80% dei recruiter guarda ≤ 3 minuti**. 54% dei manager 5–10 min. Prima cosa guardata: un riassunto in alto con problema, soluzione e risultato. Recruiter: craft visivo al 1° posto. Manager: comunicazione e storytelling. Red flag: case study tutti uguali (titolo, paragrafo, immagine). |
| [DESK, intervista a Michael Bierut](https://vanschneider.com/how-to-get-a-design-job-at-pentagram) | Partner Pentagram NY | mar 2017 | Il portfolio conta quanto curiosità e capacità di parlarne. Errori di spelling "drive me crazy". |
| [DESK, intervista a Brian Collins e Karin Soukup](https://vanschneider.com/get-job-collins) | COLLINS | nov 2018 | La cura del dettaglio è "table-stakes", anche per i junior. Sì alla sperimentazione. No a lavori che copiano tutto il resto. |
| [It's Nice That, consigli dagli studi](https://www.itsnicethat.com/features/the-graduates-2017-advice-portfolio-tips-from-top-studios-040517) | Pentagram (J. Hudson-Powell), ustwo, W+K London, Moving Brands | 2017 | Scrivi il **tuo ruolo** nei progetti di gruppo. Mostra il processo. Niente mockup generici. Non aprire con una tua foto: prima il lavoro. Moving Brands: 2–3 progetti forti, "quality over quantity". ustwo: deve essere facile arrivare ai lavori. |
| [Creative Boom, cosa cercano nei junior nel 2026](https://www.creativeboom.com/tips/in-2026-heres-what-creative-recruiters-are-looking-for-in-juniors/) | Wolff Olins, PlayStation, monopo london, helloMuller | mag 2026 | Mostra il ragionamento: PlayStation racconta di un candidato col portfolio forte che non sapeva spiegare nessuna scelta. Il lavoro non deve essere perfetto: conta il punto di vista. Spazio anche alla roba strana ("the weird stuff"). |
| [The Brand Identity, cosa cercano gli studi nei junior](https://the-brandidentity.com/insight/what-do-studios-look-for-in-junior-designers-we-asked-justified-studio-only-and-the-district) | Only, The District, Justified Studio | giu 2022 | Spiega in poche parole (chi valuta ha poco tempo). Il portfolio deve aprirsi facilmente, non come un file pesante. Meglio un'idea forte eseguita male che una forma lucida senza idea. |
| [Figma, Breaking in](https://www.figma.com/blog/breaking-in-a-guide-to-landing-your-first-product-design-role/) | Product designer di Figma | n.d. | Meglio profondità che quantità. Problema → tappe → conclusione, "why" prima del "what". **No a "riskier personality flourishes"** al posto della cura del dettaglio. No a link rotti e layout che si rompono su schermi diversi. |

### Dove le fonti si contraddicono

- **Personalità vs sobrietà.** Figma e NN/g mettono in guardia da fronzoli e template vistosi. Creative Boom 2026 (Wolff Olins, monopo) e The Brand Identity premiano il punto di vista e la roba strana. Le prime parlano di product/UX in azienda, le seconde di studi di brand. Per Ric contano tutte e due: aziende e studi.
- **Quanti progetti.** Moving Brands dice 2–3, NN/g 3–5, Figma non dà numeri ("depth trumps breadth").
- **Quanto tempo ti danno.** Recruiter ≤ 3 min (80%). Design manager 5–10 min (54%). Stessa survey, pubblico diverso.
- **Dati vs fonti.** Le fonti di recruiting chiedono processo e risultati. Nessuno dei 16 siti ha un risultato misurato e solo 1 su 16 ha la struttura completa. Il gruppo B si fa assumere lo stesso, con case brevi ma con ruolo e crediti chiari. Mia inferenza: per brand/visual il ruolo esplicito e il contesto pesano più delle metriche, che spesso il junior non ha.

### Fonti datate

Bierut 2017, Collins 2018, It's Nice That 2017 e NN/g 2019 hanno 6–9 anni. Le uso solo dove le confermano fonti recenti (Creative Boom 2026) o i siti osservati.
