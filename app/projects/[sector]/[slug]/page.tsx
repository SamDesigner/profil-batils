import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import FloatingWhatsapp from '@/components/FloatingWhatsapp';
import ProjectDetails from '@/components/projects/ProjectDetails';
import { projects, getProjectCover, getProjectHref, getRelatedProjects, getSectorSlug } from '@/lib/projects';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(project => ({ sector: getSectorSlug(project.sector), slug: project.slug }));
}

type Props = { params: Promise<{ sector: string; slug: string }> };

function findProject(sector: string, slug: string) {
  return projects.find(project => project.slug === slug && getSectorSlug(project.sector) === sector);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sector, slug } = await params;
  const project = findProject(sector, slug);
  if (!project) return {};
  return {
    title: project.title.fr,
    description: project.summary.fr,
    alternates: { canonical: getProjectHref(project) },
    openGraph: {
      title: `${project.title.fr} | BATI PROFIL`,
      description: project.summary.fr,
      images: [{ url: getProjectCover(project).src, alt: getProjectCover(project).caption.fr }],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { sector, slug } = await params;
  const project = findProject(sector, slug);
  if (!project) notFound();
  return (
    <>
      <Nav />
      <ProjectDetails project={project} related={getRelatedProjects(project)} />
      <Footer />
      <FloatingWhatsapp />
    </>
  );
}
