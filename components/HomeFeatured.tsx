'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { projects } from '@/lib/projects';
import ProjectCard from './projects/ProjectCard';
import styles from './projects/ProjectsPage.module.css';

export default function FeaturedProjects() {
  const { language } = useLanguage();
  const fr = language === 'fr';

  return (
    <section className={styles.featured} aria-labelledby="featured-projects-title">
      <div className={styles.featuredContainer}>
        <header className={styles.featuredHeader}>
          <div>
            <p className={styles.eyebrow}>{fr ? 'Nos projets' : 'Our projects'}</p>
            <h2 id="featured-projects-title">{fr ? 'Des projets à découvrir, dans leurs détails.' : 'Projects worth exploring, down to the details.'}</h2>
          </div>
          <Link href="/projects">{fr ? 'Toutes les références' : 'All projects'}<ArrowUpRight size={18} aria-hidden="true" /></Link>
        </header>
        <div className={styles.featuredGrid}>
          {projects.filter(project => project.featured).map(project => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </div>
    </section>
  );
}
