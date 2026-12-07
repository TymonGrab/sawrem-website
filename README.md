# Sawrem — website

Website for Przedsiębiorstwo Budowlane „SAWREM” (Wrocław): a showcase of the company,
its restoration projects and client reference letters, in Polish, English and German.

Plain HTML, CSS and JavaScript — no build step.

## Viewing it

Open `index.html` in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
```

then go to http://localhost:8000. An internet connection is needed: project photos load
from sawrem.eu, and fonts and smooth scrolling load from CDNs.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Firma — home page |
| `realizacje.html` | Realizacje — projects grid |
| `projekt.html?p=<slug>` | A single project |
| `referencje.html` | Referencje — reference letters |
| `kontakt.html` | Kontakt |

## Where things live

- `assets/js/data.js` — the project list
- `assets/js/references.js` — the reference letters and which project each belongs to
- `assets/js/i18n.js` — all texts in PL / EN / DE
- `assets/js/main.js` — shared header, menu, footer, lightbox, animations, scrolling
- `assets/js/build.js` — the building-drawing animation in the hero
- `assets/css/style.css` — all styles
