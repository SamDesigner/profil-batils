"use client";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";
import catalogueIcon from '@/public/images/footCatalogue.svg'
export default function UnifiedFooter() {
    const { t, language } = useLanguage();
    const phoneNumber = "+237640191919";

    const isFrench = language === "fr";
    const fileUrl = isFrench
        ? "/documents/baten/FN_catalogue.pdf"
        : "/documents/baten/EN_catalogue.pdf";

    const fileName = isFrench
        ? "Catalogue_Entreprise_Bati_Profils.pdf"
        : "Bati_Profils_Corporate_Catalogue.pdf";



    return (
        <footer className="relative w-full overflow-hidden">
            {/* 1. SHARED BACKGROUND IMAGE */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/HomeBg.png"
                    alt="Bati Profils Industrial Background"
                    fill
                    className="object-cover grayscale brightness-[0.35]"
                    priority
                />
            </div>

            {/* 2. CTA SECTION (Yellow Overlay) */}
            {/* Removed fixed height h-125 to prevent mobile cutoff, used min-h instead */}
            <div className="relative z-10 bg-[#FFCC29]/70 backdrop-blur-[2px] py-16 md:py-24 px-6 md:px-12 border-t-8 border-white min-h-fit md:h-125 flex items-center">
                <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-10 md:gap-12">

                    {/* Logo Branding */}
                    <div className="flex shrink-0">
                        <img
                            src="/images/footerLogo.svg"
                            alt="Bati Profils"
                            className="object-contain h-24 md:h-36 lg:h-[150px]"
                        />
                    </div>

                    {/* Action Text & Buttons */}
                    <div className="max-w-xl text-center md:text-right">
                        <h2 className="text-2xl md:text-4xl font-black text-black uppercase mb-4 leading-tight">
                            {t('footer.cta')}
                        </h2>
                        <p className="text-sm md:text-lg text-black/80 font-medium mb-8">
                            {t('footer.ctaDesc')}
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap justify-center md:justify-end gap-4">
                            <a href={fileUrl}
                                download={fileName} >
                                <button className="flex items-center justify-center gap-3 bg-[#333333] cursor-pointer text-white px-6 py-4 rounded-xl hover:bg-black transition-all font-bold shadow-md text-sm md:text-base">
                                    {/* <FileText size={20} /> */}
                                    <Image src={catalogueIcon} alt='Catalogue Icon' width={25} height={25} />

                                    {t('footer.downloadCatalogue')}
                                </button>
                            </a>
                            <a href="tel:+237640191919">

                                <button className="flex items-center justify-center gap-3 cursor-pointer bg-[#333333] text-white px-6 py-4 rounded-xl hover:bg-black transition-all font-bold shadow-md text-sm md:text-base">
                                    {t('footer.getInTouch')}
                                    <div className="bg-white rounded-full p-1 text-black">
                                        <Phone size={14} fill="currentColor" />
                                    </div>
                                </button>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. MAIN FOOTER (Dark Gray Overlay) */}
            <div className="relative z-10 bg-[#1A1A1A]/60 backdrop-blur-md pt-20 pb-10 px-6">
                <div className="max-w-7xl mx-auto">
                    {/* Grid arranged for better flow on small/medium screens */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 mb-16">

                        {/* About Us */}
                        <div className="flex flex-col items-center md:items-start text-center md:text-left">
                            <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-6 border-b-2 border-[#FFCC29] pb-2 inline-block text-white">
                                {t('footer.aboutUs')}
                            </h3>
                            <ul className="space-y-4 text-gray-300 text-sm font-medium">
                                <li><Link href="/about" className="hover:text-[#FFCC29] transition-colors">{t('footer.companyProfile')}</Link></li>
                                <li><Link href="/construction-solutions/" className="hover:text-[#FFCC29] transition-colors">{language === 'fr' ? 'Notre système' : 'Our System'}</Link></li>
                                <li><Link href="/production-gallery" className="hover:text-[#FFCC29] transition-colors">{t('gallery.title')}</Link></li>
                                <li><Link href="/resources" className="hover:text-[#FFCC29] transition-colors">{t('footer.certifications')}</Link></li>
                                {/* <li><Link href="#" className="hover:text-[#FFCC29] transition-colors">{t('footer.media')}</Link></li> */}
                            </ul>
                        </div>

                        {/* Products */}
                        <div className="flex flex-col items-center md:items-start text-center md:text-left">
                            <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-6 border-b-2 border-[#FFCC29] pb-2 inline-block text-white">
                                {t('footer.products')}
                            </h3>
                            <ul className="space-y-4 text-gray-300 text-sm font-medium">
                                <li className="hover:text-white cursor-default transition-colors">
                                    <Link href='/products'>UW (48 mm)</Link>
                                </li>
                                <li className="hover:text-white cursor-default transition-colors">
                                    <Link href='/products'>CW (46.5 mm)</Link>
                                </li>
                                <li className="hover:text-white cursor-default transition-colors">
                                    <Link href='/products'>L (25 mm)</Link>
                                </li>
                                <li className="hover:text-white cursor-default transition-colors">
                                    <Link href='/products'>F (47 mm)</Link>
                                </li>
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div className="flex flex-col items-center md:items-start text-center md:text-left">
                            <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-6 border-b-2 border-[#FFCC29] pb-2 inline-block text-white">
                                {t('footer.contact')}
                            </h3>
                            <div className="space-y-5">
                                <div className=" text-gray-300 text-sm group">
                                    <a href={`tel:${phoneNumber}`} className="flex items-center justify-center md:justify-start gap-4">
                                        <div className="bg-white/5 w-fit p-3 rounded-full group-hover:bg-[#FFCC29] group-hover:text-black transition-all">
                                            <Phone size={18} />
                                        </div>
                                        <span className="font-semibold">{t('footer.phone')}</span>
                                    </a>
                                </div>
                                <div className="flex items-center justify-center md:justify-start gap-4 text-gray-300 text-sm group">
                                    <div className="bg-white/5 p-3 rounded-full group-hover:bg-[#FFCC29] group-hover:text-black transition-all">
                                        <Mail size={18} />
                                    </div>
                                    <span className="font-semibold">info@batiprofils.net</span>
                                </div>
                                <div className="flex items-start justify-center md:justify-start gap-4 text-gray-300 text-sm group text-left">
                                    <div className="bg-white/5 p-3 rounded-full shrink-0 group-hover:bg-[#FFCC29] group-hover:text-black transition-all">
                                        <MapPin size={18} />
                                    </div>
                                    <span className="leading-relaxed font-semibold">
                                        Rue prince de Galles Akwa,<br />
                                        Douala - Cameroun
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Copyright Bar - Cleanly arranged */}
                    <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-8 text-[10px] md:text-[11px] uppercase tracking-[0.15em] text-gray-400 font-bold">
                        <p className="order-2 md:order-1">©2026 copyright: Bati Profils Ltd.</p>

                        <div className="order-1 md:order-2 transform hover:scale-110 transition-transform duration-300">
                            <Image src="/images/FooterCircle.png" alt="icon" width={60} height={60} className="opacity-80 hover:opacity-100" />
                        </div>

                        <div className="flex gap-6 order-3">
                            <a href="#" className="hover:text-[#FFCC29] transition-colors">Privacy Policy</a>
                            <span className="text-white/20">|</span>
                            <a href="#" className="hover:text-[#FFCC29] transition-colors">Terms & Conditions</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
