import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import HomeShowcase from '@/components/HomeShowcase';
import HomeProducts from '@/components/HomeProducts';
import Divisions from '@/components/Divisions';
import Footer from '@/components/Footer';
import FloatingWhatsapp from '@/components/FloatingWhatsapp';
export const metadata: Metadata = { alternates: { canonical: '/' } };
export default function Home() {
  return <><Nav /><main><HomeShowcase /><Divisions /><HomeProducts /></main><Footer /><FloatingWhatsapp /></>;
}
