'use client';

import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

const statistics = [
  { key: 'experience', value: '20+', icon: 'experience' },
  { key: 'professionals', value: '100+', icon: 'professionals' },
  { key: 'network', icon: 'network' },
  { key: 'projects', value: '360°', icon: 'projects' },
];

export default function HomeStats() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="home-stats-title"
      className="relative isolate overflow-hidden bg-[#ffd426] px-4 py-20 text-black sm:px-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/images/home-stats/background.png')] bg-cover bg-center mix-blend-multiply"
      />
      <h2
        id="home-stats-title"
        className="mx-auto mb-12 max-w-6xl text-center text-xl font-bold uppercase tracking-wide text-black sm:text-2xl"
      >
        {t('stats.title')}
      </h2>
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-x-6">
        {statistics.map((stat) => (
          <div key={stat.key} className="flex min-w-0 flex-col items-center text-center">
            <Image
              src={`/images/home-stats/${stat.icon}.png`}
              alt=""
              width={44}
              height={44}
              className={`mb-3 h-11 w-11 object-contain ${stat.key === 'projects' ? '-rotate-60' : ''}`}
            />
            <dt className="order-2 whitespace-pre-line text-xs leading-[18px] font-normal uppercase">
              {t(`stats.${stat.key}.label`)}
            </dt>
            <dd className={`flex h-10 items-center justify-center font-medium ${stat.key === 'network' ? 'text-2xl uppercase' : 'text-[32px]'}`}>
              {stat.value ?? t('stats.network.value')}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
