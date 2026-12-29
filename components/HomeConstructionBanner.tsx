'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import steelFrameWorker from '@/public/images/home-construction/steel-frame-worker.png';
import styles from './HomeConstructionBanner.module.css';

export default function HomeConstructionBanner() {
  const { language } = useLanguage();
  const fr = language === 'fr';

  return (
    <section
      id="home-construction"
      aria-labelledby="construction-title"
      className={styles.section}
    >
      <div aria-hidden="true" className={styles.pattern} />
      <div className={styles.grid}>
        <div className={styles.visual}>
          <Image
            src={steelFrameWorker}
            alt={fr ? 'Un ouvrier assemble les éléments d’une ossature métallique.' : 'A worker assembles the components of a steel-frame structure.'}
            sizes="(min-width: 1200px) 850px, (min-width: 900px) 65vw, 100vw"
            className={styles.image}
          />
        </div>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{fr ? 'LE SAVOIR-FAIRE BATI PROFILS' : 'THE BATI PROFILS APPROACH'}</p>
          <h2 id="construction-title">
            {fr ? 'Vos idées prennent structure.' : 'Giving your vision structure.'}
          </h2>
          <p className={styles.description}>
            {fr
              ? 'Derrière chaque structure, il y a un projet qui compte. Avec nos solutions en acier léger et l’accompagnement de notre équipe, donnez forme à vos espaces, de la conception à la mise en œuvre.'
              : 'Behind every structure is a project that matters. With our light steel solutions and the support of our team, bring your spaces to life, from design through to construction.'}
          </p>
          <Link href="/construction-solutions/" className={styles.link}>
            {fr ? 'Découvrir notre système' : 'Explore our system'}
            <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
