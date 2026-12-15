import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import BatiIrrigPage from '@/components/irrig/BatiIrrigPage';
export const metadata: Metadata = { title: 'BATI IRRIG — Produits & équipements', description: 'Produits et équipements d’irrigation : contactez BATI IRRIG pour les références et caractéristiques adaptées à votre projet.', alternates: { canonical: '/bati-irrig/products/' } };
export default function Page() { return <><Nav /><BatiIrrigPage view="products" /><Footer /></>; }
