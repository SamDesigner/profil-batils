'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Building2, Factory } from 'lucide-react';
import ConstructionProcess from './ConstructionProcess';
import { useLanguage } from '@/context/LanguageContext';
import steelFrameWorker from '@/public/images/home-construction/steel-frame-worker.png';
import styles from './OurSystemPage.module.css';

export default function OurSystemPage() {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const stages = fr ? [
    { title: 'Dalle de fondation', timing: 'Avant l’assemblage', text: 'La dalle est préparée sur le chantier avant l’arrivée de l’ossature. Elle constitue le point de départ de l’assemblage du bâtiment.' },
    { title: 'Ossature métallique', timing: 'Jour 1', text: 'Les éléments de l’ossature sont assemblés pour donner au bâtiment sa forme et sa structure. Les pièces sont fabriquées aux dimensions prévues pour le projet.' },
    { title: 'Enveloppe fermée', timing: '1 à 2 jours d’assemblage', text: 'Les murs, la structure de toiture et les fenêtres sont assemblés. Le bâtiment prend forme, prêt pour les finitions.' },
    { title: 'Maison terminée', timing: 'Jour 3 ou 4', text: 'Les finitions et la remise du bâtiment viennent achever la séquence présentée pour une maison de plain-pied de 100 m², une fois la dalle prête.' },
  ] : [
    { title: 'Foundation slab', timing: 'Before assembly', text: 'The slab is prepared on site before the steel frame arrives. It provides the starting point for assembling the building.' },
    { title: 'Steel frame', timing: 'Day 1', text: 'The frame components are assembled to give the building its shape and structure. Parts are manufactured to the dimensions specified for the project.' },
    { title: 'Closed shell', timing: '1–2 days of assembly', text: 'The walls, roof structure and windows are assembled. The building takes shape, ready for the finishing stage.' },
    { title: 'Finished home', timing: 'Day 3 or 4', text: 'Finishing and handover complete the sequence illustrated for a 100 m² single-storey home, once the foundation slab is ready.' },
  ];
  const benefits = fr ? [
    { title: 'Moins de béton', text: 'Le béton est principalement utilisé pour la dalle de fondation.' },
    { title: 'Des fondations adaptées', text: 'Les fondations et les caractéristiques de performance sont adaptées aux exigences de chaque projet.' },
    { title: 'Un chantier plus court', text: 'Moins de semaines sur site peuvent réduire les coûts de main-d’œuvre.' },
    { title: 'La précision en usine', text: 'Les pièces sont fabriquées à la bonne dimension pour limiter les déchets et les reprises.' },
    { title: 'Moins d’engins', text: 'L’assemblage nécessite peu d’équipements lourds sur le chantier.' },
  ] : [
    { title: 'Less concrete', text: 'Concrete is needed primarily for the foundation slab.' },
    { title: 'Foundations suited to the project', text: 'Foundations and performance characteristics are adapted to the requirements of each project.' },
    { title: 'Shorter build time', text: 'Fewer weeks on site can reduce labour costs.' },
    { title: 'Factory precision', text: 'Parts are cut to size, helping reduce material waste and rework.' },
    { title: 'Fewer machines', text: 'Assembly needs very little heavy equipment on site.' },
  ];
  const applications = [
    { id: 'residential', Icon: Building2, title: fr ? 'Construction résidentielle' : 'Residential construction', text: fr ? 'Maisons et bâtiments d’habitation : partagez vos plans, vos besoins d’aménagement et les finitions souhaitées pour définir votre projet avec notre équipe.' : 'Homes and residential buildings: share your plans, layout requirements and intended finishes to define your project with our team.', href: '/projects/residential/' },
    { id: 'industrial', Icon: Factory, title: fr ? 'Construction industrielle' : 'Industrial construction', text: fr ? 'Ateliers, entrepôts et bâtiments d’activité : précisez les surfaces, les usages, les accès et les contraintes d’exploitation pour préparer votre projet.' : 'Workshops, warehouses and operational buildings: outline floor areas, uses, access and operating constraints to begin your project.', href: '/projects/industrial/' },
  ];

  return (
    <main className={styles.page}>
      <section id="our-system" className={styles.hero} aria-labelledby="system-title">
        <div className={styles.container}>
          <nav aria-label={fr ? 'Fil d’Ariane' : 'Breadcrumb'} className={styles.breadcrumb}>
            <Link href="/">{fr ? 'Accueil' : 'Home'}</Link><span aria-hidden="true">/</span>
            <span>{fr ? 'Solutions de construction' : 'Construction solutions'}</span>
          </nav>
          <div className={styles.heroGrid}>
            <div className={styles.heroVisual}>
              <span className={styles.imageLabel}>{fr ? 'PENSÉ POUR PRENDRE FORME.' : 'DESIGNED TO TAKE SHAPE.'}</span>
              <Image src={steelFrameWorker} alt={fr ? 'Assemblage d’une ossature métallique par un ouvrier.' : 'A worker assembling a steel-frame structure.'} sizes="(min-width: 1200px) 700px, (min-width: 900px) 55vw, 100vw" className={styles.heroImage} loading="eager" />
            </div>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>BATI PROFILS · {fr ? 'LA CONSTRUCTION EN ACIER' : 'BUILDING WITH STEEL'}</p>
              <h1 id="system-title">{fr ? 'Notre système.' : 'Our system.'}</h1>
              <p className={styles.heroLead}>{fr ? 'De la précision en usine à la vie sur chantier.' : 'From factory precision to life on site.'}</p>
              <p className={styles.heroDescription}>{fr ? 'Notre système de construction métallique associe ingénierie de précision, assemblage efficace et maîtrise des coûts. Une approche pensée pour construire durablement, en limitant les délais et les déchets.' : 'Our steel construction system combines precision engineering, efficient assembly and cost-effective solutions. An approach designed for durable structures, shorter build times and less material waste.'}</p>
              <a href="#how-it-works" className={styles.primaryLink}>{fr ? 'Découvrir les étapes' : 'Explore the process'}<ArrowDown size={18} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className={styles.process} aria-labelledby="process-title">
        <div className={styles.container}>
          <header className={styles.sectionHeader}>
            <div><p className={styles.eyebrow}>{fr ? '01 / LES ÉTAPES' : '01 / THE PROCESS'}</p><h2 id="process-title">{fr ? 'Quatre étapes. Un projet qui avance.' : 'Four stages. One project taking shape.'}</h2></div>
            <p>{fr ? 'De la dalle préparée à la maison terminée : découvrez la séquence d’assemblage.' : 'From the prepared slab to the finished home: explore the assembly sequence.'}</p>
          </header>
          <ConstructionProcess stages={stages} fr={fr} />
          <div id="process-summary" className={styles.speedNote}>
            <p className={styles.figure}>3–4 <span>{fr ? 'jours' : 'days'}</span></p>
            <div><h3>{fr ? 'L’exemple d’une maison de 100 m²' : 'The example of a 100 m² home'}</h3><p>{fr ? 'La séquence du catalogue concerne une maison de plain-pied de 100 m², une fois la dalle de fondation prête. Le calendrier réel est défini selon le projet, les finitions et les conditions du chantier.' : 'The catalogue sequence illustrates a 100 m² single-storey home once the foundation slab is ready. The actual schedule is defined by the project, finishes and site conditions.'}</p></div>
          </div>
        </div>
      </section>

      <section id="system-benefits" className={styles.benefits} aria-labelledby="benefits-title">
        <div className={`${styles.container} ${styles.benefitsGrid}`}>
          <div className={styles.benefitsIntro}>
            <p className={styles.eyebrow}>{fr ? '02 / LES ÉCONOMIES' : '02 / COST EFFICIENCY'}</p>
            <h2 id="benefits-title">{fr ? 'La précision fait la différence.' : 'Precision makes the difference.'}</h2>
            <p className={styles.savingsFigure}>30–40<span>%</span></p>
            <h3>{fr ? 'D’économies potentielles sur le coût de construction' : 'Potential savings on build cost'}</h3>
            <p className={styles.savingsNote}>{fr ? 'Par rapport à une construction traditionnelle en blocs et béton, selon le catalogue. Les économies dépendent du projet, des spécifications et des conditions locales ; elles sont étudiées avec votre devis.' : 'Compared with conventional block-and-concrete construction, as illustrated in the catalogue. Savings depend on the project, specifications and local conditions, and are assessed with your quotation.'}</p>
          </div>
          <ol className={styles.benefitList}>
            {benefits.map((item, index) => <li key={index}><span className={styles.benefitNumber}>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></li>)}
          </ol>
        </div>
      </section>

      <section className={styles.applications} aria-labelledby="applications-title">
        <div className={styles.container}>
          <p className={styles.eyebrow}>{fr ? '03 / VOTRE PROJET' : '03 / YOUR PROJECT'}</p>
          <h2 id="applications-title">{fr ? 'Des lieux pour vivre. Des espaces pour produire.' : 'Spaces to live. Places to work.'}</h2>
          <div className={styles.applicationGrid}>{applications.map(({ id, Icon, title, text, href }) => <article id={id} key={id} className={styles.applicationCard}><Icon size={28} aria-hidden="true" /><h3>{title}</h3><p>{text}</p><Link href={href}>{fr ? 'Découvrir les projets' : 'Explore the projects'}<ArrowUpRight size={18} aria-hidden="true" /></Link></article>)}</div>
          <div className={styles.contact}>
            <div><p className={styles.eyebrow}>{fr ? 'CONSTRUISONS LA SUITE.' : 'LET’S BUILD WHAT’S NEXT.'}</p><h2>{fr ? 'Parlons de votre projet.' : 'Let’s discuss your project.'}</h2><p>{fr ? 'Partagez la localisation du chantier, vos plans, les surfaces et votre calendrier prévisionnel.' : 'Share your site location, plans, floor areas and intended schedule.'}</p></div>
            <Link href="/contact/" className={styles.primaryLink}>{fr ? 'Contacter notre équipe' : 'Discuss your project'}<ArrowUpRight size={20} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
