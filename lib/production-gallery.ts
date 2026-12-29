import type { StaticImageData } from 'next/image';
import rollFormingLine from '@/public/images/production-gallery/roll-forming-line.png';
import formingDetail from '@/public/images/production-gallery/forming-detail.png';
import cuttingStation from '@/public/images/production-gallery/cutting-station.png';
import panelAssembly from '@/public/images/production-gallery/panel-assembly.png';
import assembledTrusses from '@/public/images/production-gallery/assembled-trusses.png';
import frameStorage from '@/public/images/production-gallery/frame-storage.png';
import factoryFrames from '@/public/images/production-gallery/factory-frames.png';
import dispatch from '@/public/images/production-gallery/dispatch.png';

type Localized = { en: string; fr: string };
export type ProductionCategory = 'machinery' | 'assembly' | 'frames' | 'dispatch';

export const productionCategories: { id: ProductionCategory; label: Localized }[] = [
  { id: 'machinery', label: { en: 'Machinery', fr: 'Machines' } },
  { id: 'assembly', label: { en: 'Assembly', fr: 'Assemblage' } },
  { id: 'frames', label: { en: 'Steel frames', fr: 'Ossatures métalliques' } },
  { id: 'dispatch', label: { en: 'Dispatch', fr: 'Expédition' } },
];

export interface ProductionPhoto {
  id: string;
  image: StaticImageData;
  category: ProductionCategory;
  title: Localized;
  description: Localized;
  alt: Localized;
}

export const productionPhotos: ProductionPhoto[] = [
  {
    id: 'roll-forming-line', image: rollFormingLine, category: 'machinery',
    title: { en: 'Inside the production workshop', fr: 'Au cœur de l’atelier' },
    description: {
      en: 'An overview of the roll-forming line, from the forming equipment to the output table.',
      fr: 'Une vue d’ensemble de la ligne de profilage, des équipements de mise en forme à la table de sortie.',
    },
    alt: { en: 'Orange roll-forming machinery and an output table inside the workshop.', fr: 'Ligne de profilage orange et table de sortie à l’intérieur de l’atelier.' },
  },
  {
    id: 'forming-detail', image: formingDetail, category: 'machinery',
    title: { en: 'Precision in every profile', fr: 'Le profilage en détail' },
    description: {
      en: 'A closer look at the rollers and guides that shape the metal into a structural profile.',
      fr: 'Un gros plan sur les galets et les guides qui mettent le métal en forme pour créer un profilé de structure.',
    },
    alt: { en: 'A metal profile passing between rollers on a blue roll-forming machine.', fr: 'Un profilé métallique passant entre les galets d’une profileuse bleue.' },
  },
  {
    id: 'cutting-station', image: cuttingStation, category: 'machinery',
    title: { en: 'Along the forming line', fr: 'Au fil de la ligne' },
    description: {
      en: 'A detail of the tooling and metal profile as it travels through the production equipment.',
      fr: 'Un détail de l’outillage et du profilé métallique au cours de son passage dans les équipements de production.',
    },
    alt: { en: 'Close-up of industrial tooling around a galvanized steel profile.', fr: 'Gros plan sur l’outillage industriel autour d’un profilé en acier galvanisé.' },
  },
  {
    id: 'panel-assembly', image: panelAssembly, category: 'assembly',
    title: { en: 'Bringing the frame together', fr: 'Le savoir-faire de l’assemblage' },
    description: {
      en: 'The workshop team assembles steel profiles on a workbench to form a structural panel.',
      fr: 'L’équipe de l’atelier réunit les profilés sur une table de travail pour former un panneau de structure.',
    },
    alt: { en: 'Three workshop team members assembling a steel frame on a workbench.', fr: 'Trois membres de l’équipe assemblant une ossature métallique sur une table de travail.' },
  },
  {
    id: 'assembled-trusses', image: assembledTrusses, category: 'frames',
    title: { en: 'Frames taking shape', fr: 'Les structures prennent forme' },
    description: {
      en: 'Assembled roof trusses and steel frames arranged inside the production hall.',
      fr: 'Des fermes de toiture assemblées et des ossatures métalliques disposées dans le hall de production.',
    },
    alt: { en: 'Steel roof trusses standing against a workshop wall and frames laid out on the floor.', fr: 'Fermes de toiture métalliques adossées au mur et ossatures disposées au sol dans l’atelier.' },
  },
  {
    id: 'frame-storage', image: frameStorage, category: 'frames',
    title: { en: 'Assembled and organised', fr: 'Des panneaux prêts pour la suite' },
    description: {
      en: 'Completed steel frame panels grouped together in the workshop storage area.',
      fr: 'Des panneaux d’ossature métallique assemblés et regroupés dans l’espace de stockage de l’atelier.',
    },
    alt: { en: 'Rows of rectangular steel frame panels stored upright inside the workshop.', fr: 'Panneaux rectangulaires d’ossature métallique stockés verticalement dans l’atelier.' },
  },
  {
    id: 'factory-frames', image: factoryFrames, category: 'frames',
    title: { en: 'A wider view of production', fr: 'La production dans son ensemble' },
    description: {
      en: 'A view across the factory hall, with steel frame panels arranged beneath the overhead cranes.',
      fr: 'Une vue du hall industriel où les panneaux d’ossature métallique sont disposés sous les ponts roulants.',
    },
    alt: { en: 'Galvanized steel frames across a factory hall with orange overhead cranes.', fr: 'Ossatures en acier galvanisé dans un hall industriel équipé de ponts roulants orange.' },
  },
  {
    id: 'dispatch', image: dispatch, category: 'dispatch',
    title: { en: 'From workshop to site', fr: 'De l’atelier au chantier' },
    description: {
      en: 'Steel roof trusses being loaded onto a flatbed truck for transport.',
      fr: 'Des fermes de toiture métalliques en cours de chargement sur un camion pour leur transport.',
    },
    alt: { en: 'A red flatbed truck carrying steel roof trusses inside an industrial building.', fr: 'Camion rouge chargé de fermes de toiture métalliques dans un bâtiment industriel.' },
  },
];
