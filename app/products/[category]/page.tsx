import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import PageContent from '@/components/products/PageContent'
import Footer from '@/components/Footer'
import FloatingWhatsApp from '@/components/FloatingWhatsapp'
import { productCategoryPages } from '@/lib/product-categories'

export const dynamicParams = false

export function generateStaticParams() {
  return productCategoryPages.map(({ slug }) => ({ category: slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params
  const page = productCategoryPages.find(p => p.slug === category)
  return page ? { title: page.label.fr } : {}
}

export default async function ProductCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  const page = productCategoryPages.find(p => p.slug === category)
  if (!page) notFound()
  return (
    <div>
      <Nav />
      <PageContent initialCategory={page.category} />
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
