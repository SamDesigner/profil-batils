import fs from 'node:fs/promises';
import ts from 'typescript';
import { browserSession } from './browser-session.mjs';
const readData = async name => {
  const source = await fs.readFile('lib/' + name + '.ts', 'utf8');
  return import('data:text/javascript;base64,' + Buffer.from(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText).toString('base64'));
};
const { products, categories } = await readData('catalogue');
const { divisions } = await readData('divisions');
const { irrigIdentity, irrigServices, irrigStrengths } = await readData('bati-irrig');
const escape = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const image = async product => {
  const type = product.image.endsWith('.webp') ? 'webp' : 'png';
  return 'data:image/' + type + ';base64,' + (await fs.readFile('public' + product.image)).toString('base64');
};
const css = `@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Arial,sans-serif;color:#222622;background:#fff}section{width:210mm;height:297mm;padding:20mm;position:relative;break-after:page;overflow:hidden}section:last-child{break-after:auto}.eyebrow{font-size:11px;letter-spacing:2px;font-weight:bold;text-transform:uppercase}.brand{font-size:22px;font-weight:800;letter-spacing:3px}h1{font-size:49px;line-height:1.08;letter-spacing:-1.5px;margin:35px 0 24px}h2{font-size:29px;line-height:1.15;margin:12px 0 22px}h3{font-size:22px;margin:12px 0}p{font-size:15px;line-height:1.65;margin:10px 0;color:#535d54}.cover{background:#222622;color:white}.cover p{color:#dee3dd}.green{background:#204c3c}.tag{color:#ffcc29}.green .tag{color:#d7edaf}.rule{width:70px;height:5px;background:#ffcc29;margin:28px 0}.green .rule{background:#d7edaf}.division{border-top:1px solid #ffffff40;padding:15px 0}.division h3{font-size:20px;margin:4px 0}.division p{font-size:13px}.footer{position:absolute;bottom:13mm;left:20mm;right:20mm;border-top:1px solid #9996;padding-top:12px;font-size:10px;display:flex;justify-content:space-between}.product{border:1px solid #ddd;border-radius:12px;padding:20px;margin-top:22px;min-height:330px}.product-top{display:flex;gap:22px;align-items:center}.product img{width:210px;height:150px;object-fit:contain;background:#f7f6f2;border-radius:8px}.product h3{font-size:21px}.product p{font-size:14px}.muted{font-size:11px;color:#697269}.service{border-top:1px solid #c9d7c4;padding:16px 0}.service p{font-size:14px}.box{padding:24px;background:#edf3e6;border-radius:12px;margin-top:25px}.box p{font-size:14px}li{font-size:15px;line-height:1.6;margin:12px 0}a{color:inherit}.contact{margin-top:25px;font-size:14px;line-height:1.8}`;
const shell = (lang, content) => '<!doctype html><html lang="' + lang + '"><meta charset="utf-8"><title>Catalogue</title><style>' + css + '</style><body>' + content + '</body></html>';
const footer = (brand, page) => '<div class="footer"><span>' + brand + ' · batiprofils.net</span><span>' + page + '</span></div>';
const contact = '<div class="contact">+237 640 19 19 19<br>info@batiprofils.net<br>Rue Prince de Galles, Akwa · Douala, Cameroun<br>batiprofils.net</div>';
await fs.mkdir('tmp/pdfs', { recursive: true });
await fs.mkdir('public/documents', { recursive: true });
const browser = await browserSession();
try {
  for (const lang of ['fr','en']) {
    const fr = lang === 'fr';
    let main = '<section class="cover"><div class="brand">BATI PROFIL</div><div class="rule"></div><p class="eyebrow tag">' + (fr ? 'Catalogue de présentation' : 'Product & business overview') + '</p><h1>' + (fr ? 'Des matériaux<br>aux projets.' : 'From materials<br>to projects.') + '</h1><p>' + (fr ? 'Découvrez nos matériaux et nos trois pôles d’activité.' : 'Explore our materials and three business divisions.') + '</p>';
    for (const d of divisions) main += '<div class="division"><h3>' + d.number + ' / ' + escape(d.title[lang]) + '</h3><p>' + escape(d.description[lang]) + '</p></div>';
    main += contact + footer('BATI PROFIL', 1) + '</section>';
    for (let offset = 0; offset < products.length; offset += 2) {
      main += '<section><div class="eyebrow">BATI PROFIL / ' + (fr ? 'Matériaux de construction' : 'Construction Materials') + '</div><h2>' + (fr ? 'Notre sélection de matériaux' : 'Our materials range') + '</h2>';
      for (const product of products.slice(offset, offset + 2)) {
        main += '<article class="product"><div class="product-top"><div><img src="' + await image(product) + '" alt=""><div class="muted">' + (product.illustration ? (fr ? 'Illustration du produit' : 'Product illustration') : '') + '</div></div><div><div class="eyebrow">' + categories[product.category][lang] + '</div><h3>' + escape(product.name[lang]) + '</h3></div></div><p>' + escape(product.description[lang]) + '</p><p><strong>' + (fr ? 'Utilisation : ' : 'Application: ') + '</strong>' + escape(product.use[lang]) + '</p></article>';
      }
      main += '<p class="muted">' + (fr ? 'Références, dimensions, conditionnements et disponibilités à confirmer auprès de notre équipe.' : 'Confirm references, dimensions, pack sizes and availability with our team.') + '</p>' + footer('BATI PROFIL', 2 + offset / 2) + '</section>';
    }
    let irrig = '<section class="cover green"><div class="brand">BATI IRRIG</div><p class="eyebrow tag">' + irrigIdentity.relationship[lang] + '</p><div class="rule"></div><h1>' + (fr ? 'L’eau. La terre.<br>Votre avenir.' : 'Water. Land.<br>Your future.') + '</h1><p>' + irrigIdentity.introduction[lang] + '</p>';
    for (const strength of irrigStrengths) irrig += '<div class="division"><h3>' + strength.title[lang] + '</h3><p>' + strength.text[lang] + '</p></div>';
    irrig += contact + footer('BATI IRRIG', 1) + '</section><section><div class="eyebrow">BATI IRRIG / ' + (fr ? 'Notre offre' : 'Our offering') + '</div><h2>' + (fr ? 'Produits, études & accompagnement' : 'Products, studies & support') + '</h2>';
    for (const service of irrigServices) irrig += '<article class="service"><h3>' + service.title[lang] + '</h3><p>' + service.text[lang] + '</p></article>';
    irrig += '<div class="box"><strong>' + (fr ? 'Votre sélection de produits' : 'Your product selection') + '</strong><p>' + (fr ? 'Cette brochure présente notre offre. Demandez à notre équipe les références, fiches techniques, prix et disponibilités adaptés à votre projet.' : 'This brochure introduces our offering. Ask our team for product references, technical sheets, prices and availability for your project.') + '</p></div>' + footer('BATI IRRIG', 2) + '</section>';
    irrig += '<section><div class="eyebrow">BATI IRRIG / ' + (fr ? 'Votre projet' : 'Your project') + '</div><h2>' + (fr ? 'Préparons votre projet d’irrigation.' : 'Let’s prepare your irrigation project.') + '</h2><p>' + (fr ? 'Pour préparer un échange utile avec nos spécialistes, indiquez :' : 'To prepare a useful discussion with our specialists, share:') + '</p><ul>' + (fr ? ['Localisation et surface à irriguer','Cultures et besoins d’arrosage','Source d’eau et informations disponibles sur le débit','Équipements déjà en place','Quantités et calendrier souhaités'] : ['Site location and area to irrigate','Crops and watering requirements','Water source and available flow information','Existing equipment','Quantities and intended schedule']).map(x=>'<li>'+x+'</li>').join('') + '</ul><div class="box"><h3>' + (fr ? 'Une identité dédiée' : 'A dedicated identity') + '</h3><p>' + (fr ? 'BATI IRRIG est un pôle spécialisé de BATI PROFIL avec sa propre identité commerciale. Ce n’est pas actuellement une société juridiquement distincte.' : 'BATI IRRIG is a specialised BATI PROFIL division with its own commercial identity. It is not currently a legally separate company.') + '</p><h3>' + (fr ? 'Une ambition à long terme' : 'A long-term ambition') + '</h3><p>' + (fr ? 'Développer progressivement l’activité et, à terme, la fabrication locale de certains produits d’irrigation. La fabrication locale reste un objectif futur.' : 'Grow the activity progressively and, in time, develop local manufacturing of selected irrigation products. Local manufacturing remains a future objective.') + '</p></div>' + contact + footer('BATI IRRIG', 3) + '</section>';
    for (const [brand, content] of [['bati-profil', main], ['bati-irrig', irrig]]) {
      const html = shell(lang, content);
      const name = brand + '-catalogue-' + lang;
      await fs.writeFile('tmp/pdfs/' + name + '.html', html);
      const { frameTree } = await browser.send('Page.getFrameTree');
      await browser.send('Page.setDocumentContent', { frameId: frameTree.frame.id, html });
      await browser.waitFor('Array.from(document.images).every(i => i.complete && i.naturalWidth > 0)');
      const overflow = await browser.evaluate('Array.from(document.querySelectorAll("section")).some(s => s.scrollHeight > s.clientHeight)');
      if (overflow) throw new Error('Catalogue page overflow: ' + name);
      const pdf = await browser.send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false });
      await fs.writeFile('public/documents/' + name + '.pdf', Buffer.from(pdf.data, 'base64'));
      await browser.send('Emulation.setDeviceMetricsOverride', { width: 794, height: 1123, deviceScaleFactor: 1, mobile: false });
      const shot = await browser.send('Page.captureScreenshot', { format: 'png' });
      await fs.writeFile('tmp/verification/' + name + '.png', Buffer.from(shot.data, 'base64'));
      console.log('Created ' + name + '.pdf');
    }
  }
} finally { await browser.close(); }
