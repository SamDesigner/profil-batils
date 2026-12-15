import React from 'react'
import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import PageContent from '@/components/products/PageContent'
import Footer from '@/components/Footer'
import FloatingWhatsApp from '@/components/FloatingWhatsapp'
export const metadata: Metadata = { title: 'Matériaux de construction', description: 'Plâtres, BA13 standard et hydrofuge, rails et profilés métalliques BATI PROFIL.', alternates: { canonical: '/products/' } };
const page = () => {
  return (
    <div>
      <Nav />
      <PageContent />
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default page
