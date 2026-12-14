export const profile = {
  handle: 'dcxml67',
  github: 'https://github.com/dcxml67',
  linkedin: '',
  email: '',
  cv: ''
};
export const projects = [
  { id: 'pointedge', name: 'PointEdge', kind: 'Web application', stack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'PostgreSQL', 'Stripe'], source: '', demo: '#demo', study: '#pointedge' },
  { id: 'scraper', name: 'PointEdge data pipeline', kind: 'Data tooling', stack: ['TypeScript', 'Playwright', 'Cheerio', 'Vitest'], source: '', demo: '#pipeline', study: '#scraper' }
];
export const copy = {
  en: {
    nav: ['Home','About','Projects','Technologies','Contact'], eyebrow: 'WEB APPLICATIONS / DATA SYSTEMS',
    hero: 'Building interfaces for complex information.',
    intro: 'I develop web applications and data workflows. This portfolio explores the interface, architecture and processing pipeline behind PointEdge, a previous tennis analysis project.',
    explore: 'Explore projects', github: 'GitHub profile', scroll: 'Scroll to explore',
    aboutTitle: 'A practical interest in systems and interfaces.',
    about: 'I build and develop technology projects with a focus on usable interfaces, clear data flows and maintainable implementation. PointEdge brings together a web application and a separate data processing toolkit. The code was developed with AI assistance; this case study presents the actual system and its design decisions without claiming individual authorship of every line.',
    projects: 'Selected work', featured: '01 / FEATURED PROJECT', pointTitle: 'Tennis analysis, made navigable.',
    pointDesc: 'PointEdge combined match analysis, a public record of settled recommendations, subscription access and an editorial workflow. The service is closed. The presentation below is a local reconstruction based on its source code.',
    reconstruction: 'INTERFACE RECONSTRUCTION · DEMO DATA', viewDemo: 'View demo', viewCase: 'View case study', source: 'Source code', unavailable: 'Repository pending publication',
    screens: ['Overview','Statistics','Matches'], interactive: 'INTERACTIVE DEMO · SYNTHETIC DATA',
    demoLead: 'Explore the data model through a small, local interface.', all: 'All', won: 'Won', lost: 'Lost', refunded: 'Refunded', search: 'Search matches',
    architecture: 'Application architecture', architectureText: 'Next.js App Router connects server-rendered pages and API routes to domain modules. Prisma persists matches, recommendations, subscriptions and supporting records in PostgreSQL. External services are isolated in integration modules.',
    features: ['Match analyses and listings','Public settlement history','Subscription access','Admin publishing workflow'],
    scraperLabel: '02 / DATA TOOLING', scraperTitle: 'From source pages to structured records.',
    scraperDesc: 'A separate TypeScript toolkit collects and parses tennis pages, validates match records, prepares a dataset and exports SQL. The simulation below runs entirely in this browser with invented data.',
    run: 'Run simulation', reset: 'Reset', pipeline: 'PIPELINE SIMULATION · SYNTHETIC DATA',
    stages: ['Collect','Parse','Validate','Prepare','Export'],
    stageDetails: ['Playwright browser collection and local checkpoints. The simulation uses a fabricated page.', 'Cheerio and dedicated parsers extract match details and odds.', 'Records are checked, normalized and deduplicated by external match ID.', 'Prepared rows contain a selected side, status and price.', 'The toolkit can generate SQL for PostgreSQL or send a validated live snapshot to PointEdge.'],
    ecosystem: 'Two repositories. One data flow.', ecosystemText: 'The scraper and application were separate projects. A protected ingestion route accepted validated daily snapshots into the application database.',
    tech: 'Technologies in the codebase', contact: 'Let’s connect.', contactText: 'The projects and their implementation are available for discussion. Contact details can be added here when provided.',
    footer: 'Portfolio of dcxml67 · Static demonstration', code: 'Selected implementation detail',
    previous: 'Previous', next: 'Next', close: 'Close preview', synthetic: 'All matches and metrics shown here are synthetic.'
  },
  pl: {
    nav: ['Start','O mnie','Projekty','Technologie','Kontakt'], eyebrow: 'APLIKACJE WEBOWE / SYSTEMY DANYCH',
    hero: 'Tworzę interfejsy dla złożonych informacji.',
    intro: 'Rozwijam aplikacje webowe i procesy przetwarzania danych. To portfolio pokazuje interfejs, architekturę i przepływ danych projektu PointEdge, wcześniejszej aplikacji do analiz tenisa.',
    explore: 'Zobacz projekty', github: 'Profil GitHub', scroll: 'Przewiń niżej',
    aboutTitle: 'Praktyczne podejście do systemów i interfejsów.',
    about: 'Rozwijam projekty technologiczne, dbając o użyteczne interfejsy, czytelny przepływ danych i utrzymywalny kod. PointEdge łączył aplikację webową z osobnym narzędziem do przetwarzania danych. Kod powstawał przy wsparciu AI; studium opisuje rzeczywisty system i decyzje projektowe bez przypisywania mi samodzielnego autorstwa każdej linijki.',
    projects: 'Wybrane projekty', featured: '01 / GŁÓWNY PROJEKT', pointTitle: 'Analiza tenisa w czytelnej formie.',
    pointDesc: 'PointEdge łączył analizy meczów, publiczną historię rozliczonych rekomendacji, dostęp subskrypcyjny i proces publikacji. Serwis jest zamknięty. Poniżej znajduje się lokalna rekonstrukcja na podstawie kodu źródłowego.',
    reconstruction: 'REKONSTRUKCJA INTERFEJSU · DANE DEMONSTRACYJNE', viewDemo: 'Zobacz demo', viewCase: 'Zobacz studium', source: 'Kod źródłowy', unavailable: 'Repozytorium przed publikacją',
    screens: ['Przegląd','Statystyki','Mecze'], interactive: 'DEMO INTERAKTYWNE · DANE SYNTETYCZNE',
    demoLead: 'Poznaj model danych w niewielkim lokalnym interfejsie.', all: 'Wszystkie', won: 'Wygrane', lost: 'Przegrane', refunded: 'Zwroty', search: 'Szukaj meczów',
    architecture: 'Architektura aplikacji', architectureText: 'Next.js App Router łączy strony renderowane na serwerze i trasy API z modułami domenowymi. Prisma zapisuje mecze, rekomendacje, subskrypcje i dane pomocnicze w PostgreSQL. Integracje z usługami zewnętrznymi mają osobne moduły.',
    features: ['Analizy i lista meczów','Publiczna historia rozliczeń','Dostęp subskrypcyjny','Panel publikacji dla administratora'],
    scraperLabel: '02 / NARZĘDZIA DANYCH', scraperTitle: 'Od stron źródłowych do uporządkowanych rekordów.',
    scraperDesc: 'Osobny zestaw narzędzi TypeScript zbiera i parsuje strony tenisowe, sprawdza rekordy, przygotowuje zbiór i eksportuje SQL. Poniższa symulacja działa wyłącznie w przeglądarce na wymyślonych danych.',
    run: 'Uruchom symulację', reset: 'Resetuj', pipeline: 'SYMULACJA PROCESU · DANE SYNTETYCZNE',
    stages: ['Pobierz','Parsuj','Sprawdź','Przygotuj','Eksportuj'],
    stageDetails: ['Playwright zbiera strony i zapisuje lokalne punkty kontrolne. Symulacja używa fikcyjnej strony.', 'Cheerio i dedykowane parsery odczytują szczegóły meczu i kursy.', 'Rekordy są sprawdzane, normalizowane i deduplikowane według identyfikatora meczu.', 'Przygotowane wiersze zawierają wybraną stronę, wynik i kurs.', 'Narzędzie może wygenerować SQL dla PostgreSQL lub przesłać zweryfikowany snapshot do PointEdge.'],
    ecosystem: 'Dwa repozytoria. Jeden przepływ danych.', ecosystemText: 'Scraper i aplikacja były osobnymi projektami. Chroniona trasa API przyjmowała zweryfikowane snapshoty dzienne do bazy aplikacji.',
    tech: 'Technologie w kodzie', contact: 'Porozmawiajmy.', contactText: 'Chętnie omówię projekty i ich implementację. Dane kontaktowe można dodać po ich przekazaniu.',
    footer: 'Portfolio dcxml67 · Statyczna demonstracja', code: 'Wybrany szczegół implementacji',
    previous: 'Poprzedni', next: 'Następny', close: 'Zamknij podgląd', synthetic: 'Wszystkie mecze i metryki pokazane tutaj są syntetyczne.'
  }
};
export const matches = [
  { tour: 'ATP', event: 'Example Open', a: 'Alex Rowan', b: 'Milo Chen', surface: 'Hard', odds: '1.84', status: 'won', date: '12 Jun' },
  { tour: 'WTA', event: 'Sample Classic', a: 'Nora Vale', b: 'Elena Park', surface: 'Clay', odds: '2.10', status: 'lost', date: '10 Jun' },
  { tour: 'ATP', event: 'Demo Masters', a: 'Luca Marin', b: 'Noah Reed', surface: 'Grass', odds: '1.72', status: 'refunded', date: '08 Jun' },
  { tour: 'WTA', event: 'Example Open', a: 'Iris Novak', b: 'Maya Solis', surface: 'Hard', odds: '1.96', status: 'won', date: '06 Jun' }
];
