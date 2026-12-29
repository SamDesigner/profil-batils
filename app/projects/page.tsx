import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import ProjectsPage from '@/components/projects/ProjectsPage'

export const metadata: Metadata = {
  title: 'Nos projets',
  description: 'Découvrez les projets et missions présentés par BATI PROFIL : villas, bâtiments administratifs, école de management, architecture et études de génie civil.',
  alternates: { canonical: '/projects/' },
}

const page = () => {
  return (
    <div>
      <Nav />
      <ProjectsPage />
      <Footer />
    </div>
  )
}

export default page
