// Translations. Polish is the default and is also written into the HTML, so the page
// reads correctly before any script runs. English uses US spelling (US flag button).
// Elements with data-i18n="key" get their innerHTML from this table.

const I18N = {
  pl: {
    'lang.name': 'Polski',
    'title.home': 'Sawrem — Rewitalizacja zabytkowych budynków, Wrocław',
    'hero.scroll': 'Przewiń',
    'title.company': 'Firma — Sawrem', 'title.projects': 'Realizacje — Sawrem',
    'title.references': 'Referencje — Sawrem',
    'title.contact': 'Kontakt — Sawrem',
    'nav.projects': 'Realizacje', 'nav.company': 'Firma', 'nav.references': 'Referencje', 'nav.contact': 'Kontakt',
    'logo.label': 'Sawrem — strona główna',
    'menu.label': 'Menu',
    'addr': 'ul. Grota Roweckiego 115 B<br>52-232 Wrocław',
    'taxid': 'NIP',

    'home.eyebrow': 'Przedsiębiorstwo budowlane · od 1996',
    'home.h1': 'Przywracamy<br>kamienicom<br>dawny blask',
    'home.lead': 'Kompleksowe remonty zabytkowych budynków mieszkalnych i obiektów użyteczności publicznej — od dachu i elewacji po izolacje fundamentów. Wrocław, Dolny Śląsk i cała Polska.',
    'stat.years': 'lat na rynku', 'stat.projects': 'realizacje', 'stat.refs': 'referencji',
    'filter.all': 'Wszystkie', 'filter.other': 'Inne', 'filter.label': 'Filtruj realizacje',
    'cta.eyebrow': 'Masz zabytkowy budynek do remontu?',
    'cta.h2': 'Porozmawiajmy<br>o Twoim projekcie',
    'cta.btn': 'Kontakt →',
    'band.label': 'Z naszych realizacji',
    'cta.refEyebrow': '50 listów referencyjnych',
    'cta.refH2': 'Zobacz, co mówią<br>o nas klienci',
    'cta.refBtn': 'Referencje →',

    'p.location': 'Lokalizacja', 'p.type': 'Typ', 'p.scope': 'Zakres', 'p.photos': 'Zdjęcia',
    'p.typeVal': 'Budynek zabytkowy', 'p.scopeVal': 'Remont kompleksowy',
    'p.typeValModern': 'Budynek współczesny',
    'kind.pick': 'Wybierz rodzaj realizacji', 'kind.label': 'Rodzaj realizacji', 'kind.see': 'Zobacz →',
    'kind.heritage': 'Zabytkowe', 'kind.modern': 'Współczesne',
    'kind.heritageSub': 'Kamienice, gmachy publiczne i obiekty pod opieką konserwatora zabytków',
    'kind.modernSub': 'Remonty, przebudowy i termomodernizacje budynków współczesnych',
    'p.about': 'O realizacji',
    'p.lead': '{name}, {city} — kompleksowy remont zabytkowego budynku.',
    'p.placeholder': '[Opis do uzupełnienia — rok realizacji, inwestor, zakres prac: dach, elewacja, stolarka, izolacje, prace sztukatorskie.]',
    'p.prev': '← Poprzednia', 'p.next': 'Następna →', 'p.photo': 'Zdjęcie',

    'co.eyebrow': 'Firma', 'co.h1': 'Od 1996<br>na rynku budowlanym',
    'co.about': 'O nas',
    'co.lead': 'Specjalizujemy się w kompleksowych remontach zabytkowych budynków mieszkalnych i obiektów użyteczności publicznej oraz w budowie domów mieszkalnych.',
    'co.p1': 'Za nasze realizacje otrzymaliśmy wiele pozytywnych opinii potwierdzonych referencjami. Posiadamy niezbędne doświadczenie, umiejętności organizacyjne oraz zaplecze sprzętowe. W szeregach firmy znajdują się wyspecjalizowani pracownicy budowlani, którzy z zaangażowaniem podejmują stawiane przed nimi zadania.',
    'co.p2': 'Znajomość rynku producentów materiałów i technologii budowlanych pozwala nam świadczyć usługi najwyższej jakości. Współpracujemy tylko z wiarygodnymi i sprawdzonymi dostawcami.',
    'co.scope': 'Zakres działalności', 'co.scopeLead': 'Kompleksowe remonty obiektów zabytkowych.',
    'co.tech': 'Technologie i produkty, których używamy', 'co.techLead': 'Pracujemy na sprawdzonych systemach renowacyjnych.',
    'co.build': 'Budownictwo', 'co.buildLead': 'Budowa domów mieszkalnych wraz z infrastrukturą towarzyszącą.',
    'co.cta': 'Zobacz nasze<br>realizacje', 'co.ctaBtn': 'Realizacje →',
    scope: [
      ['Remonty dachów', 'ceramicznych oraz krytych papą termozgrzewalną'],
      ['Remonty zabytkowych elewacji', 'Keim, Caparol, Baumit'],
      ['Renowacja kamienia i cegły', 'Keim, Remmers'],
      ['Prace sztukatorskie', 'na obiektach zabytkowych'],
      ['Tynki renowacyjne', 'Keim, Remmers'],
      ['Termomodernizacja budynków', 'system Caparol'],
      ['Wymiana stropów', ''],
      ['Wymiana stolarki okiennej i drzwiowej', ''],
      ['Przebudowa i remont pomieszczeń', ''],
      ['Izolacje poziome', 'żele iniekcyjne Webac'],
      ['Izolacje pionowe bez odkopywania', 'strukturalne i kurtynowe — żele iniekcyjne Webac'],
      ['Izolacje pionowe powierzchniowe', 'produkty Remmers'],
      ['Prace brukarskie', ''],
      ['Instalacje', 'niskoprądowe, elektryczne, c.o., gazowe i sanitarne'],
    ],

    'ref.eyebrow': 'Referencje', 'ref.h1': '50 listów<br>referencyjnych',
    'ref.lead': 'Opinie zarządców nieruchomości, instytucji publicznych i firm, dla których pracowaliśmy — od 1999 roku. <span class="hint">Kliknij, aby powiększyć.</span>',
    'ref.item': 'Referencja',
    'tb.button': 'Sortuj i filtruj', 'tb.sort': 'Sortuj według', 'tb.search': 'Szukaj', 'tb.clear': 'Wyczyść filtry',
    'tb.city': 'Miasto', 'tb.period': 'Okres', 'tb.any': 'Wszystkie',
    'tb.showing': 'Pokazano {n} z {total}', 'tb.none': 'Nic nie pasuje do wybranych filtrów.',
    'tb.phProjects': 'Ulica, miasto…', 'tb.phRefs': 'Wystawca, adres, zakres prac…',
    'tb.s.default': 'Domyślnie', 'tb.s.newest': 'Najnowsze', 'tb.s.oldest': 'Najstarsze', 'tb.s.az': 'Nazwa A–Z',
    'tb.s.city': 'Miasto A–Z', 'tb.s.photos': 'Najwięcej zdjęć', 'tb.s.issuer': 'Wystawca A–Z',
    'tb.s.costHigh': 'Wartość: od najwyższej', 'tb.s.costLow': 'Wartość: od najniższej',
    'tb.t.hasRef': 'Tylko z listem referencyjnym', 'tb.t.hasProject': 'Tylko z realizacją na stronie',
    'ref.all': 'Wszystkie', 'ref.filterLabel': 'Filtruj referencje',
    'ref.type.wspolnota': 'Wspólnoty mieszkaniowe', 'ref.type.zarzadca': 'Zarządcy nieruchomości',
    'ref.type.instytucja': 'Instytucje', 'ref.type.firma': 'Firmy', 'ref.type.inna': 'Inne',
    'ref.letter': 'List referencyjny', 'ref.issuer': 'Wystawca', 'ref.building': 'Obiekt',
    'ref.work': 'Zakres prac', 'ref.year': 'Rok', 'ref.project': 'Zobacz realizację →',
    'p.refs': 'Referencje', 'p.refsLead': 'Co o tej realizacji napisał inwestor.',

    'ct.eyebrow': 'Kontakt', 'ct.h1': 'Porozmawiajmy',
    'ct.company': 'Firma', 'ct.address': 'Adres', 'ct.phone': 'Telefon', 'ct.email': 'E-mail',

    'lb.close': 'Zamknij ✕', 'lb.prev': '← Poprz.', 'lb.next': 'Nast. →', 'lb.label': 'Galeria',
  },

  en: {
    'lang.name': 'English',
    'title.home': 'Sawrem — Historic Building Restoration, Wrocław',
    'hero.scroll': 'Scroll',
    'title.company': 'Company — Sawrem', 'title.projects': 'Projects — Sawrem',
    'title.references': 'References — Sawrem',
    'title.contact': 'Contact — Sawrem',
    'nav.projects': 'Projects', 'nav.company': 'Company', 'nav.references': 'References', 'nav.contact': 'Contact',
    'logo.label': 'Sawrem — home',
    'menu.label': 'Menu',
    'addr': 'ul. Grota Roweckiego 115 B<br>52-232 Wrocław, Poland',
    'taxid': 'Tax ID (NIP)',

    'home.eyebrow': 'Construction company · since 1996',
    'home.h1': 'Bringing<br>historic buildings<br>back to life',
    'home.lead': 'Complete renovation of historic residential and public buildings — from roofs and façades to foundation waterproofing. Wrocław, Lower Silesia and all across Poland.',
    'stat.years': 'years in business', 'stat.projects': 'projects', 'stat.refs': 'references',
    'filter.all': 'All', 'filter.other': 'Other', 'filter.label': 'Filter projects',
    'cta.eyebrow': 'Have a historic building that needs work?',
    'cta.h2': 'Let’s talk<br>about your project',
    'cta.btn': 'Contact →',
    'band.label': 'From our projects',
    'cta.refEyebrow': '50 letters of reference',
    'cta.refH2': 'See what our<br>clients think of us',
    'cta.refBtn': 'References →',

    'p.location': 'Location', 'p.type': 'Type', 'p.scope': 'Scope', 'p.photos': 'Photos',
    'p.typeVal': 'Historic building', 'p.scopeVal': 'Complete renovation',
    'p.typeValModern': 'Contemporary building',
    'kind.pick': 'Choose a type of project', 'kind.label': 'Type of project', 'kind.see': 'View →',
    'kind.heritage': 'Heritage', 'kind.modern': 'Contemporary',
    'kind.heritageSub': 'Tenement houses, public buildings and listed landmarks',
    'kind.modernSub': 'Renovation, conversion and energy upgrades of modern buildings',
    'p.about': 'About the project',
    'p.lead': '{name}, {city} — complete renovation of a historic building.',
    'p.placeholder': '[Description to come — year, client, scope of work: roof, façade, windows and doors, damp-proofing, decorative plasterwork.]',
    'p.prev': '← Previous', 'p.next': 'Next →', 'p.photo': 'Photo',

    'co.eyebrow': 'Company', 'co.h1': 'Building<br>since 1996',
    'co.about': 'About us',
    'co.lead': 'We specialize in the complete renovation of historic residential and public buildings, and in building new homes.',
    'co.p1': 'Our work has earned many positive reviews, backed by letters of reference. We have the experience, organizational skills and equipment every project needs. Our team includes specialized construction workers who take on every task with real commitment.',
    'co.p2': 'Our knowledge of building materials and construction technologies lets us deliver work of the highest quality. We only work with reliable, proven suppliers.',
    'co.scope': 'What we do', 'co.scopeLead': 'Complete renovation of historic buildings.',
    'co.tech': 'Technologies and products we use', 'co.techLead': 'We work with proven restoration systems.',
    'co.build': 'New construction', 'co.buildLead': 'Building homes, together with the infrastructure around them.',
    'co.cta': 'See our<br>projects', 'co.ctaBtn': 'Projects →',
    scope: [
      ['Roof renovation', 'ceramic tile and torch-on membrane roofs'],
      ['Historic façade restoration', 'Keim, Caparol, Baumit'],
      ['Stone and brick restoration', 'Keim, Remmers'],
      ['Decorative plasterwork', 'on historic buildings'],
      ['Restoration plasters', 'Keim, Remmers'],
      ['Energy-efficiency upgrades', 'Caparol system'],
      ['Floor structure replacement', ''],
      ['Window and door replacement', ''],
      ['Interior remodeling and renovation', ''],
      ['Horizontal damp-proofing', 'Webac injection gels'],
      ['Vertical damp-proofing without excavation', 'structural and curtain injection — Webac gels'],
      ['Surface waterproofing of walls', 'Remmers products'],
      ['Paving', ''],
      ['Building services', 'low-voltage, electrical, heating, gas and plumbing'],
    ],

    'ref.eyebrow': 'References', 'ref.h1': '50 letters<br>of reference',
    'ref.lead': 'Feedback from the property managers, public institutions and companies we have worked for since 1999. <span class="hint">Click a letter to enlarge it</span> — the letters themselves are in Polish.',
    'ref.item': 'Reference',
    'tb.button': 'Sort & filter', 'tb.sort': 'Sort by', 'tb.search': 'Search', 'tb.clear': 'Clear filters',
    'tb.city': 'City', 'tb.period': 'Period', 'tb.any': 'All',
    'tb.showing': 'Showing {n} of {total}', 'tb.none': 'Nothing matches these filters.',
    'tb.phProjects': 'Street, city…', 'tb.phRefs': 'Issuer, address, work…',
    'tb.s.default': 'Default', 'tb.s.newest': 'Newest first', 'tb.s.oldest': 'Oldest first', 'tb.s.az': 'Name A–Z',
    'tb.s.city': 'City A–Z', 'tb.s.photos': 'Most photos', 'tb.s.issuer': 'Issuer A–Z',
    'tb.s.costHigh': 'Value: highest first', 'tb.s.costLow': 'Value: lowest first',
    'tb.t.hasRef': 'Only with a reference letter', 'tb.t.hasProject': 'Only with a project on this site',
    'ref.all': 'All', 'ref.filterLabel': 'Filter references',
    'ref.type.wspolnota': 'Housing communities', 'ref.type.zarzadca': 'Property managers',
    'ref.type.instytucja': 'Institutions', 'ref.type.firma': 'Companies', 'ref.type.inna': 'Other',
    'ref.letter': 'Letter of reference', 'ref.issuer': 'From', 'ref.building': 'Building',
    'ref.work': 'Work carried out', 'ref.year': 'Year', 'ref.project': 'See the project →',
    'p.refs': 'References', 'p.refsLead': 'What the client wrote about this project.',

    'ct.eyebrow': 'Contact', 'ct.h1': 'Let’s talk',
    'ct.company': 'Company', 'ct.address': 'Address', 'ct.phone': 'Phone', 'ct.email': 'Email',

    'lb.close': 'Close ✕', 'lb.prev': '← Prev', 'lb.next': 'Next →', 'lb.label': 'Gallery',
  },

  de: {
    'lang.name': 'Deutsch',
    'title.home': 'Sawrem — Sanierung historischer Gebäude, Wrocław',
    'hero.scroll': 'Scrollen',
    'title.company': 'Unternehmen — Sawrem', 'title.projects': 'Projekte — Sawrem',
    'title.references': 'Referenzen — Sawrem',
    'title.contact': 'Kontakt — Sawrem',
    'nav.projects': 'Projekte', 'nav.company': 'Unternehmen', 'nav.references': 'Referenzen', 'nav.contact': 'Kontakt',
    'logo.label': 'Sawrem — Startseite',
    'menu.label': 'Menü',
    'addr': 'ul. Grota Roweckiego 115 B<br>52-232 Wrocław, Polen',
    'taxid': 'Steuer-Nr. (NIP)',

    'home.eyebrow': 'Bauunternehmen · seit 1996',
    'home.h1': 'Altbauten<br>in neuem<br>Glanz',
    'home.lead': 'Umfassende Sanierung historischer Wohn- und öffentlicher Gebäude — vom Dach über die Fassade bis zur Abdichtung der Fundamente. Wrocław, Niederschlesien und ganz Polen.',
    'stat.years': 'Jahre am Markt', 'stat.projects': 'Projekte', 'stat.refs': 'Referenzen',
    'filter.all': 'Alle', 'filter.other': 'Andere', 'filter.label': 'Projekte filtern',
    'cta.eyebrow': 'Sie möchten ein historisches Gebäude sanieren?',
    'cta.h2': 'Sprechen wir<br>über Ihr Projekt',
    'cta.btn': 'Kontakt →',
    'band.label': 'Aus unseren Projekten',
    'cta.refEyebrow': '50 Referenzschreiben',
    'cta.refH2': 'Was unsere<br>Kunden sagen',
    'cta.refBtn': 'Referenzen →',

    'p.location': 'Standort', 'p.type': 'Typ', 'p.scope': 'Umfang', 'p.photos': 'Fotos',
    'p.typeVal': 'Historisches Gebäude', 'p.scopeVal': 'Komplettsanierung',
    'p.typeValModern': 'Modernes Gebäude',
    'kind.pick': 'Projektart wählen', 'kind.label': 'Projektart', 'kind.see': 'Ansehen →',
    'kind.heritage': 'Denkmalgeschützt', 'kind.modern': 'Zeitgenössisch',
    'kind.heritageSub': 'Mietshäuser, öffentliche Gebäude und Baudenkmäler',
    'kind.modernSub': 'Sanierung, Umbau und energetische Modernisierung moderner Gebäude',
    'p.about': 'Über das Projekt',
    'p.lead': '{name}, {city} — Komplettsanierung eines historischen Gebäudes.',
    'p.placeholder': '[Beschreibung folgt — Jahr, Bauherr, Leistungsumfang: Dach, Fassade, Fenster und Türen, Abdichtung, Stuckarbeiten.]',
    'p.prev': '← Vorheriges', 'p.next': 'Nächstes →', 'p.photo': 'Foto',

    'co.eyebrow': 'Unternehmen', 'co.h1': 'Seit 1996<br>am Bau',
    'co.about': 'Über uns',
    'co.lead': 'Wir sind auf die umfassende Sanierung denkmalgeschützter Wohngebäude und öffentlicher Bauten sowie auf den Bau von Wohnhäusern spezialisiert.',
    'co.p1': 'Für unsere Projekte haben wir zahlreiche positive Rückmeldungen erhalten, die durch Referenzschreiben belegt sind. Wir verfügen über die nötige Erfahrung, organisatorische Kompetenz und technische Ausstattung. Zu unserem Team gehören spezialisierte Fachkräfte, die jede Aufgabe mit großem Engagement angehen.',
    'co.p2': 'Dank unserer Marktkenntnis bei Baustoffherstellern und Bautechnologien bieten wir Leistungen höchster Qualität. Wir arbeiten ausschließlich mit zuverlässigen und bewährten Lieferanten zusammen.',
    'co.scope': 'Leistungen', 'co.scopeLead': 'Umfassende Sanierung denkmalgeschützter Gebäude.',
    'co.tech': 'Technologien und Produkte, die wir verwenden', 'co.techLead': 'Wir arbeiten mit bewährten Sanierungssystemen.',
    'co.build': 'Neubau', 'co.buildLead': 'Bau von Wohnhäusern samt zugehöriger Infrastruktur.',
    'co.cta': 'Unsere<br>Projekte ansehen', 'co.ctaBtn': 'Projekte →',
    scope: [
      ['Dachsanierung', 'Keramikdächer und Dächer mit Schweißbahnen'],
      ['Sanierung historischer Fassaden', 'Keim, Caparol, Baumit'],
      ['Stein- und Ziegelsanierung', 'Keim, Remmers'],
      ['Stuckarbeiten', 'an denkmalgeschützten Gebäuden'],
      ['Sanierputze', 'Keim, Remmers'],
      ['Energetische Sanierung', 'Caparol-System'],
      ['Austausch von Geschossdecken', ''],
      ['Austausch von Fenstern und Türen', ''],
      ['Umbau und Renovierung von Innenräumen', ''],
      ['Horizontalabdichtung', 'Webac-Injektionsgele'],
      ['Vertikalabdichtung ohne Freilegung', 'Struktur- und Schleierinjektion mit Webac-Gelen'],
      ['Flächige Vertikalabdichtung', 'Remmers-Produkte'],
      ['Pflasterarbeiten', ''],
      ['Haustechnik', 'Schwachstrom, Elektro, Heizung, Gas und Sanitär'],
    ],

    'ref.eyebrow': 'Referenzen', 'ref.h1': '50<br>Referenz&shy;schreiben',
    'ref.lead': 'Stimmen von Hausverwaltungen, öffentlichen Einrichtungen und Unternehmen, für die wir seit 1999 gearbeitet haben. <span class="hint">Zum Vergrößern anklicken</span> — die Schreiben selbst sind auf Polnisch.',
    'ref.item': 'Referenz',
    'tb.button': 'Sortieren & filtern', 'tb.sort': 'Sortieren nach', 'tb.search': 'Suchen', 'tb.clear': 'Filter zurücksetzen',
    'tb.city': 'Stadt', 'tb.period': 'Zeitraum', 'tb.any': 'Alle',
    'tb.showing': '{n} von {total} angezeigt', 'tb.none': 'Keine Treffer für diese Filter.',
    'tb.phProjects': 'Straße, Stadt…', 'tb.phRefs': 'Aussteller, Adresse, Arbeiten…',
    'tb.s.default': 'Standard', 'tb.s.newest': 'Neueste zuerst', 'tb.s.oldest': 'Älteste zuerst', 'tb.s.az': 'Name A–Z',
    'tb.s.city': 'Stadt A–Z', 'tb.s.photos': 'Meiste Fotos', 'tb.s.issuer': 'Aussteller A–Z',
    'tb.s.costHigh': 'Auftragswert: höchster zuerst', 'tb.s.costLow': 'Auftragswert: niedrigster zuerst',
    'tb.t.hasRef': 'Nur mit Referenzschreiben', 'tb.t.hasProject': 'Nur mit Projekt auf dieser Website',
    'ref.all': 'Alle', 'ref.filterLabel': 'Referenzen filtern',
    'ref.type.wspolnota': 'Eigentümergemeinschaften', 'ref.type.zarzadca': 'Hausverwaltungen',
    'ref.type.instytucja': 'Einrichtungen', 'ref.type.firma': 'Unternehmen', 'ref.type.inna': 'Andere',
    'ref.letter': 'Referenzschreiben', 'ref.issuer': 'Aussteller', 'ref.building': 'Objekt',
    'ref.work': 'Ausgeführte Arbeiten', 'ref.year': 'Jahr', 'ref.project': 'Zum Projekt →',
    'p.refs': 'Referenzen', 'p.refsLead': 'Was der Bauherr über dieses Projekt schrieb.',

    'ct.eyebrow': 'Kontakt', 'ct.h1': 'Sprechen wir',
    'ct.company': 'Firma', 'ct.address': 'Adresse', 'ct.phone': 'Telefon', 'ct.email': 'E-Mail',

    'lb.close': 'Schließen ✕', 'lb.prev': '← Zurück', 'lb.next': 'Weiter →', 'lb.label': 'Galerie',
  },
};

