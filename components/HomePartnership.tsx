'use client';

import Image from 'next/image';
import { ArrowUpRight, Globe2, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import iabocLogo from '@/public/images/laboc.svg';
import cdmLogo from '@/public/images/partners/cdm.png';
import ccsLogo from '@/public/images/partners/ccs.png';
import styles from './HomePartnership.module.css';

const featuredPartners = [
  {
    id: 'iaboc',
    name: 'IABOC',
    logo: iabocLogo,
    logoWidth: 170,
    color: '#ffffff',
    href: 'https://iaboc.org',
    website: true,
  },
  {
    id: 'cdm',
    name: 'Concept, Design & Material',
    logo: cdmLogo,
    logoWidth: 236,
    color: '#12453c',
    href: 'https://conceptdesignmaterial.com',
    website: true,
  },
  {
    id: 'ccs',
    name: 'Carthago Consulting & Services',
    logo: ccsLogo,
    logoWidth: 240,
    color: '#011d44',
    href: 'mailto:carthago.consulting.services@gmail.com',
    website: false,
  },
];

const otherPartners = [
  { name: 'Emir Cavus', logo: '/images/emir.svg' },
  { name: 'SID', logo: '/images/sid.svg' },
  { name: 'Vision Steel', logo: '/images/vision.svg' },
];

export default function OurPartners() {
  const { t } = useLanguage();

  return (
    <section id="partners" aria-labelledby="partners-heading" className={styles.section}>
      <div className={styles.pattern} aria-hidden="true" />
      <div className={styles.container}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>{t('partners.title')}</p>
            <h2 id="partners-heading" className={styles.heading}>
              {t('partners.heading')}
              <span>{t('partners.headingAccent')}</span>
            </h2>
          </div>
          <p className={styles.introduction}>{t('partners.description')}</p>
        </header>

        <div className={styles.cards}>
          {featuredPartners.map((partner, index) => {
            const ContactIcon = partner.website ? Globe2 : Mail;

            return (
              <article key={partner.id} className={styles.card} aria-labelledby={`partner-${partner.id}`}>
                <div className={`${styles.logoPanel} ${partner.id === 'iaboc' ? styles.lightLogoPanel : ''}`} style={{ backgroundColor: partner.color }}>
                  <span className={styles.cardNumber} aria-hidden="true">0{index + 1}</span>
                  <Image
                    src={partner.logo}
                    alt=""
                    className={styles.featuredLogo}
                    style={{ width: partner.logoWidth, height: 'auto' }}
                  />
                </div>
                <div className={styles.cardBody}>
                  <p className={styles.category}>
                    <span aria-hidden="true" />
                    {t(`partners.${partner.id}.category`)}
                  </p>
                  <h3 id={`partner-${partner.id}`} className={styles.partnerName}>{partner.name}</h3>
                  <p className={styles.description}>{t(`partners.${partner.id}.description`)}</p>
                  <p className={styles.location}>
                    <MapPin size={15} strokeWidth={1.6} aria-hidden="true" />
                    {t(`partners.${partner.id}.location`)}
                  </p>
                  <a
                    className={styles.partnerLink}
                    href={partner.href}
                    target={partner.website ? '_blank' : undefined}
                    rel={partner.website ? 'noopener noreferrer' : undefined}
                    aria-label={`${t(partner.website ? 'partners.visitWebsite' : 'partners.contact')} — ${partner.name}`}
                  >
                    <ContactIcon size={16} strokeWidth={1.7} aria-hidden="true" />
                    <span>{t(partner.website ? 'partners.visitWebsite' : 'partners.contact')}</span>
                    <ArrowUpRight className={styles.linkArrow} size={19} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className={styles.otherPartners}>
          <p className={styles.otherLabel}>{t('partners.alsoAlongside')}</p>
          <ul className={styles.logoList}>
            {otherPartners.map((partner) => (
              <li key={partner.name} className={styles.logoItem}>
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={140}
                  height={84}
                  className={styles.otherLogo}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
