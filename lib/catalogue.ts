export const catalogueFiles = { en: '/documents/bati-profil-catalogue-en.pdf', fr: '/documents/bati-profil-catalogue-fr.pdf' };
export type Localized = { en: string; fr: string };
export type Product = { id: string; category: 'plasters' | 'boards' | 'profiles'; name: Localized; description: Localized; use: Localized; image: string; illustration?: boolean; sheet?: Localized };
export const categories: Record<string, Localized> = {
  all: { en: 'All products', fr: 'Tous les produits' },
  plasters: { en: 'Plasters', fr: 'Plâtres' },
  boards: { en: 'Plasterboards', fr: 'Plaques de plâtre' },
  profiles: { en: 'Metal profiles', fr: 'Profilés métalliques' },
};
export const products: Product[] = [
  {
    id: 'plasters', category: 'plasters', name: { en: 'Plasters', fr: 'Plâtres' },
    description: { en: 'Plaster materials for preparing and finishing interior walls and ceilings. Select the formulation to suit the substrate and the finish required.', fr: 'Des plâtres pour la préparation et la finition des murs et plafonds intérieurs. Choisissez la formulation adaptée au support et à la finition souhaitée.' },
    use: { en: 'Interior wall and ceiling finishes. Ask us about available formulations and pack sizes.', fr: 'Finition des murs et plafonds intérieurs. Contactez-nous pour les formulations et conditionnements disponibles.' },
    image: '/images/products/plasters.webp', illustration: true,
  },
  {
    id: 'ba13-standard', category: 'boards', name: { en: 'Standard BA13 plasterboard', fr: 'Plaque de plâtre BA13 standard' },
    description: { en: 'A versatile plasterboard for interior partitions, wall linings and ceilings in dry rooms. Creates a smooth surface ready for joint treatment and decoration.', fr: 'Une plaque polyvalente pour les cloisons, doublages et plafonds des pièces sèches. Elle offre une surface lisse à préparer par traitement des joints avant décoration.' },
    use: { en: 'Dry interior spaces, partitions, linings and ceilings. Confirm panel dimensions and system compatibility before ordering.', fr: 'Pièces sèches, cloisons, doublages et plafonds. Vérifiez les dimensions et la compatibilité du système avant commande.' },
    image: '/images/products/ba13-standard.webp', illustration: true,
  },
  {
    id: 'ba13-moisture-resistant', category: 'boards', name: { en: 'Moisture-resistant BA13 plasterboard', fr: 'Plaque de plâtre BA13 hydrofuge' },
    description: { en: 'Plasterboard for interior areas exposed to higher humidity, such as kitchens and bathrooms, when installed as part of an appropriate system.', fr: 'Une plaque destinée aux espaces intérieurs plus humides, comme les cuisines et salles de bains, dans le cadre d’un système de pose adapté.' },
    use: { en: 'Humid interior rooms. Moisture resistance does not replace waterproofing where required; follow the supplied installation guidance.', fr: 'Pièces intérieures humides. Le caractère hydrofuge ne remplace pas l’étanchéité lorsque celle-ci est nécessaire ; respectez les instructions de pose fournies.' },
    image: '/images/products/ba13-moisture-resistant.webp', illustration: true,
  },
  {
    id: 'uw-48', category: 'profiles', name: { en: 'UW 48 mm track', fr: 'Rail UW 48 mm' },
    description: { en: 'Horizontal metal track for the floor and ceiling lines of a drywall partition. Receives the vertical studs to form the partition framework.', fr: 'Rail métallique horizontal placé au sol et au plafond d’une cloison sèche. Il reçoit les montants verticaux de l’ossature.' },
    use: { en: 'Partition framing. Match track and stud dimensions to the specified system.', fr: 'Ossatures de cloisons. Adaptez les dimensions des rails et montants au système prévu.' },
    image: '/images/UwProfile.png', sheet: { en: '/documents/baten/Batı Profils Katalog EN-6.png', fr: '/documents/batfr/FR-6.png' },
  },
  {
    id: 'cw-46', category: 'profiles', name: { en: 'CW 46.5 mm stud', fr: 'Montant CW 46,5 mm' },
    description: { en: 'Vertical metal stud for drywall partition frameworks. Fits into compatible tracks and provides fixing points for plasterboard panels.', fr: 'Montant métallique vertical pour ossatures de cloisons sèches. Il s’insère dans les rails compatibles et permet la fixation des plaques de plâtre.' },
    use: { en: 'Interior partition frameworks. Select spacing and board build-up for the intended application.', fr: 'Ossatures de cloisons intérieures. Définissez l’entraxe et le parement selon l’usage prévu.' },
    image: '/images/CwProfile.png', sheet: { en: '/documents/baten/EN-7.png', fr: '/documents/batfr/FR-7.png' },
  },
  {
    id: 'l-angle', category: 'profiles', name: { en: 'L-angle 25 mm profile', fr: 'Cornière L 25 mm' },
    description: { en: 'Metal angle for perimeter detailing in ceiling frameworks. Provides a defined edge where the ceiling system meets the wall.', fr: 'Cornière métallique pour les rives des ossatures de plafond. Elle définit la jonction entre le système de plafond et le mur.' },
    use: { en: 'Ceiling perimeters and edge detailing, according to the selected ceiling system.', fr: 'Rives de plafonds et finitions périphériques selon le système retenu.' },
    image: '/images/LAngle.png', sheet: { en: '/documents/baten/Batı Profils Katalog EN-8.png', fr: '/documents/batfr/FR-8.png' },
  },
  {
    id: 'f-profile', category: 'profiles', name: { en: 'F 47 mm ceiling profile', fr: 'Fourrure F 47 mm' },
    description: { en: 'Metal ceiling channel used to form a framework for plasterboard fixing. Combine with compatible hangers and accessories for the specified ceiling system.', fr: 'Fourrure métallique constituant l’ossature de fixation des plaques de plâtre au plafond. À associer aux suspentes et accessoires compatibles avec le système prévu.' },
    use: { en: 'Plasterboard ceiling frameworks. Confirm fixing layout and compatible accessories for your project.', fr: 'Ossatures de plafonds en plaques de plâtre. Vérifiez le plan de fixation et les accessoires adaptés à votre projet.' },
    image: '/images/FProfile.png', sheet: { en: '/documents/baten/Batı Profils Katalog EN-9.png', fr: '/documents/batfr/FR-9.png' },
  },
];
