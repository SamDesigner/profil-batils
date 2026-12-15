# BATI PROFIL content overhaul

## Implemented

- Catalogue download in the initial mobile header and in the expanded menu. Desktop also has a direct download action.
- Homepage, navigation and footer organized around Construction Materials, Construction Solutions and BATI IRRIG.
- Searchable, bilingual materials catalogue with plasters, standard BA13, moisture-resistant BA13 and the existing UW, CW, L-angle and F profiles. Product descriptions, application guidance, category filters and quote links are included.
- Construction Solutions page covering residential and industrial construction.
- BATI IRRIG overview, products/equipment and services pages, with a distinct green identity and its own navigation and downloadable brochures.
- BATI IRRIG content covers equipment sales, technical studies, consultancy, agricultural project support and Cameroon-based expertise. It accurately identifies the business as a BATI PROFIL division and describes local manufacturing as a future ambition.
- French and English PDF catalogues for both brands, available through the website. Original technical profile documents remain in the repository.
- Corrected document URLs, updated resource downloads, company positioning, contact categories, WhatsApp enquiry wording and site metadata.
- Language selection persists where browser storage is available and updates the document language. The build no longer requires Google Fonts downloads; typography uses local system fonts.

## Content ownership and remaining inputs

- `lib/catalogue.ts`: seven known material entries, product descriptions, image paths and verified document paths.
- `lib/divisions.ts`: the three main business divisions.
- `lib/bati-irrig.ts`: BATI IRRIG identity, brochure paths, services and selling points.
- `components/irrig/BatiIrrigPage.tsx`: dedicated bilingual BATI IRRIG presentation reused by its three routes. Its data and presentation are separated from the parent header/footer to ease later extraction into a standalone site. This does not imply a separate legal entity.
- The new plaster and BA13 images are AI-generated generic illustrations, labelled as such in the site and PDFs. They are not photographs of verified commercial references. Optimized WebP assets are in `public/images/products/`; existing metal-profile images remain in use.
- The client has not supplied an exhaustive product inventory, BA13/plaster model specifications or irrigation equipment references, prices, stock, technical sheets or original photographs. The website does not invent these. BATI IRRIG's catalogue is an offering/services brochure, with product specifications available by enquiry. Add confirmed individual products when the client supplies them.

## Validation and local preview

1. `npm ci`
2. `npm run lint`
3. `npm run build` (static export to `out/`)
4. `python -m http.server 3000 --bind 127.0.0.1 --directory out`

For interactive development, use `npm run dev`.

The browser verification script checks the six main/new pages at 320, 375, 390, 768 and 1440px in both languages (60 cases), initial catalogue visibility, horizontal overflow, menu links, language switching, product filters/search, empty state, product assets, PDF downloads and resource document URLs. Screenshots and results are saved to ignored `tmp/verification/`.

`scripts/browser-session.mjs` uses the browser's local debugging interface without adding a project dependency. To run browser checks or regenerate PDFs, start a separate hidden Edge profile from PowerShell:

```powershell
Start-Process -FilePath 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' -WindowStyle Hidden -ArgumentList @('--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=9223', "--user-data-dir=$PWD/tmp/browser")
node scripts/verify-site.mjs
```

With that browser running, `node scripts/generate-catalogues.mjs` regenerates the four PDFs from the shared content. The generator checks page overflow and creates review screenshots. Run the production build again after regenerating PDFs to copy them into `out/`. PDFs are published under `public/documents/`.

No deployment has been performed.
