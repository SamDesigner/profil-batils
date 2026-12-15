# BATI PROFIL website overhaul — client requirements

## Scope

Overhaul the website content and organize the business around three main divisions. The findings below record the original site before implementation. See IMPLEMENTATION.md for the implemented changes, validation, and remaining content dependencies.

## Additional BATI IRRIG requirements supplied by the client

- BATI IRRIG is a specialised division within BATI PROFIL, with its own commercial identity. It is not currently a legally separate company.
- Its activities include marketing and sale of irrigation products/equipment, technical studies, consultancy, and support for agricultural projects, drawing on specialists based in Cameroon.
- Local manufacturing of selected irrigation products is a long-term ambition, not a current capability to advertise.
- Provide dedicated branding, catalogue, products, services, and selling points within the BATI PROFIL website.
- Keep the structure flexible enough for possible future independence.

## 1. Catalogue access

Client requirement:
- Make the catalogue download button visible on mobile without scrolling.
- Make the catalogue accessible from the menu as well.

Current findings:
- `components/Nav.tsx` has no catalogue link in either desktop navigation or the expanded mobile menu.
- `components/HomeShowcase.tsx` offers project and contact actions, with no catalogue action.
- Homepage download links exist in HomeContractors, HomeChoose, and Footer, after earlier homepage sections.
- English and French PDF files exist under `public/documents/baten/`.

Implementation acceptance criteria:
- A clearly labelled catalogue download is visible in the initial mobile viewport, without opening the menu or scrolling.
- The expanded mobile menu and desktop navigation also provide direct catalogue access.
- The link downloads the correct English or French PDF for the selected language.
- Verify visibility, readable labels, and working downloads on small mobile screens and desktop.

## 2. Complete product catalogue

Client requirement:
- Update the entire product catalogue, explicitly including plasters, standard BA13, and moisture-resistant BA13, plus the rest of the confirmed range.
- Use quality product images and clear descriptions.

Current findings:
- `components/products/PageContent.tsx` lists only UW, CW, L-Angle, and F profiles.
- `components/HomeProducts.tsx` and the footer repeat this narrow range.
- Current category filters are Partition, Ceiling, and Cladding; Cladding has no products.
- Product names, descriptions, categories, and some specification labels are hard-coded in English despite the site's French/English switch.
- Several English specification links use filenames absent from the asset directory: EN-6.png, EN-8.png, and EN-9.png. Corresponding files have longer names beginning with `Batı Profils Katalog`.

Implementation acceptance criteria:
- Represent the full client-confirmed range under Construction Materials, including all explicitly requested products.
- Give every product an accurate image, clear name, plain-language description, intended applications, and verified specifications where available.
- Use suitable product categories rather than forcing all products into metal-profile categories.
- Align homepage product previews, product pages, footer links, and downloadable catalogue content.
- Provide complete French and English content consistently.
- Verify every product image and document link; do not substitute unrelated specifications or invent performance claims.

## 3. Three main business divisions

Required structure:

| Division | Required scope |
| --- | --- |
| Construction Materials | Full product catalogue, including plasters, standard BA13, moisture-resistant BA13, and the confirmed remaining range. |
| Construction Solutions | Residential and industrial construction. |
| BATI IRRIG | Irrigation solutions. |

Current findings:
- The navigation is organized around Home, About, Products, Projects, Resources, and Blogs.
- No dedicated Construction Solutions or BATI IRRIG route exists in the local app directory.
- Homepage positioning and site metadata focus primarily on steel framing and drywall profiles.

Proposed implementation:
- Present all three divisions prominently on the homepage, with a clear route into each division.
- Make each division accessible through navigation and footer links.
- Retain supporting company, project, resource, and contact content where useful.
- Give Construction Solutions distinct residential and industrial content.
- Give BATI IRRIG dedicated irrigation content and a relevant enquiry action.
- Rewrite company positioning, homepage sections, product copy, supporting pages, and search/social metadata to reflect the three divisions consistently.

## Content needed to complete the overhaul

- Full current product inventory: the client's “etc.” does not identify the remaining products.
- Approved product photographs, names, descriptions, technical sheets, and any verified certifications or performance data.
- Confirmation of whether the existing downloadable PDFs are current; revised PDFs if the expanded range is absent.
- Confirmed residential and industrial construction services, project examples, and photographs.
- Confirmed BATI IRRIG products/services, project examples, photographs, and any distinct branding or contact details.
- Preferred public brand spelling: the request uses BATI PROFIL, while existing content frequently uses Bati Profils.

## Suggested delivery order

1. Fix prominent catalogue access and existing broken specification links.
2. Establish the three-division navigation and homepage structure.
3. Populate the complete verified product range and division content.
4. Align French/English copy, downloadable documents, imagery, and metadata.
5. Review mobile layouts, navigation, downloads, and content completeness.
