"use client";
import { useState } from "react";
import Image from "next/image";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, LayoutGrid, BookOpen, FileText, Award, Compass, Newspaper, type LucideIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { productCategoryPages } from "@/lib/product-categories";
import { resourceCategoryPages } from "@/lib/resource-categories";
import { projectSectorPages } from "@/lib/project-sectors";
import LanguageToggle from "./LanguageToggle";

const BATI_IRRIG_URL = "http://irrig.batiprofils.net/";

type SubLink = { href: string; label: string; download?: string; icon?: LucideIcon };
type NavLink = { href: string; label: string; external?: boolean; activePaths?: string[]; grid?: boolean; children?: SubLink[] };

const resourceIcons: Record<string, LucideIcon> = {
  catalogues: BookOpen,
  'technical-data': FileText,
  certificates: Award,
  guides: Compass,
};

const SubItem = ({ item, className, onNavigate }: { item: SubLink; className: string; onNavigate: () => void }) => {
  const Icon = item.icon;
  const content = <>{Icon && <Icon size={18} className="shrink-0 text-[#FFCC29]" />}{item.label}</>;
  return item.download
    ? <a href={item.href} download={item.download} className={className} onClick={onNavigate}>{content}</a>
    : <Link href={item.href} className={className} onClick={onNavigate}>{content}</Link>;
};

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { t, language } = useLanguage();
  const fr = language === "fr";

  const Links: NavLink[] = [
    { href: '/', label: t('nav.home') },
    {
      href: '/about', label: t('nav.about'), activePaths: ['/production-gallery', '/construction-solutions'],
      children: [
        { href: '/about', label: t('footer.companyProfile') },
        { href: '/construction-solutions/', label: fr ? 'Notre système' : 'Our System' },
        { href: '/production-gallery', label: t('gallery.title') },
      ],
    },
    {
      href: '/products', label: t('nav.products'),
      children: productCategoryPages.map(p => ({ href: `/products/${p.slug}`, label: p.label[language] })),
    },
    {
      href: '/projects', label: t('nav.projects'),
      children: projectSectorPages.map(p => ({ href: `/projects/${p.slug}`, label: p.label[language] })),
    },
    {
      href: '/resources', label: t('nav.resources'), activePaths: ['/blogs'], grid: true,
      children: [
        { href: '/resources', label: fr ? 'Toutes les ressources' : 'All Resources', icon: LayoutGrid },
        ...resourceCategoryPages.map(p => ({ href: `/resources/${p.slug}`, label: p.label[language], icon: resourceIcons[p.slug] })),
        { href: '/blogs', label: 'Blogs', icon: Newspaper },
      ],
    },
    { href: BATI_IRRIG_URL, label: 'BATI IRRIG', external: true },
  ];

  const path = pathname.replace(/\/$/, '') || '/';
  const isActive = (link: NavLink) => {
    if (link.external) return false;
    if (link.href === '/') return path === '/';
    return [link.href, ...(link.activePaths ?? [])].some(p => path === p || path.startsWith(`${p}/`));
  };

  return (
    <nav className="relative w-full bg-white z-100 border-b border-gray-100 font-sans">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 lg:px-12 py-4">

        {/* LOGO */}
        <div className="relative w-32 h-12 md:w-40 md:h-14">
          <Link href="/">
            <Image
              src="/images/Logo.svg"
              alt="Bati Profils"
              fill
              preload
              className="object-contain"
              sizes="(max-width: 768px) 128px, 160px"
            />
          </Link>
        </div>

        {/* DESKTOP LINKS */}
        <ul className="hidden xl:flex items-center gap-7">
          {Links.map((link) => {
            const active = isActive(link);
            const linkClass = `flex items-center gap-1 text-sm font-bold uppercase tracking-widest transition-colors duration-300 ${active ? 'text-black' : 'text-gray-500 hover:text-black'}`;
            return (
              <li key={link.label} className="relative group">
                {link.external ? (
                  <a href={link.href} className={linkClass}>{link.label}</a>
                ) : (
                  <Link href={link.href} className={linkClass} aria-haspopup={link.children ? 'true' : undefined}>
                    {link.label}
                    {link.children && <ChevronDown size={14} className="transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />}
                  </Link>
                )}
                {active && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#FFCC29]"
                  />
                )}

                {/* DROPDOWN */}
                {link.children && (
                  <div className={`absolute top-full pt-4 hidden group-hover:block group-focus-within:block ${link.grid ? 'left-1/2 -translate-x-1/2' : 'left-0'}`}>
                    <ul className={link.grid ? 'grid grid-cols-3 gap-2 w-[640px] bg-white border-t-4 border-[#FFCC29] shadow-xl p-3' : 'min-w-64 bg-white border-t-4 border-[#FFCC29] shadow-xl py-2'}>
                      {link.children.map((item) => (
                        <li key={item.label}>
                          <SubItem item={item} onNavigate={() => setIsOpen(false)} className={`flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-gray-600 hover:bg-gray-50 hover:text-black transition-colors ${link.grid ? 'px-4 py-4 border border-gray-100' : 'px-5 py-3'}`} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* DESKTOP ACTIONS */}
        <div className="hidden xl:flex items-center gap-4">
          <LanguageToggle />
          <Link href="/contact">
            <button className="bg-[#FFCC29] text-black px-6 py-2.5 rounded-lg border-2 border-black font-black uppercase text-xs tracking-tighter hover:bg-black hover:text-white transition-all">
              {t('nav.getInTouch')}
            </button>
          </Link>
        </div>

        {/* MOBILE INTERFACE: Always shows LanguageToggle right next to the menu icon */}
        <div className="flex xl:hidden items-center gap-4">
          <LanguageToggle />
          <button
            className="text-black p-2"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* MOBILE EXPANDED MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full max-h-[80vh] overflow-y-auto bg-white border-b-4 border-[#FFCC29] shadow-xl xl:hidden z-50"
          >
            <ul className="flex flex-col p-6 gap-6">
              {Links.map((link) => {
                const active = isActive(link);
                const linkClass = `text-xl font-black uppercase tracking-tighter block ${active ? 'text-[#FFCC29]' : 'text-black'}`;
                return (
                  <li key={link.label}>
                    {link.external ? (
                      <a href={link.href} className={linkClass}>{link.label}</a>
                    ) : (
                      <Link href={link.href} className={linkClass} onClick={() => setIsOpen(false)}>{link.label}</Link>
                    )}
                    {link.children && (
                      <ul className="mt-3 ml-1 flex flex-col gap-3 border-l-2 border-[#FFCC29] pl-4">
                        {link.children.map((item) => (
                          <li key={item.label}>
                            <SubItem item={item} onNavigate={() => setIsOpen(false)} className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-600" />
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
              <li className="pt-4 flex gap-4">
                {/* Removed LanguageToggle from here so it isn't duplicated */}
                <Link href="/contact" className="w-full" onClick={() => setIsOpen(false)}>
                  <button className="w-full bg-black text-white py-4 rounded-xl font-bold uppercase tracking-widest text-sm">
                    {t('nav.getInTouch')}
                  </button>
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Nav;
