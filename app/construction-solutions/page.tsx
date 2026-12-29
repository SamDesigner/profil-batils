import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import FloatingWhatsapp from '@/components/FloatingWhatsapp';
import OurSystemPage from '@/components/OurSystemPage';
export const metadata: Metadata = { title: 'Notre système | Solutions de construction', description: 'Découvrez le système de construction métallique BATI PROFILS : étapes d’assemblage, précision en usine et économies potentielles pour vos projets résidentiels et industriels.', alternates: { canonical: '/construction-solutions/' } };
export default function Page() { return <><Nav /><OurSystemPage /><Footer /><FloatingWhatsapp /></>; }
