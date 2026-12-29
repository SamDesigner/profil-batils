# Project portfolio sources

The public portfolio uses the eight ZIP packages supplied in `C:\Users\USER\Downloads\Profils Batils Projects`. The original archives are read only. The import produces 53 image entries after removing one byte-identical BEM image. `lib/project-assets.json` records each original filename and SHA-256 digest alongside its public image paths.

Web copies preserve image content and aspect ratio, normalise orientation, strip image metadata and use WebP encoding. Full-size copies are bounded to 2400 pixels per dimension, and thumbnails to 800 pixels. The originals remain in the supplied archives.

## Written information

- **Ellysium:** the supplied text states an ongoing development of ten villas at Nongo Taady, Conakry; client SOHA Constructions; coordination/project management and provision of supervisors for interior trades and finishing works. The owner is confidential and is omitted from the public pages.
- **BEM Conakry:** the supplied text describes interior and exterior works including technical services, power/low-current electrical installations and plumbing.
- **NEOM:** the archive name specifies civil and structural engineering design review. Public copy describes a design-stage engineering assignment and identifies plans and visualisations as design material.
- **Hillstation:** the archive name specifies a mixed-use building in Hillstation, Sierra Leone. The supplied material includes one architectural visualisation and two site photographs. The contractual role is not stated and is not invented.
- **Tokeh:** the archive name specifies turnkey villa works in Tokeh, Sierra Leone. Interior descriptions and captions refer to the supplied photographs.
- **AFI:** the archive name identifies the administrative building for Agro Food Industries. Image filenames identify aluminium/glazing, office sanitary facilities, the meeting room and office corridors. Location and exact contractual role are awaiting confirmation.
- **TCC / LERA:** the supplied material consists of architectural visualisations. Copy describes visible architectural features, not an assumed construction or engineering appointment. Locations and team roles are omitted pending confirmation. TCC’s public name is also awaiting confirmation.

Dates embedded in filenames are not used as construction or completion dates. Budgets, floor areas, certifications, technical performance and project outcomes are not inferred from photographs.

The message to send the client is in `docs/client-project-questions.md`.

## Updating the material

1. Extract/read the supplied packages into `tmp/client-projects/` with a manifest matching the existing format.
2. Run `node scripts/import-project-assets.mjs` to regenerate images and `lib/project-assets.json`.
3. Edit bilingual descriptions and captions in `lib/projects.ts`.
4. Keep primary project sectors in `lib/project-sectors.ts`. Detail URLs use `/projects/<primary-sector>/<project-slug>/`.
5. Validate the static export with `npm run build`.
