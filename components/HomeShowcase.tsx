'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
export default function HomeShowcase() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return <section className="relative isolate overflow-hidden bg-[#222622] text-white">
    <Image src="/images/showcaseOne.png" alt="" fill preload sizes="100vw" className="object-cover opacity-25" />
    <div className="absolute inset-0 bg-gradient-to-r from-[#222622] via-[#222622]/70 to-transparent" />
    <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-28">
      <p className="mb-6 text-xs font-bold uppercase tracking-[0.22em] text-[#FFCC29]">BATI PROFIL · {fr ? 'Construire & irriguer' : 'Building & irrigation'}</p>
      <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-7xl">{fr ? 'Des matériaux aux projets.' : 'From materials to projects.'}<span className="mt-2 block text-[#FFCC29]">{fr ? 'Bâtissons la suite.' : 'Build what comes next.'}</span></h1>
      <p className="mt-6 max-w-xl text-base leading-8 text-gray-300 md:text-lg">{fr ? 'Matériaux de construction, bâtiments résidentiels et industriels, solutions d’irrigation : découvrez les trois pôles de BATI PROFIL.' : 'Construction materials, residential and industrial buildings, and irrigation solutions: discover the three divisions of BATI PROFIL.'}</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <a href="#divisions" className="inline-flex min-h-11 items-center gap-3 rounded-lg bg-[#FFCC29] px-6 py-4 font-bold text-black">{fr ? 'Découvrir nos activités' : 'Explore our divisions'}<ArrowUpRight size={18} /></a>
        <Link href="/contact" className="inline-flex min-h-11 items-center rounded-lg border border-white/30 px-6 py-4 font-semibold">{fr ? 'Parlons de votre projet' : 'Discuss your project'}</Link>
      </div>
    </div>
  </section>;
}
