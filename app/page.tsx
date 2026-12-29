import Nav from '@/components/Nav'
import HomeShowcase  from '@/components/HomeShowcase'
import HotProducts from '@/components/HomeProducts';
import HomeContractors from '@/components/HomeContractors'; 
import HomeAbout from '@/components/HomeAbout';
import HomeStats from '@/components/HomeStats';
import HomeChoose from '@/components/HomeChoose';
import HomeConstructionBanner from '@/components/HomeConstructionBanner';
import HomeFeatured from '@/components/HomeFeatured';
import HomeTestimonials from '@/components/HomeTestimonials';
import HomePartnership from '@/components/HomePartnership';
import Footer from '@/components/Footer';
import FloatingWhatsapp from '@/components/FloatingWhatsapp'
export default function Home() {
 
  return (
    <div>
      <Nav />
      <HomeShowcase />
      <HotProducts />
      <HomeContractors />
      <HomeAbout />
      <HomeStats />
      <HomeChoose />
      <HomeConstructionBanner />
      <HomeFeatured />
      <HomeTestimonials />
      <HomePartnership />
      <Footer /> 
      <FloatingWhatsapp />
    </div>
  );
}
