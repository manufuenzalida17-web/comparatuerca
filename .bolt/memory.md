# Project memory

## Product intent & audience

- Next.js auto parts catalog/store app
- Catalog spans 19 categories (frenos, suspensión, motor, neumáticos, radios, detailing, etc.)
- Categories grouped by type: mecánica, carrocería, neumáticos, accesorios y audio
- Detailing category includes specialized services: cerámicos, pulido, lavado premium, limpieza interior
- Stores/offers include both retail chains and pyme locales across multiple regions (Santiago, Viña del Mar, Valparaíso, Quilpué, Concepción, La Serena, Temuco, Talca)
- UI language: Spanish
- Vehicle-based browsing: parts have compatibility tied to vehicles (brand/model/year selector)

## Brand personality & voice

- Practical, automotive-focused; terse technical Spanish in UI labels and category names

## Visual design & UX direction

- Home categories grid; each card shows icon + tone/color + group label; safe fallback for missing icon/color mappings
- Catalog view supports search/filtering by category and group
- Filter panel (sidebar): tire specs (ancho, perfil, aro), norms (DOT/UTQG/IATF), usage type, availability; tire block conditionally rendered only for Neumáticos category
- Product detail modal shows clickable part-number variants (OEM + alternates); selecting a variant updates description, price, best-price store, specs, certifications, and store offers list; each variant shows its own price next to code; variants apply to tires and all categories
- Store offer cards: Comprar / Sitio web, WhatsApp, "Cómo llegar" (Google Maps + Waze); all external buttons `target="_blank"` with real addresses/coordinates
- Avoid keying UI maps by stale/old category ids; always align with real catalog data

## Decisions, constraints & rationale

- Fixed TypeError: CATEGORY_META icon lookups remapped to all 19 real categories with fallback
- Category cards display group name (no `description` field); search's `grupo` param defaults neutrally
- Tire filter block hidden for non-Neumáticos categories; active category passed as prop to gate it; tire filters silently ignored when category switches away
- Product images corrected per product type (refrigerante, bomba de agua, discos, caliper, kit de embrague, aceite, bobina, filtro, bandeja de suspensión, manilla, etc.)
- Added products: caliper, kit de embrague (L200), radiador (Hilux), bomba de agua (Accent/Rio), kit de distribución (Morning/Picanto), amortiguador trasero (Hilux/Navara); each variant has own description/price
- Search works: by name with/without accents, OEM/alternate part codes, combined text ("radiador hilux"), and by vehicle
- Part compatibility for common maintenance parts generated automatically from the full vehicle catalog (all brands/models in selector), splitting autos vs SUV/camioneta; typical vehicles show 33–44 products, never zero
- Stores, links, and prices left unmodified in compatibility expansion
- Type check and production build pass clean

## Open questions & assumptions

- Assumption: group classification (mecánica/carrocería/neumáticos/accesorios y audio) is canonical
- Unclear whether category list is static or fetched dynamically; current fix hardcodes the 19 known categories
- Assumption: tire filters silently ignored (not cleared) when switching away from Neumáticos
- Assumption: store coordinates/directions are hardcoded; unclear if they should be dynamic
- Open: whether parts without explicit compatibility should always fall back to compatible-results view (current behavior) vs strict matching