// Project names and cities that change between languages (street addresses stay as they are)
const NAME_I18N = {
  mirsk: { en: 'Mirsk Town Hall', de: 'Rathaus Mirsk' },
  ministerstwofinansow: { en: 'Ministry of Finance', de: 'Finanzministerium' },
  cieplicka34a: { en: 'Cieplicka 34 — building A', de: 'Cieplicka 34 — Gebäude A' },
  cieplicka34b: { en: 'Cieplicka 34 — building B', de: 'Cieplicka 34 — Gebäude B' },
  'basen-jawor': { en: '“Słowianka” indoor pool', de: 'Hallenbad „Słowianka“' },
  'zlobek-siechnice': { en: 'Municipal nursery', de: 'Städtische Kinderkrippe' },
  'basen-brzegdolny': { en: 'Aquasport swimming pool', de: 'Schwimmhalle Aquasport' },
  'policja-jeleniagora': { en: 'Police building', de: 'Polizeigebäude' },
};
const CITY_I18N = { Warszawa: { en: 'Warsaw', de: 'Warschau' } };

const LANGS = ['pl', 'en', 'de'];

let LANG = (() => {
  const q = new URLSearchParams(location.search).get('lang');
  if (LANGS.includes(q)) return q;
  try { const s = localStorage.getItem('sawrem-lang'); if (LANGS.includes(s)) return s; } catch (e) {}
  return 'pl';
})();

