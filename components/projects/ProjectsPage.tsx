'use client';

import { useState } from 'react';
import { FolderOpen, Search } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { projects, projectMatchesSector } from '@/lib/projects';
import { projectSectorPages } from '@/lib/project-sectors';
import ProjectCard from './ProjectCard';
import styles from './ProjectsPage.module.css';

const normalise = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export default function ProjectsPage({ initialFilter = 'All' }: { initialFilter?: string }) {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const [activeFilter, setActiveFilter] = useState(initialFilter);
  const [search, setSearch] = useState('');
  const query = normalise(search);
  const filteredProjects = projects.filter(project => {
    const searchable = [project.title.fr, project.title.en, project.location?.fr, project.location?.en, project.type.fr, project.type.en, project.client].filter(Boolean).join(' ');
    return (activeFilter === 'All' || projectMatchesSector(project, activeFilter)) && normalise(searchable).includes(query);
  });

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>{fr ? 'Réalisations & études' : 'Projects & design studies'}</p>
            <h1>{fr ? 'Nos projets.' : 'Our projects.'}<span>{fr ? 'Des références à explorer.' : 'References to explore.'}</span></h1>
          </div>
          <div className={styles.introduction}>
            <p>{fr ? 'Des bâtiments et des missions d’ingénierie, présentés à travers des images de chantier, des aménagements et des documents de conception.' : 'Buildings and engineering assignments, explored through site photographs, interior spaces and design material.'}</p>
            <p>{fr ? 'Parcourez les espaces, les missions et les partis pris architecturaux de chaque référence.' : 'Explore the spaces, assignments and architectural ideas behind each reference.'}</p>
          </div>
        </header>

        <div className={styles.tools}>
          <div className={styles.searchRow}>
            <p className={styles.result} role="status">{filteredProjects.length} {fr ? (filteredProjects.length === 1 ? 'projet à découvrir' : 'projets à découvrir') : (filteredProjects.length === 1 ? 'project to explore' : 'projects to explore')}</p>
            <label className={styles.search}>
              <Search size={17} aria-hidden="true" />
              <span className="sr-only">{fr ? 'Rechercher un projet' : 'Search projects'}</span>
              <input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder={fr ? 'Un projet, un lieu, un client…' : 'A project, a location, a client…'} aria-controls="projects-grid" />
            </label>
          </div>
          <div className={styles.filters} role="group" aria-label={fr ? 'Filtrer les projets par secteur' : 'Filter projects by sector'}>
            <button type="button" onClick={() => setActiveFilter('All')} aria-pressed={activeFilter === 'All'} aria-controls="projects-grid" data-project-filter="All">{fr ? 'Tous les projets' : 'All projects'}<span>{projects.length}</span></button>
            {projectSectorPages.map(sector => (
              <button key={sector.sector} type="button" onClick={() => setActiveFilter(sector.sector)} aria-pressed={activeFilter === sector.sector} aria-controls="projects-grid" data-project-filter={sector.sector}>
                {sector.label[language]}<span>{projects.filter(project => projectMatchesSector(project, sector.sector)).length}</span>
              </button>
            ))}
          </div>
        </div>

        <section id="projects-grid" aria-label={fr ? 'Liste des projets' : 'Project collection'}>
          {filteredProjects.length > 0 ? (
            <div className={styles.grid}>{filteredProjects.map(project => <ProjectCard key={project.slug} project={project} />)}</div>
          ) : (
            <div className={styles.empty}>
              <FolderOpen size={38} strokeWidth={1.3} aria-hidden="true" />
              <h2>{fr ? 'Aucun projet ne correspond à votre recherche.' : 'No projects match your search.'}</h2>
              <p>{fr ? 'Essayez un autre mot-clé ou explorez l’ensemble des références.' : 'Try another keyword or explore the complete collection.'}</p>
              <button type="button" onClick={() => { setActiveFilter('All'); setSearch(''); }}>{fr ? 'Voir tous les projets' : 'View all projects'}</button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
