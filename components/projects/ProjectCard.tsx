'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Building2, MapPin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { getProjectCover, getProjectHref, type Project } from '@/lib/projects';
import { projectSectorPages } from '@/lib/project-sectors';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project }: { project: Project }) {
  const { language } = useLanguage();
  const cover = getProjectCover(project);
  const fr = language === 'fr';
  const sector = projectSectorPages.find(item => item.sector === project.sector)!;
  const MetaIcon = project.location ? MapPin : Building2;

  return (
    <article className={styles.card} data-project={project.slug}>
      <Link href={getProjectHref(project)} className={styles.link} aria-label={`${fr ? 'Découvrir' : 'Explore'} : ${project.title[language]}`}>
        <div className={styles.image}>
          <Image src={cover.thumbnail} alt={cover.caption[language]} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className={styles.cover} />
          <span className={styles.type}>{project.type[language]}</span>
          {cover.kind !== 'photo' && <span className={styles.mediaKind}>{cover.kind === 'plan' ? (fr ? 'Plan de conception' : 'Design plan') : (fr ? 'Perspective 3D' : '3D visualisation')}</span>}
        </div>
        <div className={styles.body}>
          <p className={styles.location}><MetaIcon size={13} aria-hidden="true" />{project.location?.[language] ?? sector.label[language]}</p>
          <h3>{project.title[language]}</h3>
          <p className={styles.summary}>{project.summary[language]}</p>
          <span className={styles.action}>{fr ? 'Découvrir le projet' : 'Explore the project'}<ArrowUpRight size={19} aria-hidden="true" /></span>
        </div>
      </Link>
    </article>
  );
}
