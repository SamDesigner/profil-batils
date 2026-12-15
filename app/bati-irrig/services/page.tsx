import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import BatiIrrigPage from '@/components/irrig/BatiIrrigPage';
export const metadata: Metadata = { title: 'BATI IRRIG — Études, conseil & accompagnement', description: 'Études techniques, conseil et accompagnement de projets agricoles avec les spécialistes BATI IRRIG basés au Cameroun.', alternates: { canonical: '/bati-irrig/services/' } };
export default function Page() { return <><Nav /><BatiIrrigPage view="services" /><Footer /></>; }
