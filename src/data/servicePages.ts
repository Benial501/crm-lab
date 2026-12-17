export type ServicePage = {
  slug: string
  title: string
  seoTitle: string
  description: string
  eyebrow: string
  h1: string
  hero: string[]
  priceLabel: string
  priceNote: string
  contactTopic: string
  problems: string[]
  solutions: string[]
  features: string[]
  process: Array<{ title: string; body: string }>
  examples: Array<{ title: string; body: string; href?: string; label?: string }>
  faqs: Array<{ q: string; a: string }>
  ctaTitle: string
  ctaBody: string
}

/**
 * Contenuti originali delle pagine servizio.
 * WALLT è un prodotto reale; gli altri progetti citati sono concept
 * dimostrativi e vengono sempre dichiarati come tali.
 */
export const servicePages: ServicePage[] = [
  {
    slug: 'siti-web',
    title: 'Siti web professionali',
    seoTitle: 'Siti web a Firenze e dintorni | CRM LAB',
    description:
      'CRM LAB progetta landing page e siti aziendali su misura per attività, professionisti e PMI. Landing da 350 €, sito aziendale da 700 €, sito aggiornabile da 1.100 €.',
    eyebrow: 'Servizio · Siti web',
    h1: 'Un sito che spiega chi sei, prima ancora di venderti.',
    hero: [
      'Molte attività lavorano bene, ma online sembrano tutte uguali: una home generica, servizi elencati senza ordine, contatti nascosti in fondo. Costruisco siti chiari, veloci da consultare e coerenti con il modo in cui lavori davvero.',
      'Parli direttamente con Christian Maiolo, che segue struttura, contenuti e messa online senza rimbalzarti tra figure diverse. Seguo attività e professionisti tra Firenze, Signa, Lastra a Signa, Prato ed Empoli, e progetti a distanza quando il lavoro lo consente.',
    ],
    priceLabel: 'Landing da 350 € · sito aziendale da 700 € · aggiornabile da 1.100 €',
    priceNote: 'Prezzi di partenza per la realizzazione. Dominio, hosting, licenze e servizi esterni sono indicati separatamente nel preventivo.',
    contactTopic: 'area:siti-web',
    problems: [
      'Non è chiaro cosa offri, a chi ti rivolgi e perché sceglierti.',
      'Le informazioni importanti sono sparse tra social, messaggi e vecchie pagine.',
      'Da smartphone il sito è scomodo, lento da leggere o con pulsanti poco usabili.',
      'Ogni piccola modifica richiede di inseguire qualcuno, oppure il sito resta fermo per anni.',
      'La grafica non rispecchia più il livello del tuo lavoro.',
    ],
    solutions: [
      'Costruisco la struttura intorno alle domande reali dei tuoi clienti: cosa fai, per chi è adatto, come funziona, quanto può costare e come contattarti. La gerarchia dei contenuti viene prima dell’effetto visivo.',
      'Se serve una sola pagina per una campagna o un servizio, la landing concentra tutto su un’unica azione. Se devi presentare l’attività nel suo insieme, il sito aziendale organizza servizi, metodo e contatti. Se vuoi aggiornare contenuti in autonomia, il sito aggiornabile lascia un pannello semplice per il tipo di contenuto concordato.',
    ],
    features: [
      'Struttura delle pagine e testi orientati alla comprensione',
      'Design responsive, pensato per smartphone, tablet e desktop',
      'Sezioni servizi, chi sono, domande frequenti e contatti con percorsi chiari',
      'Modulo di contatto e collegamenti diretti a email e WhatsApp, se utili',
      'Collegamento a mappe, social e schede già esistenti dell’attività',
      'SEO tecnica: titoli, descrizioni, struttura dei contenuti e prestazioni',
      'Nel sito aggiornabile: area di gestione per il contenuto previsto',
      'Privacy e cookie impostati in base agli strumenti effettivamente utilizzati',
    ],
    process: [
      { title: 'Conversazione iniziale', body: 'Racconti l’attività, i clienti che cerchi e cosa non funziona oggi. Le domande giuste, in ordine, senza questionari infiniti.' },
      { title: 'Struttura e contenuti', body: 'Definiamo pagine, messaggi chiave e materiali da raccogliere o produrre.' },
      { title: 'Design e sviluppo', body: 'Vedi il sito prendere forma e puoi commentare le scelte mentre si costruisce, non a lavoro finito.' },
      { title: 'Verifica e messa online', body: 'Controllo testi, collegamenti e visualizzazione su dispositivi diversi, poi pubblico.' },
      { title: 'Consegna', body: 'Ti spiego come è fatto il sito e, se è aggiornabile, come gestire le modifiche in autonomia.' },
    ],
    examples: [
      { title: 'Professionista o studio', body: 'Presentare servizi, metodo e contatti senza sembrare una copia di mille altri siti.' },
      { title: 'Attività locale', body: 'Artigiano, negozio, ristorante o struttura ricettiva che vuole essere trovata e contattata senza passaggi inutili.' },
      { title: 'Casale Aurora — concept dimostrativo', body: 'Mostra come una struttura ricettiva può raccontare camere ed esperienze e raccogliere prenotazioni dirette.', href: '/progetti/casale-aurora', label: 'Guarda il concept Casale Aurora' },
      { title: 'Linea Outdoor — concept dimostrativo', body: 'Un sito aziendale con preventivo guidato per pergole, serramenti e tende, basato su misure, località e foto.', href: '/progetti/linea-outdoor', label: 'Guarda il concept Linea Outdoor' },
    ],
    faqs: [
      { q: 'Quanto costa un sito?', a: 'Una landing page parte da 350 €, un sito aziendale da 700 € e un sito aggiornabile da 1.100 €. Il preventivo finale dipende da pagine, contenuti e funzionalità e viene definito prima di iniziare.' },
      { q: 'Devo avere già testi e foto pronti?', a: 'Aiuta, ma non è indispensabile partire da materiali perfetti. Valutiamo insieme cosa esiste, cosa va sistemato e cosa serve davvero. La scrittura estesa e la produzione fotografica non sono comprese se non indicate nel preventivo.' },
      { q: 'Potrò modificare il sito da solo?', a: 'Con il sito aggiornabile sì, per il tipo di contenuto previsto. Per landing e sito aziendale le modifiche si concordano a parte oppure rientrano in un piano di manutenzione.' },
      { q: 'Il sito sarà visibile su Google?', a: 'Imposto le basi tecniche e contenutistiche perché possa essere indicizzato e compreso. Nessuno può promettere posizioni garantite.' },
    ],
    ctaTitle: 'Raccontami la tua attività.',
    ctaBody: 'Capiamo insieme se ti serve una landing, un sito aziendale o un sito aggiornabile — e cosa deve contenere per funzionare.',
  },
  {
    slug: 'e-commerce',
    title: 'E-commerce',
    seoTitle: 'E-commerce su misura per negozi e brand | CRM LAB',
    description:
      'CRM LAB realizza e-commerce su misura per attività e PMI: catalogo, pagamenti, spedizioni e gestione ordini costruiti intorno al tuo modo di vendere. Su preventivo.',
    eyebrow: 'Servizio · E-commerce',
    h1: 'Vendere online senza trasformare il negozio in un secondo lavoro.',
    hero: [
      'Un e-commerce non è solo un catalogo con un pulsante “acquista”. È magazzino, pagamenti, spedizioni, resi, messaggi dei clienti e conti da far quadrare. Progetto negozi online partendo da come vendi già — in negozio, al telefono, sui social.',
      'Ogni progetto è su preventivo, perché cataloghi, logiche di prezzo e integrazioni cambiano molto da un’attività all’altra. Il rapporto resta diretto: una sola persona segue analisi, costruzione e avvio.',
    ],
    priceLabel: 'Su preventivo',
    priceNote: 'La cifra dipende da catalogo, varianti, pagamenti, spedizioni, gestione ordini e integrazioni. Nessun prezzo minimo inventato.',
    contactTopic: 'area:ecommerce',
    problems: [
      'Ogni ordine tramite messaggi richiede scambi infiniti per disponibilità, pagamento e consegna.',
      'Il catalogo è difficile da aggiornare e mostra prodotti esauriti o prezzi vecchi.',
      'I clienti abbandonano perché il percorso è confuso o i costi compaiono solo alla fine.',
      'Ordini, pagamenti e spedizioni vivono in strumenti separati e vanno ricuciti a mano.',
      'La piattaforma attuale costa, limita o impone un aspetto che non rappresenta il brand.',
    ],
    solutions: [
      'Disegno il percorso d’acquisto dal punto di vista di chi compra: trovare il prodotto, capire varianti e costi, pagare senza attriti, ricevere conferma e aggiornamenti.',
      'Dal tuo lato, prodotti, ordini e clienti devono restare leggibili in un unico posto. La piattaforma viene scelta in base a catalogo, volumi e autonomia desiderata, non per abitudine.',
    ],
    features: [
      'Catalogo con categorie, varianti, disponibilità e schede prodotto complete',
      'Carrello e checkout chiari, con costi di spedizione trasparenti',
      'Pagamenti online tramite provider esterno, configurati sul tuo conto',
      'Gestione ordini, stati di lavorazione ed email automatiche al cliente',
      'Regole di spedizione, ritiro in negozio e consegna locale, dove utili',
      'Codici sconto e promozioni, se fanno parte della strategia',
      'Pannello di gestione per prodotti, prezzi e ordini',
      'Basi SEO per categorie e prodotti e collegamenti ai canali social',
    ],
    process: [
      { title: 'Analisi della vendita attuale', body: 'Prodotti, margini, spedizioni, pagamenti e domande frequenti dei clienti: prima capisco il negozio reale.' },
      { title: 'Progettazione', body: 'Struttura del catalogo, percorso d’acquisto e regole di gestione definite prima di costruire.' },
      { title: 'Costruzione e configurazione', body: 'Design, catalogo iniziale, pagamenti e spedizioni impostati e provati con ordini di test.' },
      { title: 'Formazione pratica', body: 'Ti mostro come gestire prodotti e ordini nelle situazioni di ogni giorno.' },
      { title: 'Avvio assistito', body: 'I primi ordini li seguiamo insieme, correggendo ciò che l’uso reale mette in luce.' },
    ],
    examples: [
      { title: 'Negozio fisico', body: 'Vendere anche fuori orario e fuori zona, senza duplicare il lavoro di magazzino.' },
      { title: 'Produttore o artigiano', body: 'Una gamma selezionata, dove la scheda prodotto racconta materiali, tempi e cura.' },
      { title: 'ATELIER — concept dimostrativo', body: 'E-commerce di abbigliamento collegato a gestionale e scorte del negozio fisico, con vendita editoriale e operativa insieme.', href: '/progetti/atelier', label: 'Guarda il concept ATELIER' },
      { title: 'Asporto — concept dimostrativo', body: 'Ordini da asporto raccolti dal sito del locale, senza commissioni per ordine: un modello utile anche per vendite locali semplici.', href: '/progetti/ordini-asporto', label: 'Guarda il concept Asporto' },
    ],
    faqs: [
      { q: 'Quanto costa un e-commerce?', a: 'È su preventivo: dipende da catalogo, funzionalità, integrazioni e materiali disponibili. Dopo l’analisi ricevi una proposta con perimetro e costi chiari.' },
      { q: 'Devo già avere foto e descrizioni dei prodotti?', a: 'Aiuta, ma si può iniziare dai prodotti principali e costruire un metodo coerente per aggiungere gli altri.' },
      { q: 'Potrò gestire ordini e prodotti da solo?', a: 'Sì: il pannello viene configurato sulle operazioni quotidiane e spiegato con esempi pratici. Per attività complesse resta possibile un supporto continuativo.' },
      { q: 'Posso vendere con ritiro o consegna locale?', a: 'Sì, se ha senso per l’attività: ritiro, consegna in zona e spedizione possono convivere con regole e costi distinti.' },
    ],
    ctaTitle: 'Partiamo da come vendi oggi.',
    ctaBody: 'Raccontami prodotti, clienti e difficoltà attuali: ti propongo una struttura proporzionata, con preventivo trasparente.',
  },
  {
    slug: 'automazioni-ai',
    title: 'Automazioni AI',
    seoTitle: 'Automazioni AI per attività e PMI | CRM LAB',
    description:
      'CRM LAB crea automazioni e flussi AI per richieste, documenti e attività ripetitive, con controllo umano. Automazione semplice da 250 €, progetti su misura su preventivo.',
    eyebrow: 'Servizio · Automazioni AI',
    h1: 'Meno attività ripetitive. Più tempo per il lavoro vero.',
    hero: [
      'Ogni settimana si perdono ore in compiti sempre uguali: ricopiare dati, rispondere alle stesse domande, inseguire conferme, preparare documenti da zero. Collego gli strumenti che già usi e lascio all’AI solo la parte in cui serve davvero: leggere, classificare, riassumere, preparare una bozza.',
      'Niente robot che fingono di essere te e niente promesse miracolose. Un’automazione semplice parte da 250 €; i flussi più articolati si definiscono su preventivo.',
    ],
    priceLabel: 'Automazione semplice da 250 €',
    priceNote: 'Un flusso circoscritto tra massimo due servizi compatibili. Elaborazioni AI di documenti, API complesse e migrazioni sono su preventivo.',
    contactTopic: 'area:automazioni-ai',
    problems: [
      'Le richieste arrivano da sito, email e messaggi, e qualcuna si perde o viene risposta tardi.',
      'Gli stessi dati vengono ricopiati tra moduli, fogli di calcolo e gestionali.',
      'Rispondi ogni giorno alle medesime domande su orari, prezzi e procedure.',
      'Preventivi e documenti nascono ogni volta da un foglio bianco.',
      'Le informazioni utili sono sparse e ritrovarle richiede più tempo che usarle.',
    ],
    solutions: [
      'Parto da un compito concreto, non da “mettere l’AI in azienda”. Mappo il flusso attuale e decidiamo cosa automatizzare, cosa lasciare alle persone e dove serve un controllo umano.',
      'L’AI può leggere una richiesta e proporre una risposta, estrarre dati, classificare messaggi o preparare una sintesi. Le azioni delicate restano sotto la tua approvazione.',
    ],
    features: [
      'Raccolta e smistamento automatico delle richieste',
      'Risposte assistite alle domande frequenti, con revisione umana',
      'Estrazione di dati da email e documenti verso fogli, CRM o gestionali',
      'Preparazione assistita di preventivi, email e documenti ricorrenti',
      'Notifiche e promemoria per scadenze, appuntamenti e follow-up',
      'Sintesi di conversazioni e lunghe catene di messaggi',
      'Collegamento tra strumenti già in uso, quando tecnicamente possibile',
      'Registri di controllo per verificare cosa l’automazione ha fatto',
    ],
    process: [
      { title: 'Collo di bottiglia', body: 'Scegliamo il compito ripetitivo che pesa di più: uno solo, per iniziare bene.' },
      { title: 'Mappa del flusso', body: 'Passaggi, strumenti e casi particolari, inclusi quelli in cui l’automazione deve fermarsi e chiedere.' },
      { title: 'Costruzione e prova', body: 'Test su casi reali della tua attività, non su esempi da brochure.' },
      { title: 'Avvio supervisionato', body: 'All’inizio controlli gli esiti; la supervisione si riduce solo se il flusso si dimostra affidabile.' },
      { title: 'Estensione graduale', body: 'Solo dopo che il primo flusso funziona valutiamo il successivo.' },
    ],
    examples: [
      { title: 'Studio o professionista', body: 'Richieste simili ordinate e classificate, con bozze di risposta pronte da approvare.' },
      { title: 'Prenotazioni e appuntamenti', body: 'Conferme, promemoria e raccolte dati senza rincorrere i clienti.' },
      { title: 'Asporto — concept dimostrativo', body: 'Ordini e richieste di un locale raccolti in un flusso unico, dalla scelta del cliente alla comanda.', href: '/progetti/ordini-asporto', label: 'Guarda il concept Asporto' },
      { title: 'WALLT — prodotto reale', body: 'Importazione dell’estratto conto con categoria proposta riga per riga e segnalazione dei duplicati: automazione utile, controllabile.', href: '/progetti/wallt', label: 'Scopri WALLT' },
    ],
    faqs: [
      { q: 'Quanto costa un’automazione?', a: 'Un’automazione semplice parte da 250 €. Flussi con più strumenti, più passaggi o componenti AI avanzate vengono quotati su preventivo.' },
      { q: 'L’AI risponderà ai clienti al posto mio?', a: 'Solo se lo decidi tu e solo per i casi definiti insieme. Di solito l’AI prepara e propone; l’invio finale resta tuo.' },
      { q: 'Devo cambiare gli strumenti che uso già?', a: 'Di solito no: l’obiettivo è collegare ciò che hai. Se uno strumento impedisce davvero l’automazione, lo valutiamo prima di qualsiasi cambiamento.' },
      { q: 'I miei dati sono al sicuro?', a: 'I flussi limitano i dati trattati a quelli necessari. Prima dell’avvio chiariamo dove passano i dati, chi può vederli e quali fornitori sono coinvolti.' },
    ],
    ctaTitle: 'Qual è il compito che ti ruba più tempo?',
    ctaBody: 'Descrivimelo in poche righe: ti dico se si può automatizzare, come, e con quale investimento di partenza.',
  },
  {
    slug: 'sistemi-su-misura',
    title: 'Sistemi digitali su misura',
    seoTitle: 'Sistemi e gestionali su misura | CRM LAB',
    description:
      'CRM LAB progetta sistemi digitali su misura per attività e PMI: gestionali, dashboard, aree riservate e strumenti interni costruiti sui tuoi processi. Su preventivo.',
    eyebrow: 'Servizio · Sistemi su misura',
    h1: 'Quando il software pronto non basta, lo costruisco intorno a te.',
    hero: [
      'A un certo punto fogli di calcolo, chat e programmi generici smettono di bastare: i dati sono ovunque, le procedure vivono nella testa di qualcuno e ogni eccezione diventa un problema.',
      'Progetto gestionali leggeri, dashboard, aree riservate e strumenti di lavoro modellati sui processi reali. Ogni progetto è su preventivo e può crescere per fasi.',
    ],
    priceLabel: 'Su preventivo, per fasi',
    priceNote: 'Il costo dipende da flussi, utenti, permessi, dati e integrazioni. Si parte dal nucleo indispensabile.',
    contactTopic: 'area:sistemi-digitali',
    problems: [
      'Informazioni di clienti, ordini o lavori sparse tra fogli, email e messaggi.',
      'Il gestionale standard fa cento cose che non usi e manca di quella che ti serve.',
      'Ogni collaboratore lavora a modo suo e il risultato dipende da chi c’è quel giorno.',
      'I clienti chiedono aggiornamenti che potresti mostrare in un’area dedicata.',
      'Crescere significa aggiungere caos, perché i processi non reggono più volume.',
    ],
    solutions: [
      'Non parto dalla tecnologia, ma dal processo: come entra una richiesta, chi la lavora, quali stati attraversa, cosa vede il cliente e cosa resta interno.',
      'Il sistema può affiancare gli strumenti esistenti invece di sostituirli tutti in una volta: spesso conviene digitalizzare un passaggio alla volta e verificare sul campo.',
    ],
    features: [
      'Anagrafiche clienti, lavori, ordini o pratiche con storico',
      'Flussi con stati, responsabilità e scadenze visibili',
      'Aree riservate per clienti o collaboratori, con accessi differenziati',
      'Prenotazioni, richieste e moduli strutturati collegati al sistema',
      'Documenti generati dai dati già presenti',
      'Ricerca e filtri rapidi sulle informazioni quotidiane',
      'Notifiche automatiche nei passaggi chiave',
      'Collegamenti con sito, e-commerce o automazioni già attivi',
    ],
    process: [
      { title: 'Analisi dei processi', body: 'Osservo come lavori oggi, incluse le eccezioni: è lì che i sistemi generici falliscono.' },
      { title: 'Progettazione', body: 'Schermate e flussi principali definiti e corretti insieme prima di costruire.' },
      { title: 'Costruzione per fasi', body: 'Prima il nucleo indispensabile, messo alla prova con il lavoro reale.' },
      { title: 'Verifica e adozione', body: 'Chi userà il sistema viene accompagnato finché il nuovo flusso diventa abitudine.' },
      { title: 'Consegna ed evoluzione', body: 'Accessi e documentazione trasferiti; nuove funzioni valutate dopo l’uso.' },
    ],
    examples: [
      { title: 'Attività di servizi', body: 'Seguire richieste, appuntamenti e stati di lavorazione senza perdere pezzi.' },
      { title: 'PMI con più collaboratori', body: 'Procedure condivise e dati finalmente in un unico posto.' },
      { title: 'WALLT — prodotto reale', body: 'Da un’esigenza specifica a un prodotto digitale funzionante: conti, movimenti, budget, obiettivi e importazione estratti conto.', href: '/progetti/wallt', label: 'Scopri WALLT' },
      { title: 'ATELIER — concept dimostrativo', body: 'Gestionale collegato a e-commerce e scorte del negozio fisico, mostrato come concept dimostrativo.', href: '/progetti/atelier', label: 'Guarda il concept ATELIER' },
    ],
    faqs: [
      { q: 'Quanto costa un sistema su misura?', a: 'È su preventivo e dipende da processi, utenti, integrazioni e complessità. La proposta può essere per fasi, partendo dal nucleo essenziale.' },
      { q: 'Devo sostituire tutto quello che uso adesso?', a: 'Non necessariamente. Spesso il sistema convive con gli strumenti esistenti e li collega meglio.' },
      { q: 'Chi lo userà deve essere esperto di tecnologia?', a: 'No: lo strumento viene disegnato sulle abitudini di chi lo userà ogni giorno e introdotto con accompagnamento pratico.' },
      { q: 'E se le esigenze cambiano?', a: 'È previsto: nuove funzioni si aggiungono per fasi, valutando costi e priorità di volta in volta.' },
    ],
    ctaTitle: 'Raccontami dove il lavoro si inceppa.',
    ctaBody: 'Da lì capiamo se serve un sistema su misura, quanto deve essere grande e da quale fase partire.',
  },
  {
    slug: 'manutenzione',
    title: 'Manutenzione e assistenza',
    seoTitle: 'Manutenzione siti web e assistenza | CRM LAB',
    description:
      'CRM LAB segue manutenzione, aggiornamenti, sicurezza e piccole evoluzioni di siti ed e-commerce, anche non realizzati dallo studio. Piani su preventivo.',
    eyebrow: 'Servizio · Manutenzione',
    h1: 'Il sito è online. Qualcuno deve anche occuparsene.',
    hero: [
      'Un sito pubblicato non è un lavoro finito: aggiornamenti, copie di sicurezza, contenuti da rinfrescare, moduli che smettono di funzionare e piccole migliorie sempre rimandate.',
      'Seguo anche siti ed e-commerce non realizzati da CRM LAB, dopo una verifica dello stato tecnico. I piani sono su preventivo e calibrati sul supporto che serve davvero.',
    ],
    priceLabel: 'Su preventivo',
    priceNote: 'Dipende da piattaforma, frequenza dei controlli, copie di sicurezza e modifiche incluse. Nessun pacchetto gonfiato.',
    contactTopic: 'area:manutenzione',
    problems: [
      'Nessuno sa chi aggiorna il sito e gli aggiornamenti rimandati diventano un rischio.',
      'Un modulo smette di inviare email e te ne accorgi dai clienti mancati.',
      'Testi, foto, orari, servizi e prezzi non corrispondono più alla realtà.',
      'Dominio, hosting e servizi collegati scadono senza controllo.',
      'Ogni piccola modifica richiede un tecnico nuovo e di rispiegare tutto.',
    ],
    solutions: [
      'Imposto una routine proporzionata: aggiornamenti tecnici, verifiche, copie di sicurezza e controllo delle parti che portano contatti e vendite.',
      'Le piccole modifiche entrano in un flusso semplice: le richiedi, vengono fatte, ti viene confermato. Parli con chi può intervenire, non con un centralino.',
    ],
    features: [
      'Aggiornamenti tecnici con verifiche successive',
      'Copie di sicurezza periodiche e controllo di integrità',
      'Monitoraggio di disponibilità e moduli di contatto',
      'Piccole modifiche a testi, immagini e informazioni ricorrenti',
      'Controllo di dominio, hosting, certificati e servizi collegati',
      'Verifiche su velocità, collegamenti e visualizzazione mobile',
      'Supporto in caso di malfunzionamenti, secondo il piano concordato',
      'Suggerimenti di miglioramento quando qualcosa merita attenzione',
    ],
    process: [
      { title: 'Verifica iniziale', body: 'Stato tecnico, aggiornamenti arretrati, sicurezza e servizi collegati, anche se il sito non l’ho fatto io.' },
      { title: 'Piano su misura', body: 'Cosa include la manutenzione e cosa resta fuori, con costi chiari.' },
      { title: 'Routine di controllo', body: 'Aggiornamenti, copie di sicurezza e verifiche con regolarità.' },
      { title: 'Richieste semplici', body: 'Per le modifiche scrivi come preferisci; vengono prese in carico e confermate.' },
      { title: 'Revisione periodica', body: 'Riguardiamo insieme cosa funziona, cosa aggiornare e cosa potrebbe crescere.' },
    ],
    examples: [
      { title: 'Attività locale', body: 'Un sito vetrina che deve restare aggiornato, sicuro e raggiungibile senza pensieri.' },
      { title: 'E-commerce', body: 'Catalogo, pagamenti e moduli devono funzionare ogni giorno, soprattutto nei periodi intensi.' },
      { title: 'Professionista', body: 'Delegare tecnica e piccole modifiche per concentrarsi sui clienti.' },
      { title: 'Sito ereditato', body: 'Un sito di un precedente fornitore da rimettere in ordine e poi seguire con continuità.' },
    ],
    faqs: [
      { q: 'Quanto costa la manutenzione?', a: 'È su preventivo: dipende da tipo di sito, piattaforma, frequenza dei controlli e modifiche incluse. Dopo la verifica ricevi una proposta chiara.' },
      { q: 'Segui anche siti che non hai realizzato?', a: 'Sì, dopo una verifica tecnica. Se emergono problemi preesistenti, te li segnalo prima di iniziare.' },
      { q: 'Cosa succede se il sito smette di funzionare?', a: 'Intervengo per ripristinare il servizio, usando anche le copie di sicurezza quando necessario e secondo il piano concordato.' },
      { q: 'Le modifiche ai contenuti sono incluse?', a: 'Le piccole modifiche possono rientrare nel piano in misura definita insieme. Nuove sezioni, restyling e funzionalità vengono preventivati a parte.' },
    ],
    ctaTitle: 'Togliti il pensiero del sito.',
    ctaBody: 'Richiedi una verifica: ti dico in che stato è, cosa va sistemato e quale piano ha senso per te.',
  },
]

export const servicePageBySlug = (slug: string | undefined) =>
  servicePages.find((page) => page.slug === slug)
