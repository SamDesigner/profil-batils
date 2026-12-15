'use client';
import { Download } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { catalogueFiles } from '@/lib/catalogue';
export default function CatalogueDownload({ className = '', onClick }: { className?: string; onClick?: () => void }) {
  const { language } = useLanguage();
  return <a href={catalogueFiles[language]} download={`BATI-PROFIL-Catalogue-${language.toUpperCase()}.pdf`} onClick={onClick}
    className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#FFCC29] px-4 py-3 text-sm font-bold text-black transition-colors hover:bg-yellow-300 ${className}`}>
    <Download size={18} aria-hidden="true" />{language === 'fr' ? 'Télécharger le catalogue' : 'Download catalogue'}
  </a>;
}
