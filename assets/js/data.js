// Project data taken from the old sawrem.eu "Realizacje" page.
// flags: one letter per photo — "n" means the file has a "_new" suffix on the old server,
// "l" means the photo is stored with this site (assets/img/realizacje/…) instead of on sawrem.eu.
// Images are still loaded from sawrem.eu for this draft; swap IMG_BASE once they are copied locally.

const IMG_BASE = 'https://www.sawrem.eu/images/';

const PROJECTS = [
  // Newer jobs from Sawrem's list (budowy aktualiz..xlsx, sheet "Inwestycje - inne"), photos from their archive
  ['zlobek-siechnice', 'Żłobek Samorządowy', 'Siechnice', 'lllllll', 2025],
  ['basen-jawor', 'Kryta pływalnia „Słowianka”', 'Jawor', 'llllllll', 2026],
  ['basen-brzegdolny', 'Pływalnia Aquasport', 'Brzeg Dolny', 'llllllllllll', 2024],
  ['hallera3', 'Hallera 3', 'Oleśnica', 'llllll'],
  ['jaworzynska134', 'Jaworzyńska 134', 'Legnica', 'lll'],
  ['policja-jeleniagora', 'Budynek Policji', 'Jelenia Góra', 'llll', 2022],
  // Heritage jobs from Sawrem's list with photos from their archive, in the order Sawrem asked for
  ['ratusz-jawor', 'Ratusz', 'Jawor', 'llllllllllllllll'],
  ['swidnica-teatr', 'Teatr Miejski i Ratusz', 'Świdnica', 'llllllllllllllllllllllllll'],
  ['klodzko-klasztor', 'Klasztor Franciszkanów', 'Kłodzko', 'llll'],
  ['podwale75', 'Podwale 75', 'Wrocław', 'llllllllllllllll'],
  ['muzeum-boleslawiec', 'Muzeum Ceramiki', 'Bolesławiec', 'llllllllllllll'],
  ['brama-chojnowska', 'Brama Chojnowska', 'Legnica', 'llll'],
  ['psm-podwale68', 'Szkoła Muzyczna, Podwale 68', 'Wrocław', 'llllllllllllll'],
  ['um-zgorzelec', 'Urząd Miasta', 'Zgorzelec', 'lllllllll'],
  ['szklarnie-uw', 'Szklarnie Ogrodu Botanicznego', 'Wrocław', 'lllllll'],
  ['przedszkole-strzegom', 'Przedszkole nr 3', 'Strzegom', 'llllllll'],
  ['chalubinskiego4', 'Chałubińskiego 4', 'Wrocław', 'llllllllllll'],
  ['chalubinskiego5', 'Chałubińskiego 5', 'Wrocław', 'lllll'],
  ['zajezdnia', 'Centrum Historii Zajezdnia', 'Wrocław', 'lllllllllllllll'],
  ['kollataja9', 'Kołłątaja 9/10, 11/12', 'Wrocław', 'lllllll'],
  ['kozuchowska7', 'Kożuchowska 7', 'Wrocław', 'lllllll'],
  ['mdk-jeleniagora', 'Młodzieżowy Dom Kultury', 'Jelenia Góra', 'llllllllll'],
  ['szajnochy5', 'Plac Solny 12 / Szajnochy 5', 'Wrocław', 'ssss'],
  ['staromiejska3', 'Staromiejska 3', 'Jelenia Góra', 'ssss'],
  ['pilsudskiego32', 'Piłsudskiego 32', 'Jelenia Góra', 'ss'],
  ['pilsudskiego26', 'Piłsudskiego 26', 'Jelenia Góra', 'lll'],
  ['parkowa34', 'Parkowa 34', 'Wrocław', 'sss'],
  ['kochanowskiego10', 'Kochanowskiego 10, 12, 14', 'Wrocław', 'sssssss'],
  ['karkonoska10', 'Aleja Karkonoska 10', 'Wrocław', 'llllllllll'],
  ['cieplicka34b', 'Cieplicka 34 — budynek B', 'Jelenia Góra', 'llll'],
  ['cieplicka34a', 'Cieplicka 34 — budynek A', 'Jelenia Góra', 'llllll'],
  ['zyndarma18', 'Zyndarma 18, 18a', 'Wrocław', 'nss'],
  ['wlodkowica7', 'Włodkowica 7/9', 'Wrocław', 'n'],
  ['wlodkowica11', 'Włodkowica 11', 'Wrocław', 'llll'],
  ['wiezienna5', 'Więzienna 5', 'Wrocław', 'llll'],
  ['szewska47', 'Szewska 47', 'Wrocław', 'nnnnsnss'],
  ['szewska35', 'Szewska 35', 'Wrocław', 'lllll'],
  ['szewska19', 'Szewska 19, 21', 'Wrocław', 'llll'],
  ['sucha10', 'Sucha 10, 12', 'Wrocław', 'nnnl'],
  ['sienkiewicza47', 'Sienkiewicza 47', 'Wrocław', 'nss'],
  ['sienkiewicza38', 'Sienkiewicza 38', 'Wrocław', 'nsss'],
  ['sienkiewicza20', 'Sienkiewicza 20', 'Łódź', 'llllll'],
  ['sienkiewicza18', 'Sienkiewicza 18', 'Łódź', 'llllll'],
  ['rynek2', 'Rynek 2', 'Wrocław', 'nns'],
  ['pomorska19', 'Pomorska 19', 'Wrocław', 'lll'],
  ['pilsudskiego1', 'Piłsudskiego 1', 'Wrocław', 'nns'],
  ['odrzanska20', 'Odrzańska 20', 'Wrocław', 'lll'],
  ['odrzanska1', 'Odrzańska 1', 'Wrocław', 'lllll'],
  ['norwida24', 'Norwida 24', 'Wrocław', 'nnn'],
  ['mirsk', 'Ratusz w Mirsku', 'Mirsk', 'sssssssssn'],
  ['ministerstwofinansow', 'Ministerstwo Finansów', 'Warszawa', 'nnnnnnnnnsl'],
  ['malarska30', 'Malarska 30', 'Wrocław', 'nnnnsssss'],
  ['legionow19', 'Legionów 19', 'Łódź', 'nnssss'],
  ['kuznicza45', 'Kuźnicza 45', 'Wrocław', 'nnss'],
  ['kosciuszki182', 'Kościuszki 182, 184', 'Wrocław', 'llllllll'],
  ['kazimierza65', 'Kazimierza Wielkiego 65', 'Wrocław', 'nnn'],
  ['kazimierza49', 'Kazimierza Wielkiego 49, 51', 'Wrocław', 'lll'],
  ['kazimierza39', 'Kazimierza Wielkiego 39', 'Wrocław', 'nssss'],
  ['grodzka5', 'Grodzka 5, 6, 7', 'Wrocław', 'nnnssss'],
  ['grabiszynska89', 'Grabiszyńska 89', 'Wrocław', 'llllll'],
  ['dubois11', 'Dubois 11, 13', 'Wrocław', 'llll'],
  ['bialoskornicza22', 'Białoskórnicza 22/23', 'Wrocław', 'llll'],
].map(([slug, name, city, flags, year]) => ({ slug, name, city, flags: flags.split(''), ...(year && { year }) }));

