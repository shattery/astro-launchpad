# Agency Starter Template

Wiederverwendbares Astro-Boilerplate für Kundenprojekte unterschiedlicher Firmen.

**Ein Projekt = eine Kopie dieses Templates.** Firmenspezifische Inhalte steuern über eine zentrale Config.

## Schnellstart für ein neues Kundenprojekt

1. Repo klonen / Ordner kopieren
2. `npm install`
3. **`src/config/site.ts`** anpassen (Brand, SEO, Navigation, Hero, CTAs, Domain)
4. Optional Farben in **`src/styles/global.css`** (`--color-accent`, `--color-surface`)
5. Favicon & `public/og-image.svg` austauschen
6. `npm run dev`

## Was du anpassen musst

| Datei | Zweck |
| --- | --- |
| `src/config/site.ts` | Name, Texte, Nav, CTAs, SEO, Domain, **Impressums-Daten** (`legal`) |
| `src/styles/global.css` | Markenfarben & Schrift |
| `public/favicon.svg` | Favicon |
| `public/og-image.svg` | Social-Preview (1200×630) |
| `package.json` → `name` | Projektname (optional) |

Rechtliche Seiten: `/impressum`, `/datenschutz`, `/agb` — Mustertexte, vor Go-Live prüfen lassen.

Komponenten (`Navbar`, `Hero`, `Footer`, `Layout`) lesen Defaults aus der Config. Props bleiben für Sonderfälle überschreibbar.

## Struktur

```text
src/
├── config/site.ts       ← zentrale Firmendaten
├── components/          ← Navbar, Hero, Footer
├── layouts/Layout.astro
├── pages/index.astro
└── styles/global.css
```

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Dev-Server |
| `npx astro dev --background` | Dev-Server im Hintergrund |
| `npx astro dev stop` | Background-Server stoppen |
| `npm run build` | Produktion builden → `./dist/` |
| `npm run preview` | Build lokal prüfen |

## Hinweise

- Navigation ist absichtlich branchenneutral (Leistungen, Referenzen, Über uns, Kontakt).
- Rechtliche Seiten (`/impressum`, `/datenschutz`) als nächste Seiten anlegen.
- `siteUrl` in der Config setzen, sobald die Produktivdomain feststeht.
