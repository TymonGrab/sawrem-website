// Reference letters, read from the scans on the old sawrem.eu site (December 2026).
// pages: image numbers (referencje_NN.jpg). Two-page letters are one entry.
// type: instytucja | zarzadca | wspolnota | firma | inna
// project: slug from data.js when the letter is about a project shown on the site.
// Please have Sawrem double-check these before launch.

const REFERENCES = [
  [[1], 'Zarząd Zasobu Komunalnego we Wrocławiu', 'zarzadca', 'Więzienna 5', 'Wrocław', 2007,
    'Remont elewacji frontowej i tylnej oraz lokalu użytkowego', 'Front and rear façade and commercial unit renovation', 'Sanierung der Vorder- und Rückfassade sowie eines Gewerbelokals', 'wiezienna5'],
  [[2], 'Zarząd Zasobu Komunalnego we Wrocławiu', 'zarzadca', 'Sienkiewicza 38', 'Wrocław', 2006,
    'Remont kapitalny elewacji, dachu i klatki schodowej', 'Major renovation of the façade, roof and staircase', 'Grundsanierung von Fassade, Dach und Treppenhaus', 'sienkiewicza38'],
  [[3], 'Zarząd Zasobu Komunalnego we Wrocławiu', 'zarzadca', 'Grabiszyńska 89', 'Wrocław', 2008,
    'Remont zabytkowej kamienicy: elewacja, dach, poddasze', 'Historic tenement renovation: façade, roof, attic', 'Sanierung eines historischen Mietshauses: Fassade, Dach, Dachgeschoss', 'grabiszynska89'],
  [[4], 'Zarząd Zasobu Komunalnego we Wrocławiu', 'zarzadca', 'Włodkowica 11', 'Wrocław', 2008,
    'Remont kamienicy: dach, elewacja, stropy, klatka schodowa', 'Tenement renovation: roof, façade, floors, staircase', 'Sanierung eines Mietshauses: Dach, Fassade, Decken, Treppenhaus', 'wlodkowica11'],
  [[5], 'Zarząd Zasobu Komunalnego we Wrocławiu', 'zarzadca', 'Kościuszki 182', 'Wrocław', 2009,
    'Remont elewacji, dachu, stolarki i fundamentów', 'Façade, roof, windows, doors and foundation renovation', 'Sanierung von Fassade, Dach, Fenstern, Türen und Fundamenten', 'kosciuszki182'],
  [[6], 'Zarząd Zasobu Komunalnego we Wrocławiu', 'zarzadca', 'Sienkiewicza 47', 'Wrocław', 2009,
    'Remont elewacji, dachu, klatki schodowej i instalacji', 'Façade, roof, staircase and building services renovation', 'Sanierung von Fassade, Dach, Treppenhaus und Haustechnik', 'sienkiewicza47'],
  [[7], 'Zarząd Zasobu Komunalnego we Wrocławiu', 'zarzadca', 'Zyndrama z Maszkowic 18, 18a', 'Wrocław', 2009,
    'Termomodernizacja elewacji, remont dachu i fundamentów', 'Façade insulation, roof and foundation renovation', 'Wärmedämmung der Fassade, Sanierung von Dach und Fundamenten', 'zyndarma18'],
  [[8], 'Zarząd Zasobu Komunalnego we Wrocławiu', 'zarzadca', 'Kościuszki 184', 'Wrocław', 2009,
    'Remont elewacji, dachu, stolarki i fundamentów', 'Façade, roof, windows, doors and foundation renovation', 'Sanierung von Fassade, Dach, Fenstern, Türen und Fundamenten', 'kosciuszki182'],
  [[9], 'Zarząd Zasobu Komunalnego we Wrocławiu', 'zarzadca', 'Dubois 11–13 z oficyną', 'Wrocław', 2009,
    'Remont elewacji, dachu, klatki schodowej i instalacji', 'Façade, roof, staircase and building services renovation', 'Sanierung von Fassade, Dach, Treppenhaus und Haustechnik', 'dubois11'],
  [[10], 'Dun & Bradstreet Poland', 'inna', null, null, 2008,
    'Certyfikat „Przejrzysta Firma”', '“Transparent Company” certificate', 'Zertifikat „Transparentes Unternehmen“', null],
  [[11], 'PKP Cargo S.A., Zakład Przewozów Towarowych w Legnicy', 'firma', 'Kolejowa 6', 'Legnica', 2007,
    'Kapitalny remont dachu budynku administracyjnego', 'Major roof renovation of an office building', 'Grundsanierung des Dachs eines Verwaltungsgebäudes', null],
  [[12], 'Zarząd Inwestycji Miejskich we Wrocławiu', 'instytucja', 'Gołężycka 4a (Przedszkole nr 110)', 'Wrocław', 2005,
    'Remont dachu przedszkola, dachówka ceramiczna', 'Kindergarten roof renovation with ceramic tiles', 'Dachsanierung eines Kindergartens mit Tondachziegeln', null],
  [[13], 'Zarząd Inwestycji Miejskich we Wrocławiu', 'instytucja', 'Januszowicka 35/37 (Szkoła Podstawowa nr 47)', 'Wrocław', 2006,
    'Remont dachu szkoły podstawowej', 'Primary school roof renovation', 'Dachsanierung einer Grundschule', null],
  [[14], 'Urząd Gminy w Złotoryi', 'instytucja', null, 'Złotoryja', 2000,
    'Kapitalny remont i docieplenie elewacji urzędu', 'Major renovation and insulation of the town office façade', 'Grundsanierung und Wärmedämmung der Fassade des Gemeindeamts', null],
  [[15], 'Urząd Gminy w Legnickim Polu', 'instytucja', null, 'Gniewomierz', 1999,
    'Adaptacja budynku na świetlicę wiejską', 'Conversion of a building into a village hall', 'Umbau eines Gebäudes zum Dorfgemeinschaftshaus', null],
  [[16], 'Zarząd Gospodarki Mieszkaniowej w Legnicy', 'zarzadca', 'Jagiellońska 5, 6', 'Legnica', 2004,
    'Remont kapitalny dachu', 'Major roof renovation', 'Grundsanierung des Dachs', null],
  [[17], 'Zarząd Gospodarki Mieszkaniowej w Legnicy', 'zarzadca', 'Kartuska 44, 46; Piechoty 7', 'Legnica', 2001,
    'Remonty kapitalne dachów', 'Major roof renovations', 'Grundsanierung mehrerer Dächer', null],
  [[18], 'Zarząd Gospodarki Mieszkaniowej w Legnicy', 'zarzadca', 'Daszyńskiego 4, 19', 'Legnica', 2001,
    'Remonty kapitalne dachów', 'Major roof renovations', 'Grundsanierung mehrerer Dächer', null],
  [[19], 'Atena Sp. z o.o.', 'firma', 'Oleśnicka 20', 'Wrocław', 2005,
    'Remont dachu budynku mieszkalnego', 'Roof renovation of a residential building', 'Dachsanierung eines Wohngebäudes', null],
  [[20], 'KRUS, Oddział Regionalny w Legnicy', 'instytucja', 'Reymonta 4', 'Legnica', 2005,
    'Modernizacja budynku, renowacja zabytkowej elewacji i piwnic', 'Building modernization, historic façade and basement restoration', 'Modernisierung, Sanierung der historischen Fassade und Keller', null],
  [[21], 'KRUS, Oddział Regionalny w Legnicy', 'instytucja', 'Kilińskiego 1', 'Polkowice', 2005,
    'Modernizacja budynku: glazura, malowanie, tynki', 'Building modernization: tiling, painting, plastering', 'Modernisierung: Fliesen-, Maler- und Putzarbeiten', null],
  [[22], 'Poczta Polska, Centrum Infrastruktury we Wrocławiu', 'firma', 'Dworcowa 4 (Urząd Pocztowy Legnica 2)', 'Legnica', 2005,
    'Kompleksowy remont urzędu pocztowego z elewacją', 'Complete post office renovation, including the façade', 'Komplettsanierung eines Postamts inklusive Fassade', null],
  [[23], 'Zarząd Zasobu Komunalnego we Wrocławiu', 'zarzadca', 'Szewska 47/47A', 'Wrocław', 2009,
    'Remont dachu, elewacji, klatek schodowych i piwnic', 'Roof, façade, staircase and basement renovation', 'Sanierung von Dach, Fassade, Treppenhäusern und Kellern', 'szewska47'],
  [[24], 'Zarząd Zasobu Komunalnego we Wrocławiu', 'zarzadca', 'Grodzka 5, 6, 7', 'Wrocław', 2009,
    'Remont dachu, elewacji, klatek schodowych i piwnic', 'Roof, façade, staircase and basement renovation', 'Sanierung von Dach, Fassade, Treppenhäusern und Kellern', 'grodzka5'],
  [[25], 'ZGM „Centrum” Sp. z o.o.', 'zarzadca', 'Malarska 30', 'Wrocław', 2010,
    'Remont dachu oraz zabytkowej elewacji frontowej i tylnej', 'Roof and historic front and rear façade renovation', 'Sanierung des Dachs und der historischen Vorder- und Rückfassade', 'malarska30'],
  [[26], 'Zarząd Zasobu Komunalnego we Wrocławiu', 'zarzadca', 'Szewska 35', 'Wrocław', 2011,
    'Kompleksowy remont zabytkowej kamienicy, dach i elewacje', 'Complete renovation of a historic tenement, roof and façades', 'Komplettsanierung eines historischen Mietshauses, Dach und Fassaden', 'szewska35'],
  [[27], 'Zarządca Nieruchomości WAM Sp. z o.o.', 'zarzadca', 'Białoskórnicza 22/23', 'Wrocław', null,
    'Remont kamienicy: elewacje, dach, izolacje, stolarka', 'Tenement renovation: façades, roof, damp-proofing, joinery', 'Sanierung eines Mietshauses: Fassaden, Dach, Abdichtung, Fenster', 'bialoskornicza22'],
  [[28], 'ZGM „Centrum” Sp. z o.o.', 'zarzadca', 'Odrzańska 1', 'Wrocław', null,
    'Remont dachu, elewacji i stolarki', 'Roof, façade, window and door renovation', 'Sanierung von Dach, Fassade, Fenstern und Türen', 'odrzanska1'],
  [[29, 30], 'Zarząd Inwestycji Miejskich we Wrocławiu', 'instytucja', 'Grabiszyńska 184 (Centrum Historii Zajezdnia)', 'Wrocław', 2016,
    'Zaprojektowanie i budowa Centrum Historii Zajezdnia', 'Design and construction of the Zajezdnia History Centre', 'Planung und Bau des Geschichtszentrums Zajezdnia', null],
  [[31], 'KP Nieruchomości Kazimierz Piętka', 'firma', 'Wesoła 1–11', 'Wojkowice', 2016,
    'Projekt i budowa budynku wielorodzinnego', 'Design and construction of an apartment building', 'Planung und Bau eines Mehrfamilienhauses', null],
  [[32], 'Wojewódzki Sąd Administracyjny w Łodzi', 'instytucja', 'Piotrkowska 135', 'Łódź', 2016,
    'Konserwatorski remont elewacji frontowej z iluminacją', 'Conservation of the front façade, with new lighting', 'Denkmalgerechte Sanierung der Vorderfassade mit Beleuchtung', null],
  [[33, 34], 'Zarząd Inwestycji Miejskich we Wrocławiu', 'instytucja', 'Dworzec Główny PKP, I piętro', 'Wrocław', 2016,
    'Adaptacja pomieszczeń dworca na wystawy i bibliotekę', 'Station rooms converted for exhibitions and a library', 'Umbau von Bahnhofsräumen für Ausstellungen und eine Bibliothek', null],
  [[35], 'Prezydent Miasta Głogowa', 'instytucja', 'Wieża ratuszowa, Rynek 10', 'Głogów', 2016,
    'Zabezpieczenie i otynkowanie wieży ratuszowej', 'Securing and plastering the town hall tower', 'Sicherung und Verputz des Rathausturms', null],
  [[36], 'Dolnośląski Ośrodek Doradztwa Rolniczego', 'instytucja', 'Wałbrzyska 25/27', 'Świdnica', 2017,
    'Docieplenie stropodachu i elewacji, remont korytarza', 'Roof and façade insulation, corridor renovation', 'Dämmung von Flachdach und Fassade, Sanierung des Flurs', null],
  [[37], 'Mazowieckie Centrum Neuropsychiatrii Sp. z o.o.', 'firma', 'Koszykowa 79A', 'Warszawa', 2017,
    'Roboty remontowe i izolacyjne budynku', 'Renovation and damp-proofing of the building', 'Sanierungs- und Abdichtungsarbeiten am Gebäude', null],
  [[38], 'Uniwersytet Wrocławski', 'instytucja', 'Szewska 49 (Instytut Historyczny)', 'Wrocław', 2017,
    'Przebudowa i remont skrzydła Instytutu Historycznego', 'Rebuilding and renovation of the Institute of History wing', 'Umbau und Sanierung eines Flügels des Historischen Instituts', null],
  [[39], 'Uniwersytet Wrocławski', 'instytucja', 'Przybyszewskiego (skrzydła A i B)', 'Wrocław', 2019,
    'Remont dachu i elewacji, wymiana stolarki', 'Roof and façade renovation, window replacement', 'Sanierung von Dach und Fassade, Austausch der Fenster', null],
  [[40], 'Centrum Edukacji Artystycznej', 'instytucja', 'Państwowa Szkoła Muzyczna I st.', 'Dzierżoniów', 2018,
    'Termomodernizacja budynku szkoły muzycznej', 'Energy-efficiency upgrade of a music school', 'Energetische Sanierung einer Musikschule', null],
  [[41], 'Zarząd Zasobu Komunalnego we Wrocławiu', 'zarzadca', 'Poniatowskiego 14', 'Wrocław', 2019,
    'Remont i przebudowa budynku mieszkalnego', 'Renovation and rebuilding of a residential building', 'Sanierung und Umbau eines Wohngebäudes', null],
  [[42], 'Uniwersytet Medyczny we Wrocławiu', 'instytucja', 'Mikulicza-Radeckiego 9', 'Wrocław', 2018,
    'Termomodernizacja budynku dydaktycznego', 'Energy-efficiency upgrade of a teaching building', 'Energetische Sanierung eines Lehrgebäudes', null],
  [[43], 'Urząd Gminy Czernica', 'instytucja', 'Wrocławska 19 (zespół szkół)', 'Chrząstawa Wielka', 2018,
    'Termomodernizacja budynku zespołu szkół', 'Energy-efficiency upgrade of a school complex', 'Energetische Sanierung eines Schulzentrums', null],
  [[44], 'Prezydent Miasta Jeleniej Góry', 'instytucja', 'Piłsudskiego 32 (Przedszkole Miejskie nr 2)', 'Jelenia Góra', 2019,
    'Termomodernizacja Miejskiego Przedszkola nr 2', 'Energy-efficiency upgrade of Municipal Kindergarten No. 2', 'Energetische Sanierung des Städtischen Kindergartens Nr. 2', 'pilsudskiego32'],
  [[45], 'Zarząd Zasobu Komunalnego we Wrocławiu', 'zarzadca', 'Kurkowa 40–42', 'Wrocław', 2020,
    'Remont i przebudowa budynku mieszkalnego', 'Renovation and rebuilding of a residential building', 'Sanierung und Umbau eines Wohngebäudes', null],
  [[46, 47], 'Uniwersytet Medyczny we Wrocławiu', 'instytucja', 'Kochanowskiego 10, 12, 14', 'Wrocław', 2019,
    'Termomodernizacja budynków dydaktycznych uczelni', 'Energy-efficiency upgrade of university teaching buildings', 'Energetische Sanierung von Lehrgebäuden der Universität', 'kochanowskiego10'],
  [[48, 49], 'Komenda Wojewódzka Policji we Wrocławiu', 'instytucja', 'Jaworzyńska 134', 'Legnica', 2019,
    'Remont, przebudowa i termomodernizacja budynku policji', 'Renovation, rebuilding and energy upgrade of a police building', 'Sanierung, Umbau und energetische Sanierung eines Polizeigebäudes', 'jaworzynska134'],
  [[50], 'Centrum Edukacji Artystycznej', 'instytucja', 'Państwowa Szkoła Muzyczna I i II st.', 'Jelenia Góra', 2019,
    'Przebudowa i termomodernizacja szkoły muzycznej', 'Rebuilding and energy upgrade of a music school', 'Umbau und energetische Sanierung einer Musikschule', null],
  [[51], 'Urząd Miasta Jelenia Góra', 'instytucja', 'Cieplicka 34, budynek A', 'Jelenia Góra', 2019,
    'Termomodernizacja budynku A Zespołu Szkół Rzemiosł Artystycznych', 'Energy-efficiency upgrade of building A of the arts and crafts school', 'Energetische Sanierung von Gebäude A der Kunsthandwerksschule', 'cieplicka34a'],
  [[52], 'Zarząd Zasobu Komunalnego we Wrocławiu', 'zarzadca', 'Kurkowa 40–42', 'Wrocław', 2019,
    'Remont i przebudowa budynku mieszkalnego', 'Renovation and rebuilding of a residential building', 'Sanierung und Umbau eines Wohngebäudes', null],
  [[53, 54], 'Akademia Wojsk Lądowych', 'instytucja', 'Czajkowskiego 109, budynek nr 29', 'Wrocław', 2020,
    'Termomodernizacja budynku w formule „zaprojektuj i wybuduj”', 'Design-and-build energy-efficiency upgrade of a building', 'Energetische Sanierung eines Gebäudes (Planung und Ausführung)', null],
  [[55], 'Uniwersytet Medyczny we Wrocławiu', 'instytucja', 'Parkowa 34', 'Wrocław', 2020,
    'Remont elewacji, dachu i piwnic', 'Façade, roof and basement renovation', 'Sanierung von Fassade, Dach und Kellern', 'parkowa34'],
  [[56, 57], 'Komenda Wojewódzka Policji we Wrocławiu', 'instytucja', 'Hallera 3 (Komenda Powiatowa Policji)', 'Oleśnica', 2020,
    'Remont, przebudowa i termomodernizacja komendy policji', 'Renovation, rebuilding and energy upgrade of a police station', 'Sanierung, Umbau und energetische Sanierung einer Polizeiwache', 'hallera3'],
].map(([pages, issuer, type, address, city, year, pl, en, de, project]) =>
  ({ id: pages[0], pages, issuer, type, address, city, year, work: { pl, en, de }, project }));