// Heritage ("obiekt zabytkowy") vs contemporary, from Sawrem's list of jobs (budowy aktualiz..xlsx):
// every project there is marked as a listed building except these, which were left blank.
const CONTEMPORARY = ['jaworzynska134', 'hallera3', 'basen-jawor', 'zlobek-siechnice', 'basen-brzegdolny', 'policja-jeleniagora'];
PROJECTS.forEach((p) => { p.kind = CONTEMPORARY.includes(p.slug) ? 'modern' : 'heritage'; });

const pad = (i) => String(i).padStart(2, '0');

function photoUrl(p, i) {
  const n = pad(i + 1);
  if (p.flags[i] === 'l') return `assets/img/realizacje/${p.slug}/${p.slug}_${n}.jpg`;
  return `${IMG_BASE}realizacje/${p.slug}/${p.slug}_${n}${p.flags[i] === 'n' ? '_new' : ''}.jpg`;
}

function thumbUrl(p, i) {
  return `${p.flags[i] === 'l' ? 'assets/img/' : IMG_BASE}realizacje/${p.slug}/mini/${p.slug}_${pad(i + 1)}.jpg`;
}

const REFERENCE_COUNT = 57;
const refThumb = (i) => `${IMG_BASE}referencje/referencje_${pad(i)}_mini.jpg`;
const refFull = (i) => `${IMG_BASE}referencje/referencje_${pad(i)}.jpg`;
