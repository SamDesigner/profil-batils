'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import LanguageToggle from './LanguageToggle';
import CatalogueDownload from './CatalogueDownload';
export default function Nav() {
  const [open, setOpen] = useState(false);
  const { language } = useLanguage();
  const pathname = usePathname();
  const fr = language === 'fr';
  const divisions = [
    { href: '/products', label: fr ? 'Matériaux de construction' : 'Construction Materials' },
    { href: '/construction-solutions', label: fr ? 'Solutions de construction' : 'Construction Solutions' },
    { href: '/bati-irrig', label: 'BATI IRRIG' },
  ];
  const supporting = [
    { href: '/about', label: fr ? 'À propos' : 'About' },
    { href: '/projects', label: fr ? 'Projets' : 'Projects' },
    { href: '/resources', label: fr ? 'Ressources' : 'Resources' },
    { href: '/blogs', label: fr ? 'Actualités' : 'News' },
    { href: '/contact', label: 'Contact' },
  ];
  return <header className="relative z-100 border-b border-gray-200 bg-white text-black">
    <nav aria-label={fr ? 'Navigation principale' : 'Main navigation'} className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="flex min-h-20 items-center justify-between gap-4">
        <Link href="/" aria-label={fr ? 'BATI PROFIL — Accueil' : 'BATI PROFIL — Home'} className="shrink-0">
          <Image src="/images/Logo.svg" alt="BATI PROFIL" width={128} height={48} preload />
        </Link>
        <div className="hidden items-center gap-5 xl:flex">
          {divisions.map(link => <Link key={link.href} href={link.href} aria-current={pathname.replace(/\/$/, '') === link.href ? 'page' : undefined} className="text-sm font-bold hover:underline aria-[current=page]:underline decoration-[#FFCC29] underline-offset-8">{link.label}</Link>)}
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden xl:block"><CatalogueDownload /></div>
          <LanguageToggle />
          <button type="button" aria-expanded={open} aria-controls="site-menu" aria-label={open ? (fr ? 'Fermer le menu' : 'Close menu') : (fr ? 'Ouvrir le menu' : 'Open menu')} onClick={() => setOpen(!open)} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-gray-200">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <div className="pb-3 xl:hidden"><CatalogueDownload className="w-full" /></div>
      {open && <div id="site-menu" className="max-h-[70dvh] overflow-y-auto border-t border-gray-100 py-5" onKeyDown={event => { if (event.key === 'Escape') setOpen(false); }}>
        <ul className="grid gap-1 sm:grid-cols-2">
          {[{ href: '/', label: fr ? 'Accueil' : 'Home' }, ...divisions, ...supporting].map(link => <li key={link.href}><Link href={link.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 font-semibold hover:bg-gray-100">{link.label}</Link></li>)}
        </ul>
        <CatalogueDownload className="mt-4 w-full sm:w-auto" onClick={() => setOpen(false)} />
      </div>}
    </nav>
  </header>;
}
