# Trattoria Lara — Knowledge Base

Verbatim content and assets captured from the live website **[trattoria-lara.de](https://trattoria-lara.de/)** on **2026-07-07**, via the site's WordPress REST API (`/wp-json/wp/v2/pages`). Text is transcribed as published (German). Nothing here is invented — every fact traces back to a source page.

> Source of truth for prices, hours, and contact details is the live website. This snapshot reflects the site as of the capture date.

## Structure

```
knowledge-base/
├── README.md                  ← this index
├── content/                   ← page-by-page text (Markdown)
│   ├── home.md                ← Startseite
│   ├── menu.md                ← Speisekarte (full menu)
│   ├── reservations.md        ← Reservierungen
│   ├── impressum.md           ← Impressum (legal notice)
│   └── datenschutz.md         ← Datenschutzerklärung (privacy policy)
├── data/                      ← machine-readable facts
│   ├── restaurant.json        ← name, address, hours, contact
│   └── menu.json              ← full structured menu with prices
└── images/                    ← downloaded originals
    ├── branding/              ← logo + favicons
    ├── menu-graphics/         ← decorative menu graphics
    ├── food/                  ← dish photos
    └── interior/              ← interior / exterior / terrace photos
```

## Quick facts

- **Name:** Ristorante-Pizzeria Trattoria Lara (legal: Ristorante Pizzeria Lara TRATTORIA)
- **Owner (Impressum):** Komal Habib
- **Address:** Falkenstraße 16, 23564 Lübeck, Schleswig-Holstein, DE — district St. Jürgen
- **Phone:** +49 451 39689244 · **Mobile:** +49 176 62724242
- **Website:** https://trattoria-lara.de · **Facebook:** https://www.facebook.com/RestaurantTrattoriaLara
- **Cuisine:** Italian / Mediterranean

### Opening hours

| Day | Hours |
| --- | --- |
| Monday | Ruhetag (closed) |
| Tuesday–Friday | 17:00 – 22:00 |
| Saturday, Sunday & holidays | 12:00 – 22:00 |

## Source pages

| Page | Slug | URL |
| --- | --- | --- |
| Startseite | `startseite` | https://trattoria-lara.de/ |
| Speisekarte | `speisekarte` | https://trattoria-lara.de/speisekarte/ |
| Reservierungen | `reservierungen` | https://trattoria-lara.de/reservierungen/ |
| Impressum | `impressum` | https://trattoria-lara.de/impressum/ |
| Datenschutz | `datenschutz` | https://trattoria-lara.de/datenschutz/ |
