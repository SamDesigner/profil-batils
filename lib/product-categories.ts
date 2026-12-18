// Product categories that have their own page at /products/<slug>/ and a navbar entry.
// `category` must match a category used in components/products/PageContent.tsx.
export const productCategoryPages = [
  { slug: 'partition-systems', category: 'Partition', label: { en: 'Partition systems', fr: 'Systèmes de cloisons' } },
  { slug: 'ceiling-systems', category: 'Ceiling', label: { en: 'Ceiling systems', fr: 'Systèmes de plafonds' } },
  { slug: 'plasterboard', category: 'Plasterboards', label: { en: 'Plasterboard', fr: 'Plaques de plâtre' } },
  { slug: 'plasters-finishing-compounds', category: 'PlastersFinishing', label: { en: 'Plasters & Finishing Compounds', fr: 'Plâtres et enduits de finition' } },
  { slug: 'rigips-plasters', category: 'RigipsPlasters', label: { en: 'RIGIPS plasters', fr: 'Plâtres RIGIPS' } },
] as const;
