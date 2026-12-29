'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Expand, MapPin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { getProjectCover, getSectorSlug, projectMediaLabels, type Project } from '@/lib/projects';
import { projectSectorPages } from '@/lib/project-sectors';
import ImageViewer from '@/components/media/ImageViewer';
import ProjectCard from './ProjectCard';
import styles from './ProjectDetails.module.css';

export default function ProjectDetails({ project, related }: { project: Project; related: Project[] }) {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const cover = getProjectCover(project);
  const sector = projectSectorPages.find(item => item.sector === project.sector)!;
  const facts = [
    { label: fr ? 'Type de projet' : 'Project type', value: project.type[language] },
    ...(project.location ? [{ label: fr ? 'Localisation' : 'Location', value: project.location[language] }] : []),
    ...(project.mission ? [{ label: fr ? 'Mission' : 'Assignment', value: project.mission[language] }] : []),
    ...(project.client ? [{ label: 'Client', value: project.client }] : []),
    ...(project.status ? [{ label: fr ? 'Statut' : 'Status', value: project.status[language] }] : []),
    ...(project.facts?.map(fact => ({ label: fact.label[language], value: fact.value[language] })) ?? []),
  ];

  return (
    <main className={styles.page} data-project-detail={project.slug}>
      <div className={styles.container}>
        <nav aria-label={fr ? 'Fil d’Ariane' : 'Breadcrumb'} className={styles.breadcrumb}>
          <Link href="/projects">{fr ? 'Projets' : 'Projects'}</Link><span aria-hidden="true">/</span>
          <Link href={`/projects/${getSectorSlug(project.sector)}/`}>{sector.label[language]}</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{project.title[language]}</span>
        </nav>

        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>{sector.label[language]}</p>
            <h1>{project.title[language]}</h1>
            {project.location && <p className={styles.location}><MapPin size={15} aria-hidden="true" />{project.location[language]}</p>}
          </div>
          <p className={styles.summary}>{project.summary[language]}</p>
        </header>

        <figure className={styles.heroFigure}>
          <button type="button" className={styles.heroImage} onClick={() => setActiveImage(project.cover - 1)} aria-label={`${fr ? 'Ouvrir la galerie' : 'Open gallery'} : ${cover.caption[language]}`} data-project-hero>
            <Image src={cover.src} alt={cover.caption[language]} fill preload sizes="(max-width: 767px) 100vw, 1200px" className={styles.heroPhoto} />
            <span className={styles.imageCount}>{String(project.images.length).padStart(2, '0')} {fr ? 'images à explorer' : 'images to explore'}</span>
            <span className={styles.expand}><Expand size={21} aria-hidden="true" /></span>
          </button>
          <figcaption><span>{cover.caption[language]}</span><span>{projectMediaLabels[cover.kind][language]}</span></figcaption>
        </figure>

        <nav aria-label={fr ? 'Dans cette page' : 'On this page'} className={styles.sectionNav}>
          <a href="#project-overview">{fr ? 'Le projet' : 'Overview'}</a>
          <a href="#project-details">{fr ? 'En détail' : 'Details'}</a>
          <a href="#project-gallery">{fr ? 'Galerie' : 'Gallery'} <span>{project.images.length}</span></a>
        </nav>

        <div className={styles.contentLayout}>
          <div className={styles.story}>
            <section id="project-overview" className={styles.storySection}>
              <p className={styles.eyebrow}>{fr ? 'Présentation' : 'Overview'}</p>
              <h2>{fr ? 'Le projet, dans son contexte.' : 'The project, in context.'}</h2>
              {project.overview.map((paragraph, index) => <p key={index} className={styles.paragraph}>{paragraph[language]}</p>)}
            </section>

            <section id="project-details" className={styles.storySection}>
              <p className={styles.eyebrow}>{fr ? 'En détail' : 'In detail'}</p>
              <h2>{project.focusTitle[language]}</h2>
              <div className={styles.focusList}>
                {project.focus.map((item, index) => (
                  <article key={index} className={styles.focusItem}>
                    <span className={styles.focusNumber} aria-hidden="true">0{index + 1}</span>
                    <div><h3>{item.title[language]}</h3><p>{item.description[language]}</p></div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside className={styles.sidebar} aria-label={fr ? 'Fiche du projet' : 'Project information'}>
            <div className={styles.facts}>
              <h2>{fr ? 'Le projet en bref' : 'Project at a glance'}</h2>
              <dl>{facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
              <div className={styles.enquiry}><p>{fr ? 'Un projet à nous présenter ?' : 'Have a project to discuss?'}</p><Link href="/contact">{fr ? 'Parlons de votre projet' : 'Let’s discuss your project'}<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
            </div>
          </aside>
        </div>

        <section id="project-gallery" className={styles.gallery} aria-labelledby="project-gallery-title">
          <header className={styles.galleryHeader}>
            <div><p className={styles.eyebrow}>{fr ? 'Le projet en images' : 'Explore the project'}</p><h2 id="project-gallery-title">{fr ? 'Une galerie, plusieurs regards.' : 'One project, different perspectives.'}</h2></div>
            <p>{fr ? 'Ouvrez une image pour la voir en grand et parcourir la galerie.' : 'Open an image to view it in full and browse the gallery.'}</p>
          </header>
          <div className={styles.photoGrid}>
            {project.images.map((image, index) => (
              <figure key={image.id}>
                <button type="button" className={styles.galleryPhoto} onClick={() => setActiveImage(index)} aria-label={`${fr ? 'Agrandir' : 'Enlarge'} : ${image.caption[language]}`} data-project-image={index}>
                  <Image src={image.thumbnail} alt={image.caption[language]} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className={styles.thumbnail} />
                  <span className={styles.photoIndex} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <span className={styles.photoExpand}><Expand size={18} aria-hidden="true" /></span>
                </button>
                <figcaption><small>{projectMediaLabels[image.kind][language]}</small><span>{image.caption[language]}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className={styles.related} aria-labelledby="related-projects-title">
          <header className={styles.relatedHeader}><h2 id="related-projects-title">{fr ? 'D’autres projets à découvrir.' : 'More projects to explore.'}</h2><Link href="/projects"><ArrowLeft size={16} aria-hidden="true" />{fr ? 'Toutes les références' : 'All projects'}</Link></header>
          <div className={styles.relatedGrid}>{related.map(item => <ProjectCard key={item.slug} project={item} />)}</div>
        </section>
      </div>

      <ImageViewer images={project.images.map(image => ({ id: image.id, src: image.src, thumbnail: image.thumbnail, caption: image.caption[language], kind: projectMediaLabels[image.kind][language] }))} activeIndex={activeImage} onChange={setActiveImage} onClose={() => setActiveImage(null)} title={project.title[language]} language={language} />
    </main>
  );
}
