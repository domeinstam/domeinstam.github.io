# apps.domeinstam.nl

Overzicht van de apps van Domein Stam, met een eigen pagina per app. Gebouwd met Jekyll en gehost op GitHub Pages.

## Opbouw

| Pad | Inhoud |
| --- | --- |
| `index.html` | Overzichtspagina met alle apps |
| `luritma/`, `restavia/` | App-pagina's; de inhoud komt uit `_layouts/app.html` |
| `luritma/privacy/` | Privacyverklaring van Luritma (losse pagina met eigen opmaak) |
| `atempo/` | Doorverwijzing naar `/luritma/` |
| `_layouts/app.html` | Indeling van een app-pagina |
| `_includes/` | Herbruikbare stukken: jaarringen, fase, logboekkaart |
| `_data/teksten.yml` | Teksten van de overzichtspagina |
| `_data/apppagina.yml` | Teksten van de app-pagina's |
| `_data/ontwikkeling.json` | Planning en logboek per app |
| `css/site.css` | Opmaak van alle pagina's |
| `css/apppagina.css` | Extra opmaak voor de app-pagina's |
| `js/site.js` | Inschuiven van onderdelen bij scrollen |
| `js/portret.js` | Haalt de portretfoto en uitsnede op van domeinstam.nl |

## Teksten aanpassen

De teksten van de overzichtspagina worden beheerd via [domeinstam.nl/admin](https://domeinstam.nl/admin/).
Na opslaan zet een workflow in de repository `domeinstam/domeinstam.nl` ze automatisch over naar `_data/teksten.yml`.
Wijzig dat bestand dus niet hier, want de volgende overzetting overschrijft het.

De portretfoto komt uit `https://domeinstam.nl/portret.json` en wordt ook in dat beheer ingesteld.

## Opmaak of indeling aanpassen

Wijzig de bestanden en push naar `main`; GitHub Pages zet de wijziging binnen een paar minuten live.
Controleer vooraf de pagina's op een breed scherm en op mobiel.
Na een wijziging in `css/` of `js/` het versienummer achter de link ophogen (`?v=2`), zodat browsers de nieuwe versie laden.
