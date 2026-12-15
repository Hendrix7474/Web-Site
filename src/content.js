export const C = {
  // FOOTER (tutte le pagine). Gruppi di link: su telefono diventano a fisarmonica.
  // Il gruppo Programmi elenca da solo i programmi (nomi presi da "programs") e poi i link qui sotto.
  foot: {
    tagline: '[Programmi online di preparazione atletica per giocatori di basket]', // una riga: cosa fa OTS
    groups: [
      { title: 'Programmi', programs: true, links: [
        { label: 'Tutti i programmi', href: 'programmi.html' },
        { label: 'Trova il tuo programma', href: 'programmi.html#quiz' }
      ] },
      { title: 'OTS', links: [
        { label: 'Il metodo', href: 'metodo.html' },
        { label: 'Chi siamo', href: 'chi-siamo.html' },
        { label: 'In arrivo', href: 'pro.html' },
        { label: 'Domande frequenti', href: 'domande.html' },
        { label: 'Area riservata', href: '#area-riservata' }
      ] }
    ],
    contactTitle: 'Contatti', // l'email è contactMail, la stessa della pagina Domande
    contactNote: 'Ti rispondiamo entro un giorno lavorativo.',
    // Link ai profili da inserire (es. 'https://www.instagram.com/...'); finché sono vuoti il link non porta da nessuna parte.
    social: [
      { name: 'Instagram', icon: 'instagram', href: '' },
      { name: 'TikTok', icon: 'tiktok', href: '' }
    ],
    socialLabel: 'OTS sui social',
    socialOn: 'OTS su',
    company: '[Ragione sociale] · P.IVA [00000000000]',
    legalLabel: 'Informazioni legali',
    legal: [
      { label: 'Privacy', href: '#' },
      { label: 'Cookie', href: '#' },
      { label: 'Termini e condizioni', href: '#' }
    ]
  },
  // Header links (centre). page: the body[data-page] values that mark the link as current.
  nav: [
    { label: 'Programmi', href: 'programmi.html', pages: ['programmi', 'programma'] },
    { label: 'Chi siamo', href: 'chi-siamo.html', pages: ['chi-siamo'] },
    { label: 'FAQ', href: 'domande.html', pages: ['domande'] }
  ],
  navLogin: 'Accedi',
  loginHref: '#area-riservata',
  menuOpen: 'Apri il menu',
  menuClose: 'Chiudi il menu',
  home: 'Home',

  pages: {
    programmi: { slash: '/ Programmi online', title: 'Tutti i programmi', text: 'Percorsi completi da seguire dall’app, con il video di ogni esercizio. Filtra per obiettivo o fai il quiz.' },
    metodo: { slash: '/ Metodo', title: 'Il metodo OTS', text: 'Quattro basi che lavorano insieme, con carichi adatti all’età e progressioni pensate per anni.' },
    'chi-siamo': { slash: '/ Chi siamo', title: 'Chi ti allena', text: 'Preparatori che lavorano ogni giorno con atleti giovani, le loro famiglie e le società.' },
    pro: { slash: '/ In arrivo', title: 'Tecnica e pro', text: 'Nuovi percorsi per la parte tecnica e per gli atleti professionisti.' },
    domande: { slash: '/ Domande', title: 'Domande frequenti', text: 'Acquisto, app, età e attrezzatura. Se non trovi la risposta, scrivici.' }
  },

  filterAll: 'Tutti',
  filterLabel: 'Filtra per obiettivo',
  goals: ['Forza', 'Velocità', 'Prevenzione'],
  details: 'Scopri il programma',
  backAll: '← Tutti i programmi',
  includesTitle: 'Cosa trovi dentro',
  includes: ['Schede settimanali con serie, ripetizioni e recuperi', 'Video di ogni esercizio, spiegato passo per passo', 'App e area riservata, sempre con te', 'Progressione dei carichi pensata per l’età'],
  forWhoTitle: 'Per chi è',
  forWho: ['[Età e livello dell’atleta]', '[Sport praticati]', '[Attrezzatura necessaria]'],
  weeksTitle: 'Come è fatto',
  phases: [
    { name: 'Fase 1', weeks: '[Settimane 1–4]', text: '[Obiettivo della fase: tecnica e basi.]' },
    { name: 'Fase 2', weeks: '[Settimane 5–8]', text: '[Obiettivo della fase: carico e potenza.]' },
    { name: 'Fase 3', weeks: '[Settimane 9–12]', text: '[Obiettivo della fase: velocità e trasferimento in campo.]' }
  ],
  onetime: 'Pagamento unico, accesso subito',
  otherProgs: 'Altri programmi',
  contactTitle: 'Non hai trovato la risposta?',
  contactText: 'Scrivici e ti rispondiamo entro un giorno lavorativo.',
  contactMail: '[EMAIL]',
  homeProgTitle: 'Programmi online',
  homeProgText: 'Tre percorsi da seguire dall’app. Scegli quello giusto o confrontali tutti.',
  homeAll: 'Tutti i programmi',
  homeQuiz: 'Fai il quiz', homeQuizHref: 'programmi.html#quiz',
  homeAllEnd: 'Vedi tutti i programmi',
  billing: { label: 'Modalità di pagamento', once: 'One Time', monthly: 'Monthly', perMonth: '/mese' },
  guarantee: { title: '[Garanzia]', text: '[Testo della garanzia da definire]' },
  homeMethodLink: 'Scopri il metodo',
  homeTeamLink: 'Conosci il team',
  login: 'Area riservata',
  navCta: 'Trova il tuo programma',

  // Home hero (testi provvisori)
  method: {
    title: 'Ogni settimana sai esattamente cosa fare.',
    titleParts: ['Ogni settimana', 'sai esattamente cosa fare.'], // stesso titolo, diviso ai lati della barra
    intro: 'Non esercizi a caso: ogni programma è costruito per portarti da dove sei a dove vuoi arrivare.',
    principles: [
      { icon: 'phases', title: 'Organizzato a fasi', text: 'Ogni fase ha uno scopo e prepara la successiva.' },
      { icon: 'ball', title: 'Fatto per il basket', text: 'Salto, velocità, contatti: quello che ti serve in campo.' },
      { icon: 'calendar', title: 'Si incastra con la squadra', text: 'Palestra e lavoro atletico convivono con allenamenti e partite.' },
      { icon: 'chart', title: 'Progressi misurabili', text: 'Test periodici per vedere quanto migliori.' },
    ],
    // OPZIONALE. Dati SEGNAPOSTO: da sostituire con un programma reale. Per togliere la timeline: timeline: null
    timeline: {
      label: 'Esempio: programma pre-stagione · 8 settimane',
      steps: [
        { name: 'Base', weeks: 'Sett. 1–2', text: 'Fondamenta e prevenzione' },
        { name: 'Forza', weeks: 'Sett. 3–4', text: 'Più solido nei contatti' },
        { name: 'Esplosività', weeks: 'Sett. 5–6', text: 'Salti più in alto' },
        { name: 'Picco', weeks: 'Sett. 7–8', text: 'Pronto per la stagione' },
      ],
    },
    cta: 'Scopri i programmi', ctaHref: 'programmi.html',
  },
  // COSA RICEVI / COME FUNZIONA (home, sotto i Programmi). Testi tra parentesi quadre = da definire.
  // La lista usa "includes" (la stessa delle pagine dei programmi), così si cambia in un posto solo.
  receive: {
    title: '[Cosa ricevi]',
    listLabel: 'Cosa ricevi',
    preview: {
      tag: 'Anteprima gratuita',
      text: 'Guarda un allenamento vero',
      length: '[0:00]',
      title: '[Nome dell’allenamento]',
      close: 'Chiudi l’anteprima',
      // Video di ESEMPIO (quello della Hero): da sostituire con l’allenamento vero.
      video: 'media/hero.mp4',
      poster: 'media/hero-poster.jpg',
    },
    // Schermata d'esempio dentro il telefono
    app: {
      program: '[Nome programma]',
      day: 'Settimana [3] · Giorno [2]',
      today: '[Allenamento di oggi]',
      items: [
        { name: '[Esercizio 1]', sets: '[4 × 5]' },
        { name: '[Esercizio 2]', sets: '[3 × 8]' },
        { name: '[Esercizio 3]', sets: '[6 ripetute]' },
        { name: '[Esercizio 4]', sets: '[3 × 30 s]' },
      ],
      progress: 'Settimana [3] di [8]',
      progressPct: 37.5,
    },
    stepsTitle: 'Come funziona',
    steps: [
      { name: 'Scegli', text: '[Scegli il programma adatto a te, o fai il quiz per capirlo.]' },
      { name: 'Ricevi', text: '[Subito dopo il pagamento ricevi l’accesso all’app e all’area riservata.]' },
      { name: 'Inizi', text: '[Apri l’app e segui il primo allenamento, con il video di ogni esercizio.]' },
    ],
    cta: 'Scegli il tuo programma',
    ctaHref: 'programmi.html',
  },
  // PROOF (home, dopo Cosa ricevi). Testi tra parentesi quadre = da definire con i dati veri.
  // Ogni card: type 'video' | 'chat' | 'foto'. Si possono aggiungere altre card con la stessa forma.
  proof: {
    title: '[+7 cm di salto in 8 settimane]',
    source: '[Da dove viene il dato: es. media di 00 atleti che hanno finito un programma, test a inizio e fine]',
    listLabel: 'Risultati degli atleti',
    progLabel: 'Con',
    sound: 'Audio del video',
    play: 'Guarda il video',
    pause: 'Metti in pausa il video',
    chatOf: 'Messaggi di',
    dot: 'Storia',
    cards: [
      {
        type: 'video',
        // Video di ESEMPIO (quello della Hero): da sostituire con il video dell'atleta, 15–30 secondi.
        video: 'media/hero-mobile.mp4',
        poster: 'media/hero-poster-mobile.jpg',
        length: '[0:00]',
        name: '[Nome]', age: '[16] anni', team: '[Squadra, U17]',
        program: '[Programma 1]', programHref: 'programma-1.html', duration: '[8] settimane',
        metric: '[Salto verticale]', from: '[52]', to: '[60]', unit: 'cm',
        quote: '[La sua frase, con le sue parole, anche imperfette]',
      },
      {
        type: 'chat',
        // Chat ricostruita con i messaggi veri (testo nitido e leggibile). In alternativa: image: 'media/chat.jpg'
        chat: {
          title: '[Nome]',
          sub: '[Giorno del messaggio]',
          messages: [
            { from: 'atleta', text: '[Primo messaggio del ragazzo]' },
            { from: 'atleta', text: '[Messaggio con la frase chiave evidenziata]', mark: 'frase chiave evidenziata' },
            { from: 'coach', text: '[Risposta del coach]' },
          ],
        },
        name: '[Nome]', age: '[15] anni', team: '[Squadra, U16]',
        program: '[Programma 2]', programHref: 'programma-2.html', duration: '[6] settimane',
        metric: '[Sprint 20 m]', from: '[3,45]', to: '[3,21]', unit: 's',
        quote: '[La sua frase, con le sue parole, anche imperfette]',
      },
      {
        type: 'foto',
        photo: '', // es. 'media/atleta-3.jpg'
        photoAlt: '[Descrizione della foto]',
        photoLabel: '[Foto: l’atleta in campo con la sua squadra]',
        name: '[Nome]', age: '[17] anni', team: '[Squadra, U18]',
        program: '[Programma 3]', programHref: 'programma-3.html', duration: '[10] settimane',
        metric: '[Minuti giocati a partita]', from: '[8]', to: '[22]', unit: 'min',
        quote: '[La sua frase, con le sue parole, anche imperfette]',
      },
    ],
    cta: 'Scegli il tuo programma',
    ctaHref: 'programmi.html',
  },
  // CHI SIAMO (home, dopo Proof). Le credenziali sono quelle del team (team[].cred), così nomi e righe si cambiano in un posto solo.
  about: {
    // Tono: diretto, da compagno di squadra più grande, non da curriculum.
    title: '[La nostra identità in una frase]',
    // Foto di ogni persona (team[].photo), una alla volta con le frecce sotto: cambiando foto cambiano anche ruolo, nome e credenziale.
    photoLabel: '[Foto: in campo o in palestra]',
    prev: 'Persona precedente',
    next: 'Persona successiva',
    credsLabel: 'Chi ti allena',
    story: '[Perché esiste OTS, in 1–2 righe e con parole dirette: cosa mancava quando avevamo la tua età e cosa abbiamo deciso di fare.]',
    cta: 'Chi siamo',
    ctaHref: 'chi-siamo.html',
  },
  // FINALE (home, dopo le FAQ): chiusura su fondo rosso. Testi tra parentesi quadre = da definire.
  final: {
    title: '[Più esplosivo, da questa stagione]', // la promessa della Hero, con parole nuove
    proof: '[La prova più forte o la garanzia in una riga: es. +7 cm di salto in media in 8 settimane]',
    cta: 'Scegli il tuo programma',
    ctaHref: 'programmi.html',
    reassure: ['[Soddisfatto o rimborsato]', 'Inizi subito'],
    // Sfondo in movimento: lo stesso video della Hero, tinto di rosso, per chiudere il cerchio. Per toglierlo: video: ''
    video: 'media/hero.mp4',
    videoMobile: 'media/hero-mobile.mp4',
    poster: 'media/hero-poster.jpg',
    posterMobile: 'media/hero-poster-mobile.jpg',
  },
  problem: {
    title: 'Ti alleni tanto. Ma in campo non cambia niente.',
    points: ['Copi schede da TikTok senza un ordine', 'Fai sempre gli stessi esercizi', 'Non sai quando spingere e quando recuperare'],
    bridge: ['Il problema non è quanto ti alleni.', 'È come è organizzato.'],
  },
  hero: {
    // Testi da definire (tra parentesi quadre). Il bottone usa il testo già deciso.
    label: '[Basketball performance]',
    title: '[Diventa più forte ed esplosivo]',
    text: '[Programmi online di preparazione atletica per giocatori di basket]',
    cta: 'Scopri i programmi',
    ctaHref: 'programmi.html',
    cta2: 'Fai il quiz', // secondo bottone, con il bordo
    cta2Href: 'programmi.html#quiz',
    mark: 'OTS', // il nome gigante in alto, che scorrendo va al posto del logo
    // Video di sfondo: versione leggera per schermi fino a 768px, poster mostrato subito e con "riduci movimento".
    video: 'media/hero.mp4',
    videoMobile: 'media/hero-mobile.mp4',
    poster: 'media/hero-poster.jpg',
    posterMobile: 'media/hero-poster-mobile.jpg'
  },
  heroKicker: 'Preparazione atletica giovanile',
  heroSlash: '/ Allena oggi',
  heroWord: 'Atleti.',
  heroSide: 'Di domani',
  heroPhoto: '[Foto: giovane atleta in azione]',
  heroTitle: ['Allena oggi', 'l’atleta', 'di domani'],
  heroText: 'Programmi di forza, velocità e prevenzione degli infortuni pensati per chi sta ancora crescendo. Ogni settimana sai cosa fare, come farlo e perché.',
  heroCta: 'Scegli il programma',
  heroCta2: 'Fai il quiz in un minuto',

  app: {
    week: 'Settimana 3',
    day: 'Giorno 2 di 3',
    title: 'Forza e salti',
    rest: 'Recupero',
    items: [
      { name: 'Salti sul box', sets: '4 × 5' },
      { name: 'Squat con bilanciere', sets: '3 × 8' },
      { name: 'Sprint 10 m', sets: '6 ripetute' },
      { name: 'Plank laterale', sets: '3 × 30 s' }
    ],
    done: 'completata'
  },

  manifesto: 'Non alleniamo per una stagione. Costruiamo atleti più forti, più veloci e più resistenti agli infortuni, un anno dopo l’altro, con carichi adatti alla loro età.',
  photoBand: '[Foto: allenamento di gruppo]',
  marquee: ['Forza', 'Velocità', 'Prevenzione', 'Crescita', 'Metodo OTS'],

  methodTitle: 'Il metodo OTS',
  methodText: 'Quattro basi che lavorano insieme, in ogni programma e in ogni seduta dell’app.',
  methodHead: ['Dalla base', 'Al campo'],
  methodWords: ['Il', 'Metodo'],
  manifestoHot: ['forti,', 'veloci', 'infortuni,', 'età.'],
  pillars: [
    { name: 'Forza', color: 'red', text: 'Una base solida, costruita con la tecnica prima del carico. I pesi crescono solo quando il movimento è pulito.', detail: 'Squat, spinte, trazioni, salti' },
    { name: 'Velocità e agilità', color: 'blue', text: 'Scatto, frenata e cambi di direzione allenati con metodo, perché in partita la velocità serve in tutte le direzioni.', detail: 'Partenze, accelerazioni, cambi di direzione' },
    { name: 'Prevenzione', color: 'yellow', text: 'Mobilità e stabilità per ginocchia, caviglie e schiena. Meno stop durante l’anno vuol dire più allenamento che conta.', detail: 'Mobilità, equilibrio, core' },
    { name: 'Crescita nel tempo', color: 'green', text: 'Progressioni pensate per anni di sviluppo. Ogni fase prepara la successiva, senza bruciare le tappe.', detail: 'Piani per fasce d’età' }
  ],

  progTitle: 'Scegli il percorso',
  progText: 'Si acquista una volta e si segue dall’app e dall’area riservata, con il video di ogni esercizio.',
  featured: 'Il più scelto',
  buy: 'Acquista',
  progNote: 'Nomi, contenuti e prezzi sono segnaposto da sostituire con i vostri programmi.',
  programs: [
    { slug: 'programma-1', goal: 'Forza', weeks: '[X] settimane', level: '[Fascia d’età]', name: '[Programma 1]', desc: '[Per chi è e che risultato porta, in una frase.]', features: ['[X] settimane, [Y] sedute a settimana', 'Video di ogni esercizio', 'App e area riservata'], price: '[€00]', priceMonthly: '[€00]', aim: '[Obiettivo del programma]', results: ['[Risultato 1]', '[Risultato 2]', '[Risultato 3]'], featured: false },
    { slug: 'programma-2', goal: 'Velocità', weeks: '[X] settimane', level: '[Fascia d’età]', name: '[Programma 2]', desc: '[Per chi è e che risultato porta, in una frase.]', features: ['[X] settimane, [Y] sedute a settimana', 'Video di ogni esercizio', 'App e area riservata'], price: '[€00]', priceMonthly: '[€00]', aim: '[Obiettivo del programma]', results: ['[Risultato 1]', '[Risultato 2]', '[Risultato 3]'], featured: true },
    { slug: 'programma-3', goal: 'Prevenzione', weeks: '[X] settimane', level: '[Fascia d’età]', name: '[Programma 3]', desc: '[Per chi è e che risultato porta, in una frase.]', features: ['[X] settimane, [Y] sedute a settimana', 'Video di ogni esercizio', 'App e area riservata'], price: '[€00]', priceMonthly: '[€00]', aim: '[Obiettivo del programma]', results: ['[Risultato 1]', '[Risultato 2]', '[Risultato 3]'], featured: false }
  ],

  quizTitle: 'Non sai da dove partire?',
  quizText: 'Tre domande e ti indichiamo il programma più adatto.',
  quiz: [
    { q: 'Chi sta compilando?', options: ['Sono un genitore', 'Sono un atleta'] },
    { q: 'Quanti anni ha l’atleta?', options: ['Meno di 12', 'Da 12 a 15', '16 o più'] },
    { q: 'Cosa vuoi migliorare per primo?', options: ['Forza', 'Velocità e agilità', 'Prevenzione infortuni'] }
  ],
  quizStep: 'Domanda',
  quizOf: 'di',
  quizBack: 'Indietro',
  quizResult: 'Il programma per voi',
  quizPick: 'Ti consigliamo',
  quizRestart: 'Rifai il quiz',
  quizNote: 'Anteprima: le regole che abbinano risposte e programmi sono da definire insieme.',

  teamTitle: 'Chi ti allena',
  teamText: 'Preparatori che lavorano ogni giorno con atleti giovani.',
  photo: '[Foto]',
  // cred = credenziale in una riga, photo = foto della persona: tutte e due mostrate nella sezione Chi siamo della home
  team: [
    { name: '[Nome Cognome]', role: '[Ruolo e specializzazione]', cred: '[Una riga: titolo di studio, squadre seguite o anni di esperienza]', photo: '', photoAlt: '[Descrizione della foto]' },
    { name: '[Nome Cognome]', role: '[Ruolo e specializzazione]', cred: '[Una riga: titolo di studio, squadre seguite o anni di esperienza]', photo: '', photoAlt: '[Descrizione della foto]' },
    { name: '[Nome Cognome]', role: '[Ruolo e specializzazione]', cred: '[Una riga: titolo di studio, squadre seguite o anni di esperienza]', photo: '', photoAlt: '[Descrizione della foto]' }
  ],

  quotesTitle: 'Cosa dicono atleti e genitori',
  quotes: [
    { text: '[Testimonianza di un genitore, con un risultato concreto.]', who: '[Nome, genitore di un atleta U00]' },
    { text: '[Testimonianza di un atleta, con un risultato concreto.]', who: '[Nome, sport, età]' },
    { text: '[Testimonianza di un allenatore o di una società.]', who: '[Nome, società]' }
  ],

  proTag: 'In arrivo',
  proTitle: 'Tecnica e professionisti',
  proText: 'Stiamo preparando percorsi per la parte tecnica e per gli atleti professionisti. Lascia la tua email e ti avvisiamo appena aprono.',
  proLabel: 'La tua email',
  proBtn: 'Avvisami',
  proSent: 'Iscritto',
  proError: 'Inserisci un indirizzo email valido, per esempio nome@email.it.',
  proDone: 'Anteprima: il modulo verrà collegato al servizio email quando il sito sarà online.',

  faqTitle: 'Domande frequenti',
  // Domande che possono fermare l'acquisto: tutte nella home (fisarmonica) e nella pagina Domande; la pagina Programmi mostra le prime 3.
  // Risposte brevi, 1–3 righe. Tra parentesi quadre = da definire. link (opzionale) = collegamento in fondo alla risposta.
  faq: [
    { q: 'Funziona anche se mi alleno già con la squadra?', a: 'Sì: palestra e lavoro atletico convivono con allenamenti e partite. [Come si organizza la settimana quando giochi]' },
    { q: 'Quanto tempo mi prende a settimana?', a: '[Quante sedute a settimana e quanto dura ciascuna]' },
    { q: 'Serve la palestra o dell’attrezzatura?', a: '[Da definire per ogni programma: attrezzatura necessaria.]' },
    { q: 'È adatto alla mia età? Rischio di farmi male?', a: '[Per che età sono i programmi.] I carichi crescono solo quando il movimento è pulito, con una progressione pensata per l’età.' },
    { q: 'Non so quale programma fa per me. Come scelgo?', a: 'Fai il quiz: tre domande e ti indichiamo il programma più adatto.', link: { label: 'Fai il quiz', href: 'programmi.html#quiz' } },
    { q: 'Come ricevo il programma dopo l’acquisto?', a: 'Subito dopo il pagamento ricevi l’accesso all’area riservata e all’app, dove trovi schede e video.' },
    { q: 'Posso pagare un mese alla volta?', a: 'Sì, puoi scegliere tra pagamento unico e mensile. [Come si disdice il mensile]' },
    { q: 'E se non funziona per me? Posso avere un rimborso?', a: '[Garanzia e politica di rimborso, in 1–3 righe]' }
  ],
  homeFaqCta: 'Scegli il tuo programma',
  homeFaqHref: 'programmi.html',


  ctaTitle: 'Il prossimo passo lo fai oggi',
  ctaBtn: 'Scegli il programma',
  rights: 'Tutti i diritti riservati.'
};
