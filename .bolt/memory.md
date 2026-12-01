# Project memory

## Product intent & audience

- Next.js auto parts catalog/store app
- Catalog spans 19 categories (frenos, suspensión, motor, neumáticos, radios, detailing, etc.)
- Categories grouped by type: mecánica, carrocería, neumáticos, accesorios y audio
- Detailing category includes specialized services: cerámicos, pulido, lavado premium, limpieza interior
- Stores/offers include both retail chains and pyme locales across multiple regions (Santiago, Viña del Mar, Valparaíso, Quilpué, Concepción, La Serena, Temuco, Talca)
- UI language: Spanish

## Brand personality & voice

- Practical, automotive-focused; terse technical Spanish in UI labels and category names

## Visual design & UX direction

- Home includes a categories grid; each card shows an icon + tone/color and a group label
- Icons and colors are keyed per-category with a safe fallback for missing mappings
- Catalog view supports search/filtering by category and group
- Filter panel (sidebar) includes: tire specs (ancho, perfil, aro), norms (DOT/UTQG/IATF), usage type, and a "Disponibilidad" (availability) section
- Tire-specific filter block is conditionally rendered — only visible when active category is Neumáticos (via category card tap or quick group filter)
- Avoid keying UI maps by stale/old category ids — always align with real catalog data to prevent undefined lookups
- Store offer cards include action buttons: Comprar / Sitio web, WhatsApp, and "Cómo llegar" (Google Maps + Waze)
- All external action buttons open in new tab (`target="_blank"`) with real store addresses/coordinates
- "Cómo llegar" buttons use exact store coordinates for navigation links

## Decisions, constraints & rationale

- Dependencies installed and dev server runs in-environment automatically
- Fixed TypeError: CATEGORY_META icon lookups were keyed by non-existent old ids (e.g. `repuestos`); remapped to all 19 real categories with fallback
- Category cards no longer read a non-existent `description` field; now display group name instead
- Search function parameter (`grupo`) defaulted to neutral value so Home can call it without passing group
- Tire filter block hidden for non-Neumáticos categories to reduce screen clutter and unnecessary scroll
- Active category passed from main catalog view into filter panel as prop; panel uses it to gate the tire block
- When switching away from Neumáticos, previously selected tire filters stop applying until user returns to Neumáticos
- Added 6 pyme detailing locales covering cerámicos, pulido, lavado premium, limpieza interior; detailing products now offered across 14 stores total
- Added "Cómo llegar" navigation buttons (Google Maps + Waze) to all store offers using real addresses and coordinates
- All action buttons (Comprar, Sitio web, Cómo llegar) standardized to open in new tab (`target="_blank"`)
- Both type check and full production build pass clean

## Open questions & assumptions

- Assumption: group classification (mecánica/carrocería/neumáticos/accesorios y audio) is the canonical grouping scheme
- Unclear whether category list is static or fetched dynamically; current fix hardcodes the 19 known categories
- Assumption: tire filters silently ignored (not cleared) when category switches away from Neumáticos — may need explicit reset behavior
- Assumption: store coordinates/directions are hardcoded; unclear if they should be sourced dynamically