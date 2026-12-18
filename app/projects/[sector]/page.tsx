import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import ProjectsPage from '@/components/projects/ProjectsPage'
import Footer from '@/components/Footer'
import { projectSectorPages } from '@/lib/project-sectors'

export const dynamicParams = false

export function generateStaticParams() {
  return projectSectorPages.map(({ slug }) => ({ sector: slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ sector: string }> }): Promise<Metadata> {
  const { sector } = await params
  const page = projectSectorPages.find(p => p.slug === sector)
  return page ? { title: `Projets — ${page.label.fr}` } : {}
}

export default async function ProjectSectorPage({ params }: { params: Promise<{ sector: string }> }) {
  const { sector } = await params
  const page = projectSectorPages.find(p => p.slug === sector)
  if (!page) notFound()
  return (
    <div>
      <Nav />
      <ProjectsPage initialFilter={page.sector} />
      <Footer />
    </div>
  )
}
