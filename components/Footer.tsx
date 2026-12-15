'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { divisions } from '@/lib/divisions';
import CatalogueDownload from './CatalogueDownload';
export default function Footer() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return <footer className="bg-[#1d231f] text-white">
    <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 border-b border-white/15 px-6 py-12 md:flex-row md:items-center">
      <div><h2 className="text-3xl font-bold">{fr ? 'Votre prochain projet commence ici.' : 'Your next project starts here.'}</h2><p className="mt-3 text-gray-300">{fr ? 'Matériaux, construction ou irrigation : parlons de vos besoins.' : 'Materials, construction or irrigation: tell us what you need.'}</p></div>
      <CatalogueDownload className="shrink-0" />
    </div>
    <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
      <div><Image src="/images/Logo.svg" alt="BATI PROFIL" width={150} height={60} className="rounded-lg bg-white p-3" /><p className="mt-5 text-sm leading-7 text-gray-300">{fr ? 'Trois pôles au service de vos projets de construction et d’irrigation.' : 'Three divisions for your construction and irrigation projects.'}</p></div>
      <div><h3 className="mb-5 font-bold">{fr ? 'Nos activités' : 'Our divisions'}</h3><ul className="space-y-4 text-sm text-gray-300">{divisions.map(d => <li key={d.href}><Link href={d.href} className="hover:text-[#FFCC29]">{d.title[language]}</Link></li>)}</ul></div>
      <div><h3 className="mb-5 font-bold">{fr ? 'Liens utiles' : 'Useful links'}</h3><ul className="space-y-4 text-sm text-gray-300">{[['/about', fr ? 'À propos' : 'About'], ['/projects', fr ? 'Projets' : 'Projects'], ['/resources', fr ? 'Documentation' : 'Resources'], ['/blogs', fr ? 'Actualités' : 'News']].map(([href,label]) => <li key={href}><Link href={href} className="hover:text-[#FFCC29]">{label}</Link></li>)}</ul></div>
      <div><h3 className="mb-5 font-bold">Contact</h3><address className="space-y-4 text-sm not-italic text-gray-300"><a className="block hover:text-[#FFCC29]" href="tel:+237640191919">+237 640 19 19 19</a><a className="block break-all hover:text-[#FFCC29]" href="mailto:info@batiprofils.net">info@batiprofils.net</a><p className="leading-7">Rue Prince de Galles, Akwa<br />Douala — {fr ? 'Cameroun' : 'Cameroon'}</p><Link href="/contact" className="inline-block underline underline-offset-4">{fr ? 'Nous contacter' : 'Contact us'}</Link></address></div>
    </div>
    <div className="border-t border-white/15 px-6 py-6 text-center text-xs text-gray-400">© {new Date().getFullYear()} BATI PROFIL. {fr ? 'Tous droits réservés.' : 'All rights reserved.'}</div>
  </footer>;
}
