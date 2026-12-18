import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import ResourcesPage from '@/components/resources/ResourcesPage'
import Footer from '@/components/Footer'
import FloatingWhatsApp from '@/components/FloatingWhatsapp'
import { resourceCategoryPages } from '@/lib/resource-categories'

export const dynamicParams = false

export function generateStaticParams() {
  return resourceCategoryPages.map(({ slug }) => ({ category: slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params
  const page = resourceCategoryPages.find(p => p.slug === category)
  return page ? { title: page.label.fr } : {}
}

export default async function ResourceCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  const page = resourceCategoryPages.find(p => p.slug === category)
  if (!page) notFound()
  return (
    <div>
      <Nav />
      <ResourcesPage initialCategory={page.category} />
      <FloatingWhatsApp />
      <Footer />
    </div>
  )
}
