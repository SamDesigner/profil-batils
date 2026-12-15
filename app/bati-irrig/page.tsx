import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import FloatingWhatsapp from '@/components/FloatingWhatsapp';
import BatiIrrigPage from '@/components/irrig/BatiIrrigPage';
export const metadata: Metadata = { title: 'BATI IRRIG — Irrigation', description: 'BATI IRRIG : solutions d’irrigation adaptées à votre terrain, votre ressource en eau et vos besoins.', alternates: { canonical: '/bati-irrig/' } };
export default function Page() { return <><Nav /><BatiIrrigPage /><Footer /><FloatingWhatsapp /></>; }
