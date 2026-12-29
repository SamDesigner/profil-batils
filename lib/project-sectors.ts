export const projectSectorPages = [
  { slug: 'residential', sector: 'Residential', label: { en: 'Residential', fr: 'Résidentiel' } },
  { slug: 'commercial', sector: 'Commercial', label: { en: 'Commercial', fr: 'Commercial' } },
  { slug: 'industrial', sector: 'Industrial', label: { en: 'Industrial', fr: 'Industriel' } },
  { slug: 'infrastructure', sector: 'Infrastructure', label: { en: 'Infrastructure', fr: 'Infrastructure' } },
  { slug: 'education', sector: 'Education', label: { en: 'Education', fr: 'Éducation' } },
  { slug: 'architecture', sector: 'Architecture', label: { en: 'Architecture', fr: 'Architecture' } },
] as const;

export type ProjectSector = (typeof projectSectorPages)[number]['sector'];
