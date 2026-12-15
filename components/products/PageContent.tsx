'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, FileText, Search } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { products, categories } from '@/lib/catalogue';
import CatalogueDownload from '@/components/CatalogueDownload';
export default function PageContent() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const filtered = products.filter(p => (category === 'all' || p.category === category) && normalize(`${p.name[language]} ${p.description[language]}`).includes(normalize(query)));
  return <main className="bg-[#faf9f6]">
    <section className="bg-[#222622] px-6 py-14 text-white md:py-20">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#FFCC29]">BATI PROFIL / 01</p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">{fr ? 'Matériaux de construction' : 'Construction Materials'}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">{fr ? 'Plâtres, plaques BA13 et profilés métalliques : trouvez les matériaux adaptés à vos cloisons, plafonds et finitions intérieures.' : 'Plasters, BA13 boards and metal profiles: find the materials for your partitions, ceilings and interior finishes.'}</p>
        <CatalogueDownload className="mt-7" />
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row">
        <div className="flex flex-wrap gap-2" aria-label={fr ? 'Catégories de produits' : 'Product categories'}>
          {Object.entries(categories).map(([key, label]) => <button type="button" key={key} aria-pressed={category === key} onClick={() => setCategory(key)} className={`min-h-11 rounded-full border px-5 py-2 text-sm font-semibold ${category === key ? 'border-black bg-black text-white' : 'border-gray-300 bg-white hover:border-black'}`}>{label[language]}</button>)}
        </div>
        <label className="flex items-center gap-3 rounded-lg border border-gray-300 bg-white px-4 py-3">
          <Search size={18} aria-hidden="true" /><span className="sr-only">{fr ? 'Rechercher un produit' : 'Search products'}</span>
          <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder={fr ? 'Rechercher un produit…' : 'Search products…'} className="w-full min-w-0 bg-transparent outline-none" />
        </label>
      </div>
      <p aria-live="polite" className="mb-6 text-sm text-gray-600">{filtered.length} {fr ? 'produit(s)' : 'product(s)'}</p>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map(product => <article key={product.id} id={product.id} className="scroll-mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="relative aspect-[3/2] bg-[#f1f0ec]">
            <Image src={product.image} alt={product.name[language]} fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" className={`object-contain ${product.illustration ? '' : 'p-6'}`} />
            {product.illustration && <span className="absolute bottom-3 right-3 rounded bg-white/90 px-2 py-1 text-xs text-gray-600">{fr ? 'Illustration du produit' : 'Product illustration'}</span>}
          </div>
          <div className="p-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">{categories[product.category][language]}</p>
            <h2 className="text-xl font-bold">{product.name[language]}</h2>
            <p className="mt-4 text-sm leading-7 text-gray-600">{product.description[language]}</p>
            <details className="mt-4 border-t border-gray-100 pt-4 text-sm">
              <summary className="cursor-pointer font-semibold">{fr ? 'Utilisation et conseils' : 'Applications and guidance'}</summary>
              <p className="mt-3 leading-6 text-gray-600">{product.use[language]}</p>
            </details>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold underline underline-offset-4">{fr ? 'Demander un devis' : 'Request a quote'}<ArrowUpRight size={16} /></Link>
              {product.sheet && <a href={product.sheet[language]} download className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold"><FileText size={16} />{fr ? 'Fiche technique' : 'Technical sheet'}</a>}
            </div>
          </div>
        </article>)}
      </div>
      {filtered.length === 0 && <div className="rounded-xl border border-dashed border-gray-300 p-12 text-center"><p>{fr ? 'Aucun produit ne correspond à votre recherche.' : 'No products match your search.'}</p><button className="mt-4 min-h-11 font-bold underline" onClick={() => { setQuery(''); setCategory('all'); }}>{fr ? 'Afficher tous les produits' : 'Show all products'}</button></div>}
      <div className="mt-12 rounded-xl bg-[#edece5] p-8"><h2 className="text-2xl font-bold">{fr ? 'Un besoin particulier ?' : 'Looking for something specific?'}</h2><p className="mt-3 max-w-3xl leading-7 text-gray-600">{fr ? 'Précisez votre application, les dimensions et les quantités souhaitées. Notre équipe vous renseignera sur les références, conditionnements et disponibilités.' : 'Tell us your application, dimensions and quantities. Our team can confirm product references, pack sizes and availability.'}</p><Link className="mt-5 inline-block font-bold underline" href="/contact">{fr ? 'Contacter notre équipe' : 'Contact our team'} →</Link></div>
    </section>
  </main>;
}
