import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import FloatingWhatsapp from '@/components/FloatingWhatsapp';
import ProductionGallery from '@/components/gallery/ProductionGallery';

export const metadata: Metadata = {
  title: 'Galerie de production',
  description: 'Explorez la galerie de production BATI PROFIL : machines de profilage, assemblage, ossatures métalliques et expédition. Découvrez les images de notre usine à Douala.',
  alternates: { canonical: '/production-gallery/' },
  openGraph: {
    title: 'Galerie de production | BATI PROFIL',
    description: 'Une immersion en images dans la production, du profilage à l’expédition.',
    images: [{ url: '/images/production-gallery/roll-forming-line.png', alt: 'Ligne de production BATI PROFIL' }],
  },
};

export default function ProductionGalleryPage() {
  return (
    <>
      <Nav />
      <ProductionGallery />
      <Footer />
      <FloatingWhatsapp />
    </>
  );
}