function t(key, vars) {
  let s = I18N[LANG][key] ?? I18N.pl[key] ?? key;
  if (vars && typeof s === 'string') s = s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
  return s;
}
const pName = (p) => (NAME_I18N[p.slug] && NAME_I18N[p.slug][LANG]) || p.name;
const pCity = (p) => (CITY_I18N[p.city] && CITY_I18N[p.city][LANG]) || p.city;

// Page scripts register render functions; they run now and again on every language change.
const langListeners = [];
// Re-rendered markup may contain new buttons, so they get their hover circles added after each run.
function onLang(fn) {
  const run = (lang) => { fn(lang); if (typeof enhanceButtons === 'function') enhanceButtons(); };
  langListeners.push(run);
  run(LANG);
}

function applyStatic() {
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  const titleKey = document.body.dataset.title;
  if (titleKey) document.title = t(titleKey);
  document.querySelectorAll('.lang-switch button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === LANG));
}

function setLang(lang) {
  if (lang === LANG || !LANGS.includes(lang)) return;
  const main = document.querySelector('main');
  main.classList.add('lang-fade');
  setTimeout(() => {
    LANG = lang;
    try { localStorage.setItem('sawrem-lang', lang); } catch (e) {}
    applyStatic();
    langListeners.forEach((fn) => fn(LANG));
    main.classList.remove('lang-fade');
  }, 180);
}
