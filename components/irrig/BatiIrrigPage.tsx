'use client';
import Link from 'next/link';
import { Droplets, ArrowUpRight, Download } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { irrigIdentity, irrigServices, irrigStrengths } from '@/lib/bati-irrig';
export default function BatiIrrigPage({ view = 'overview' }: { view?: 'overview' | 'products' | 'services' }) {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const links = [
    { href: irrigIdentity.basePath, label: fr ? 'Découvrir BATI IRRIG' : 'Discover BATI IRRIG', id: 'overview' },
    { href: `${irrigIdentity.basePath}/products`, label: fr ? 'Produits & équipements' : 'Products & equipment', id: 'products' },
    { href: `${irrigIdentity.basePath}/services`, label: 'Services', id: 'services' },
  ];
  const title = view === 'products' ? (fr ? 'L’équipement au service de votre irrigation.' : 'Equipment for your irrigation project.') : view === 'services' ? (fr ? 'L’expertise pour faire avancer vos projets.' : 'Expertise to move your projects forward.') : (fr ? 'L’eau. La terre. Votre avenir.' : 'Water. Land. Your future.');
  return <main className="bg-[#f4f7f0] text-[#173d30]">
    <div className="border-b border-[#204c3c]/15 bg-white px-6 py-5">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
        <Link href="/bati-irrig" className="flex items-center gap-3"><Droplets size={34} strokeWidth={1.5} /><span><span className="block text-xl font-extrabold tracking-widest">BATI IRRIG</span><span className="block text-xs text-gray-600">{irrigIdentity.relationship[language]}</span></span></Link>
        <nav aria-label="BATI IRRIG" className="flex flex-wrap gap-x-6 gap-y-3">{links.map(link => <Link key={link.id} href={link.href} aria-current={view === link.id ? 'page' : undefined} className="text-sm font-semibold underline-offset-8 hover:underline aria-[current=page]:underline">{link.label}</Link>)}<a href="#irrig-catalogue" className="text-sm font-semibold">Catalogue ↓</a></nav>
      </div>
    </div>
    <section className="relative overflow-hidden bg-[#204c3c] px-6 py-16 text-white md:py-24">
      <Droplets aria-hidden="true" strokeWidth={0.5} className="pointer-events-none absolute -right-10 top-12 h-96 w-96 text-white/5" />
      <div className="relative mx-auto max-w-7xl">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#c5df95]">{fr ? 'Irrigation & projets agricoles' : 'Irrigation & agricultural projects'}</p>
        <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">{title}</h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-white/80">{irrigIdentity.introduction[language]}</p>
        <Link href="/contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#d7edaf] px-6 py-4 font-bold text-[#173d30]">{fr ? 'Échanger avec notre équipe' : 'Talk to our team'}<ArrowUpRight size={18} /></Link>
      </div>
    </section>
    {view !== 'products' && <section className="mx-auto max-w-7xl px-6 py-16">
      <p className="text-sm font-bold uppercase tracking-widest text-[#567558]">{fr ? 'Notre offre' : 'What we offer'}</p>
      <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{fr ? 'Des équipements. Des études. Un accompagnement.' : 'Equipment. Studies. Support.'}</h2>
      <div className="mt-9 grid gap-5 md:grid-cols-2">{irrigServices.filter(s => view === 'overview' || s.id !== 'equipment').map((service, index) => <article id={service.id} key={service.id} className="rounded-2xl border border-[#204c3c]/15 bg-white p-8"><p className="text-sm text-[#567558]">0{index + 1}</p><h3 className="mt-5 text-2xl font-semibold">{service.title[language]}</h3><p className="mt-4 leading-8 text-gray-600">{service.text[language]}</p><Link href={service.id === 'equipment' ? '/bati-irrig/products' : '/contact'} className="mt-6 inline-flex min-h-11 items-center font-bold underline underline-offset-4">{service.id === 'equipment' ? (fr ? 'Découvrir les produits' : 'Explore products') : (fr ? 'Parler de mon besoin' : 'Discuss my requirements')} →</Link></article>)}</div>
    </section>}
    {view === 'products' && <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="grid gap-10 md:grid-cols-2">
        <div><p className="text-sm font-bold uppercase tracking-widest text-[#567558]">{fr ? 'Produits & équipements d’irrigation' : 'Irrigation products & equipment'}</p><h2 className="mt-4 text-3xl font-semibold">{fr ? 'Préparons votre sélection.' : 'Let’s prepare your equipment selection.'}</h2><p className="mt-5 leading-8 text-gray-600">{irrigServices[0].text[language]}</p><p className="mt-5 leading-8 text-gray-600">{fr ? 'Contactez-nous pour obtenir les références, caractéristiques techniques, prix et disponibilités correspondant à votre projet.' : 'Contact us for the product references, technical specifications, prices and availability that match your project.'}</p></div>
        <div className="rounded-2xl bg-[#e4ecd9] p-8"><h3 className="text-xl font-semibold">{fr ? 'Les informations utiles à votre demande' : 'What to include in your enquiry'}</h3><ul className="mt-5 list-disc space-y-4 pl-5 text-gray-700">{(fr ? ['Localisation et surface à irriguer', 'Cultures et besoins d’arrosage', 'Source d’eau disponible', 'Équipements déjà en place', 'Quantités et calendrier souhaités'] : ['Location and area to irrigate', 'Crops and watering needs', 'Available water source', 'Existing equipment', 'Quantities and intended schedule']).map(item => <li key={item}>{item}</li>)}</ul><Link href="/contact" className="mt-6 inline-flex min-h-11 items-center font-bold underline underline-offset-4">{fr ? 'Demander une sélection et un devis' : 'Request equipment options and a quote'} →</Link></div>
      </div>
    </section>}
    <section className="bg-white px-6 py-16"><div className="mx-auto max-w-7xl"><h2 className="text-3xl font-semibold">{fr ? 'Pourquoi BATI IRRIG ?' : 'Why BATI IRRIG?'}</h2><div className="mt-8 grid gap-8 md:grid-cols-3">{irrigStrengths.map(item => <article key={item.title.en}><h3 className="border-t-2 border-[#8eaf65] pt-6 text-xl font-semibold">{item.title[language]}</h3><p className="mt-4 leading-7 text-gray-600">{item.text[language]}</p></article>)}</div></div></section>
    <section id="irrig-catalogue" className="mx-auto max-w-7xl px-6 py-16">
      <div className="rounded-2xl bg-[#204c3c] p-8 text-white md:p-12"><p className="text-sm font-semibold tracking-widest text-[#c5df95]">BATI IRRIG / CATALOGUE</p><h2 className="mt-4 text-3xl font-semibold">{fr ? 'Découvrez notre offre d’irrigation.' : 'Explore our irrigation offering.'}</h2><p className="mt-4 max-w-2xl leading-7 text-white/80">{fr ? 'Une présentation de nos activités, de nos services et des informations à préparer pour votre projet. Les références et fiches produits sont disponibles sur demande auprès de notre équipe.' : 'An introduction to our activities, services and the information to prepare for your project. Ask our team for product references and technical sheets.'}</p><a href={irrigIdentity.catalogue[language]} download className="mt-7 inline-flex min-h-11 items-center gap-3 rounded-full bg-[#d7edaf] px-6 py-4 font-bold text-[#173d30]"><Download size={18} />{fr ? 'Catalogue BATI IRRIG' : 'BATI IRRIG catalogue'}</a></div>
      <div className="mt-10 grid gap-8 md:grid-cols-2"><div><h2 className="text-xl font-semibold">{fr ? 'Un pôle spécialisé de BATI PROFIL' : 'A specialised BATI PROFIL division'}</h2><p className="mt-3 leading-7 text-gray-600">{fr ? 'BATI IRRIG possède sa propre identité commerciale au sein de BATI PROFIL. Ce pôle ne constitue pas actuellement une société juridiquement distincte.' : 'BATI IRRIG has its own commercial identity within BATI PROFIL. It is not currently a legally separate company.'}</p></div><div><h2 className="text-xl font-semibold">{fr ? 'Notre ambition à long terme' : 'Our long-term ambition'}</h2><p className="mt-3 leading-7 text-gray-600">{fr ? 'Développer progressivement cette activité et, à terme, la fabrication locale de certains produits d’irrigation. Cette fabrication est un objectif de développement futur.' : 'Grow this activity progressively and, in time, develop local manufacturing of selected irrigation products. This manufacturing is a future development objective.'}</p></div></div>
    </section>
  </main>;
}
