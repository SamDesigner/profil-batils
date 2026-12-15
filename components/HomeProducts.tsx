'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { products } from '@/lib/catalogue';
export default function HomeProducts() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
    <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-sm font-bold uppercase tracking-widest text-gray-500">{fr ? 'Matériaux de construction' : 'Construction Materials'}</p><h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">{fr ? 'Vos essentiels de chantier.' : 'Your building essentials.'}</h2></div><Link href="/products" className="font-bold underline underline-offset-4">{fr ? 'Voir tous les produits' : 'View all products'} →</Link></div>
    <div className="mt-10 grid gap-6 md:grid-cols-3">
      {products.slice(0, 3).map(product => <Link key={product.id} href={`/products#${product.id}`} className="overflow-hidden rounded-xl border border-gray-200 transition hover:border-gray-500">
        <div className="relative aspect-[3/2] bg-[#f6f5f0]"><Image src={product.image} alt={product.name[language]} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-contain" /><span className="absolute bottom-3 right-3 rounded bg-white/90 px-2 py-1 text-xs text-gray-600">{fr ? 'Illustration du produit' : 'Product illustration'}</span></div>
        <div className="p-6"><h3 className="text-xl font-bold">{product.name[language]}</h3><p className="mt-3 text-sm leading-7 text-gray-600">{product.description[language]}</p><span className="mt-6 inline-block text-sm font-bold">{fr ? 'Découvrir le produit' : 'Explore product'} →</span></div>
      </Link>)}
    </div>
  </section>;
}
