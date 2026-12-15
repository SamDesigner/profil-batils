'use client';
import Link from 'next/link';
import { ArrowUpRight, Layers3, Building2, Droplets } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { divisions } from '@/lib/divisions';
const icons = [Layers3, Building2, Droplets];
export default function Divisions() {
  const { language } = useLanguage();
  return <section id="divisions" className="bg-[#f6f5f0] px-6 py-16 md:py-24">
    <div className="mx-auto max-w-7xl">
      <p className="text-sm font-bold uppercase tracking-widest text-gray-500">{language === 'fr' ? 'Nos pôles d’activité' : 'Our divisions'}</p>
      <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight md:text-5xl">{language === 'fr' ? 'Trois expertises. Vos projets.' : 'Three divisions. Your projects.'}</h2>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {divisions.map((division, index) => { const Icon = icons[index]; return <Link key={division.href} href={division.href} className="group flex flex-col rounded-xl border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:border-gray-500">
          <div className="mb-10 flex items-center justify-between"><Icon size={32} className={index === 2 ? 'text-[#357258]' : 'text-gray-800'} /><span className="text-sm text-gray-400">{division.number}</span></div>
          <h3 className="text-2xl font-bold">{division.title[language]}</h3>
          <p className="mt-4 flex-1 leading-7 text-gray-600">{division.description[language]}</p>
          <span className="mt-8 flex items-center justify-between border-t border-gray-100 pt-5 text-sm font-bold">{language === 'fr' ? 'Découvrir ce pôle' : 'Explore this division'}<ArrowUpRight size={20} /></span>
        </Link>; })}
      </div>
    </div>
  </section>;
}
