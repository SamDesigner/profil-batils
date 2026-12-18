'use client';
import Link from 'next/link';
import { Building2, Factory, Droplets, MapPin, Waves, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import Divisions from './Divisions';
export default function DivisionPage({ division }: { division: 'construction' | 'irrigation' }) {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const irrigation = division === 'irrigation';
  const content = irrigation ? {
    eyebrow: 'BATI PROFIL / 03',
    title: 'BATI IRRIG',
    subtitle: fr ? 'L’eau au service de vos projets.' : 'Water for your growing projects.',
    description: fr ? 'Des solutions d’irrigation pensées à partir de votre terrain et de vos besoins en eau. Présentez votre projet à BATI IRRIG pour définir une approche adaptée.' : 'Irrigation solutions that start with your land and water requirements. Share your project with BATI IRRIG to discuss a suitable approach.',
    cards: [
      { icon: MapPin, title: fr ? 'Votre terrain' : 'Your land', text: fr ? 'Surface à irriguer, configuration des parcelles et type de cultures ou d’espaces verts : ces informations orientent le choix de votre solution.' : 'The area to irrigate, plot layout, and type of crops or green spaces help guide the choice of solution.' },
      { icon: Waves, title: fr ? 'Votre ressource en eau' : 'Your water source', text: fr ? 'Indiquez la source d’eau disponible, sa distance et les informations connues sur le débit et la pression pour préparer l’étude de votre besoin.' : 'Tell us about the available water source, its distance, and any known flow and pressure information to help assess your requirements.' },
      { icon: Droplets, title: fr ? 'Vos besoins d’irrigation' : 'Your irrigation needs', text: fr ? 'Précisez les zones à desservir et votre mode d’arrosage actuel. Échangeons sur la répartition de l’eau et les contraintes d’utilisation.' : 'Describe the areas to serve and your current watering method. Discuss water distribution and day-to-day operating requirements with our team.' },
    ],
    cta: fr ? 'Parlons de votre projet d’irrigation' : 'Discuss your irrigation project',
    brief: fr ? 'Préparez la localisation, la surface, le type de culture et les informations sur votre source d’eau.' : 'Have your location, site area, crop type and water-source information ready.',
  } : {
    eyebrow: 'BATI PROFIL / 02',
    title: fr ? 'Solutions de construction' : 'Construction Solutions',
    subtitle: fr ? 'Des lieux pour vivre. Des espaces pour produire.' : 'Spaces to live. Places to work.',
    description: fr ? 'Construction résidentielle et industrielle : échangeons sur votre bâtiment, ses usages et les contraintes du chantier pour définir votre projet.' : 'Residential and industrial construction: discuss your building, its uses and site constraints with us to define your project.',
    cards: [
      { id: 'residential', icon: Building2, title: fr ? 'Construction résidentielle' : 'Residential construction', text: fr ? 'Maisons et bâtiments d’habitation : présentez vos plans, vos besoins d’aménagement et les finitions souhaitées. Nous vous invitons à définir le périmètre de votre projet avec notre équipe.' : 'Homes and residential buildings: share your plans, layout requirements and intended finishes. Define your project scope with our team.' },
      { id: 'industrial', icon: Factory, title: fr ? 'Construction industrielle' : 'Industrial construction', text: fr ? 'Ateliers, entrepôts et bâtiments d’activité : précisez les surfaces, les usages, les accès et les contraintes d’exploitation afin de préparer les échanges sur votre projet.' : 'Workshops, warehouses and operational buildings: outline floor areas, uses, access and operating constraints to begin the project discussion.' },
    ],
    cta: fr ? 'Parlons de votre projet de construction' : 'Discuss your construction project',
    brief: fr ? 'Partagez la localisation du chantier, vos plans, les surfaces et votre calendrier prévisionnel.' : 'Share your site location, plans, floor areas and intended schedule.',
  };
  return <main>
    <section className={`px-6 py-16 text-white md:py-24 ${irrigation ? 'bg-[#204c3c]' : 'bg-[#222622]'}`}>
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold tracking-widest text-[#FFCC29]">{content.eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight md:text-6xl">{content.title}</h1>
        <p className="mt-6 text-2xl font-medium">{content.subtitle}</p>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">{content.description}</p>
        <Link href="/contact" className="mt-8 inline-flex min-h-11 items-center gap-3 rounded-lg bg-[#FFCC29] px-6 py-4 font-bold text-black">{fr ? 'Présenter mon projet' : 'Tell us about your project'}<ArrowUpRight size={20} /></Link>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-6 py-16">
      <h2 className="mb-8 text-3xl font-bold">{irrigation ? (fr ? 'Une solution adaptée à votre terrain' : 'A solution suited to your site') : (fr ? 'Deux domaines de construction' : 'Two areas of construction')}</h2>
      <div className={`grid gap-6 ${irrigation ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
        {content.cards.map(card => <article key={card.title} id={'id' in card ? card.id : undefined} className="scroll-mt-6 rounded-xl border border-gray-200 p-8"><card.icon size={32} className={irrigation ? 'text-[#357258]' : 'text-gray-600'} /><h3 className="mt-6 text-2xl font-bold">{card.title}</h3><p className="mt-4 leading-8 text-gray-600">{card.text}</p></article>)}
      </div>
      <div className="mt-12 rounded-xl bg-[#f6f5f0] p-8 md:p-12"><h2 className="text-2xl font-bold">{content.cta}</h2><p className="mt-4 leading-7 text-gray-600">{content.brief}</p><Link href="/contact" className="mt-6 inline-block font-bold underline underline-offset-4">{fr ? 'Contacter notre équipe' : 'Contact our team'} →</Link></div>
    </section>
    <Divisions />
  </main>;
}