// Shared builders (used on the References page and on project pages).
// They call t()/pName() from i18n.js, which is loaded by the time they run.
// onProjectPage: we're already on that project, so show the letter's own address, no arrow
function refCard(r, onProjectPage = false) {
  const p = !onProjectPage && r.project && PROJECTS.find((x) => x.slug === r.project);
  const place = p ? pName(p) : (r.address || r.work[LANG] || r.work.pl);
  const city = p ? pCity(p) : (r.city || '');
  return `
    <button class="ref-card" data-ref="${r.id}">
      <span class="ref-thumb"><img src="${refFull(r.pages[0])}" alt="" loading="lazy">${r.pages.length > 1 ? `<i>${r.pages.length}</i>` : ''}</span>
      <span class="ref-meta">
        <small>${[r.year, city].filter(Boolean).join(' · ')}</small>
        <strong>${r.issuer}</strong>
        <em>${place}${p ? ' <b>→</b>' : ''}</em>
      </span>
    </button>`;
}

function refPanel(r) {
  const p = r.project && PROJECTS.find((x) => x.slug === r.project);
  return () => `
    <p class="lp-eyebrow">${t('ref.letter')}</p>
    <h3>${r.issuer}</h3>
    <dl>
      ${r.address || r.city ? `<div><dt>${t('ref.building')}</dt><dd>${[r.address, r.city].filter(Boolean).join(', ')}</dd></div>` : ''}
      <div><dt>${t('ref.work')}</dt><dd>${r.work[LANG] || r.work.pl}</dd></div>
      ${r.year ? `<div><dt>${t('ref.year')}</dt><dd>${r.year}</dd></div>` : ''}
    </dl>
    ${p ? `<a class="lp-project" href="projekt.html?p=${p.slug}">
      <img src="${photoUrl(p, 0)}" alt="">
      <span><small>${t('ref.project')}</small><strong>${pName(p)}</strong></span></a>` : ''}`;
}

// Clicking any .ref-card inside `root` opens that letter with its details panel
function bindRefCards(root) {
  root.addEventListener('click', (e) => {
    const b = e.target.closest('.ref-card'); if (!b) return;
    const r = REFERENCES.find((x) => x.id === +b.dataset.ref);
    lightbox.open(r.pages.map(refFull), 0, refPanel(r));
  });
}

// Give each project the year of its reference letter (latest one if several), so the
// Projects page can sort by date. Projects without a letter have no year yet (null) and
// sort last. Replace with real completion years from Sawrem when available.
// Cost: add a `cost` number (PLN) to projects in data.js and the "Value" sort appears by itself.
PROJECTS.forEach((p) => {
  const years = REFERENCES.filter((r) => r.project === p.slug && r.year).map((r) => r.year);
  p.year = p.year ?? (years.length ? Math.max(...years) : null);
  p.refCount = REFERENCES.filter((r) => r.project === p.slug).length;
});
