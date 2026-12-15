import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import FloatingWhatsapp from '@/components/FloatingWhatsapp';
import DivisionPage from '@/components/DivisionPage';
export const metadata: Metadata = { title: 'Solutions de construction', description: 'BATI PROFIL : construction résidentielle et industrielle. Présentez votre projet de maison, atelier ou bâtiment industriel.', alternates: { canonical: '/construction-solutions/' } };
export default function Page() { return <><Nav /><DivisionPage division="construction" /><Footer /><FloatingWhatsapp /></>; }
