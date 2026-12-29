import assets from './project-assets.json';
import { projectSectorPages, type ProjectSector } from './project-sectors';

export type LocalizedText = { fr: string; en: string };
export type ProjectMediaKind = 'photo' | 'render' | 'plan';
export const projectMediaLabels: Record<ProjectMediaKind, LocalizedText> = {
  photo: { fr: 'Photographie', en: 'Photograph' },
  render: { fr: 'Perspective architecturale', en: 'Architectural visualisation' },
  plan: { fr: 'Plan de conception', en: 'Design plan' },
};
const l = (fr: string, en: string): LocalizedText => ({ fr, en });
const photo = (fr: string, en: string, kind: ProjectMediaKind = 'photo') => ({ caption: l(fr, en), kind });

export interface ProjectImage {
  id: string;
  src: string;
  thumbnail: string;
  width: number;
  height: number;
  caption: LocalizedText;
  kind: ProjectMediaKind;
}

export interface Project {
  slug: string;
  title: LocalizedText;
  sector: ProjectSector;
  additionalSectors?: ProjectSector[];
  type: LocalizedText;
  location?: LocalizedText;
  summary: LocalizedText;
  mission?: LocalizedText;
  client?: string;
  status?: LocalizedText;
  facts?: { label: LocalizedText; value: LocalizedText }[];
  overview: LocalizedText[];
  focusTitle: LocalizedText;
  focus: { title: LocalizedText; description: LocalizedText }[];
  cover: number;
  images: ProjectImage[];
  featured?: boolean;
}

function gallery(slug: keyof typeof assets, descriptions: ReturnType<typeof photo>[]): ProjectImage[] {
  const images = assets[slug];
  if (images.length !== descriptions.length) throw new Error(`Missing project image captions: ${slug}`);
  return images.map((image, index) => ({
    id: `${slug}-${index + 1}`, src: image.src, thumbnail: image.thumbnail,
    width: image.width, height: image.height, ...descriptions[index],
  }));
}

export const projects: Project[] = [
  {
    slug: 'ellysium-villas-conakry', title: l('Villas Ellysium', 'Ellysium Villas'), sector: 'Residential',
    type: l('Ensemble de villas', 'Villa development'), location: l('Nongo Taady, Conakry · Guinée', 'Nongo Taady, Conakry · Guinea'),
    summary: l('Coordination et pilotage d’un ensemble de dix villas à Conakry, avec supervision des travaux de second œuvre et de finition.', 'Coordination and project management for a ten-villa development in Conakry, including supervision of interior trades and finishing works.'),
    mission: l('Coordination, pilotage et mise à disposition de superviseurs de travaux', 'Coordination, project management and provision of works supervisors'),
    client: 'SOHA Constructions', status: l('En cours', 'Ongoing'),
    facts: [{ label: l('Programme', 'Programme'), value: l('10 villas', '10 villas') }],
    overview: [
      l('Implanté à Nongo Taady, à Conakry, Ellysium est un ensemble de dix villas dont le projet associe architecture résidentielle contemporaine, espaces paysagers et relation ouverte avec le littoral. Les perspectives présentent des volumes largement vitrés, des espaces de vie lumineux et des circulations extérieures qui relient les différentes unités.', 'Located in Nongo Taady, Conakry, Ellysium is a ten-villa development combining contemporary residential architecture, landscaped spaces and an open relationship with the coastline. The architectural views show generously glazed volumes, bright living areas and outdoor circulation connecting the individual homes.'),
      l('La mission confiée par SOHA Constructions porte sur la coordination et le pilotage du projet, ainsi que sur la mise à disposition de superviseurs pour les travaux de second œuvre et les finitions. Les vues de chantier et les perspectives architecturales permettent de découvrir à la fois les bâtiments en cours de réalisation et les intentions d’aménagement.', 'The assignment for SOHA Constructions covers project coordination and management, together with the provision of supervisors for interior trades and finishing works. Site photographs and architectural visualisations show both the buildings under construction and the intended character of the completed spaces.'),
    ],
    focusTitle: l('Une mission au plus près du chantier', 'An assignment closely connected to the site'),
    focus: [
      { title: l('Coordination et pilotage', 'Coordination and management'), description: l('Accompagner l’organisation et la coordination des interventions sur l’ensemble résidentiel, dans le cadre de la mission de pilotage du projet.', 'Support the organisation and coordination of work across the residential development as part of the project management assignment.') },
      { title: l('Supervision du second œuvre', 'Supervision of interior trades'), description: l('Mettre à disposition des superviseurs pour suivre les travaux de second œuvre et les interfaces entre les différents espaces des villas.', 'Provide supervisors for interior trades and the interfaces between the different spaces within the villas.') },
      { title: l('Suivi des finitions', 'Finishing supervision'), description: l('Accompagner les travaux de finition, dont l’ambiance intérieure est illustrée par les vues des séjours, des espaces repas et des chambres.', 'Support finishing works, with the intended interior character illustrated by views of living rooms, dining spaces and bedrooms.') },
    ],
    cover: 1, featured: true,
    images: gallery('ellysium-villas-conakry', [
      photo('Vue d’ensemble des villas et du front littoral', 'Overall view of the villas and waterfront', 'render'),
      photo('Façades vitrées, terrasses et aménagements extérieurs', 'Glazed façades, terraces and outdoor spaces', 'render'),
      photo('Espace repas en double hauteur', 'Double-height dining space', 'render'),
      photo('Séjour et salle à manger ouverts sur l’extérieur', 'Living and dining areas opening outdoors', 'render'),
      photo('Ambiance intérieure d’une chambre', 'Bedroom interior concept', 'render'),
      photo('Circulation paysagère entre les villas', 'Landscaped circulation between the villas', 'render'),
      photo('Vue aérienne du chantier et de son environnement littoral', 'Aerial site photograph and coastal setting'),
      photo('Vue aérienne des villas en cours de construction', 'Aerial photograph of the villas under construction'),
    ]),
  },
  {
    slug: 'bem-conakry', title: l('École de Management BEM Conakry', 'BEM Conakry Management School'), sector: 'Education',
    type: l('Établissement d’enseignement', 'Educational facility'), location: l('Conakry · Guinée', 'Conakry · Guinea'),
    summary: l('Aménagements intérieurs et extérieurs d’une école de management, intégrant les lots techniques : électricité CFO/CFA, plomberie et travaux associés.', 'Interior and exterior works for a management school, including technical building services: power and low-current electrical installations, plumbing and associated works.'),
    mission: l('Aménagement intérieur, extérieur et lots techniques', 'Interior works, exterior works and technical building services'),
    overview: [
      l('Le projet BEM Conakry concerne l’aménagement intérieur et extérieur d’un établissement d’enseignement. Sa présentation réunit des vues des façades, de l’entrée principale et des abords, ainsi que des images d’interventions avec échafaudages. L’identité rouge et blanche des bâtiments et la signalétique de l’école donnent une lecture claire de l’ensemble.', 'The BEM Conakry project concerns interior and exterior works for an educational facility. Its presentation brings together views of the façades, main entrance and surrounding areas, alongside photographs of work carried out using scaffolding. The buildings’ red-and-white identity and school signage give the development a clearly recognisable character.'),
      l('L’intervention comprend également les lots techniques, notamment l’électricité en courants forts et courants faibles et la plomberie. Cette combinaison d’aménagements et d’équipements techniques inscrit le projet dans une approche globale des espaces de l’école, depuis leur expression extérieure jusqu’aux installations nécessaires à leur fonctionnement.', 'The assignment also includes technical building services, notably power and low-current electrical systems and plumbing. Bringing together building works and technical installations gives the project a comprehensive approach to the school’s spaces, from their exterior expression to the services required for their operation.'),
    ],
    focusTitle: l('Les composantes de l’intervention', 'Components of the assignment'),
    focus: [
      { title: l('Aménagement intérieur et extérieur', 'Interior and exterior works'), description: l('Interventions sur les espaces intérieurs et extérieurs de l’école, avec une présentation photographique centrée sur l’enveloppe, les accès et les abords.', 'Works to the school’s interior and exterior spaces, with photographs focusing on the building envelope, entrances and surrounding areas.') },
      { title: l('Électricité CFO / CFA', 'Power and low-current systems'), description: l('Intégration des lots électriques en courants forts et courants faibles dans le périmètre des travaux d’aménagement.', 'Inclusion of power and low-current electrical installations within the scope of the building works.') },
      { title: l('Plomberie et lots techniques', 'Plumbing and technical services'), description: l('Prise en compte de la plomberie et des travaux techniques associés dans l’aménagement de l’établissement.', 'Inclusion of plumbing and associated technical works in the facility’s development.') },
    ],
    cover: 4, featured: true,
    images: gallery('bem-conakry', [
      photo('Façade de l’école et échafaudage d’intervention', 'School façade with working scaffolding'),
      photo('Façade latérale et rythme des ouvertures', 'Side façade and window arrangement'),
      photo('Interventions sur la façade principale', 'Works on the main façade'),
      photo('Entrée principale de BEM Conakry', 'BEM Conakry main entrance'),
      photo('Vue d’angle du bâtiment et des échafaudages', 'Corner view of the building and scaffolding'),
      photo('Cour d’entrée et accès à l’établissement', 'Entrance courtyard and access to the school'),
      photo('Vue générale de l’école depuis la rue', 'Overall view of the school from the street'),
    ]),
  },
  {
    slug: 'afi-administrative-building', title: l('Bâtiment administratif AFI', 'AFI Administrative Building'), sector: 'Industrial', additionalSectors: ['Commercial'],
    type: l('Bâtiment administratif · Agro Food Industries', 'Administrative building · Agro Food Industries'),
    summary: l('Un bâtiment administratif pour Agro Food Industries, présenté à travers ses bureaux, ses circulations, sa salle de réunion et ses espaces sanitaires.', 'An administrative building for Agro Food Industries, presented through its offices, circulation areas, meeting room and sanitary facilities.'),
    overview: [
      l('La référence AFI présente les espaces administratifs d’Agro Food Industries. Les photographies parcourent les bureaux, les couloirs de desserte, la salle de réunion et les sanitaires, avec une attention particulière aux portes et aux éléments vitrés en aluminium. Elles montrent l’articulation entre des espaces de travail individualisés et les circulations qui les relient.', 'The AFI reference presents administrative spaces for Agro Food Industries. The photographs cover offices, connecting corridors, a meeting room and sanitary facilities, with particular attention to doors and aluminium-framed glazing. They show the relationship between individual workspaces and the circulation areas connecting them.'),
      l('Les aménagements associent des sols sombres, des murs clairs, des plafonds modulaires et des touches graphiques vertes et rouges dans plusieurs bureaux. Les ensembles vitrés accompagnent les accès et les séparations, tandis que les vues des sanitaires et de la salle de réunion complètent la présentation des différentes fonctions du bâtiment.', 'The interiors combine dark flooring, light walls, modular ceilings and green-and-red graphic accents in several offices. Glazed elements accompany entrances and partitions, while the sanitary facilities and meeting-room photographs complete the presentation of the building’s different functions.'),
    ],
    focusTitle: l('Les espaces et détails présentés', 'Spaces and details'),
    focus: [
      { title: l('Portes et éléments vitrés', 'Doors and glazed elements'), description: l('Portes à cadres aluminium, vitrages et ensembles de séparation composent les accès aux bureaux et les interfaces avec les couloirs.', 'Aluminium-framed doors, glazing and partition elements define office entrances and their relationship with the corridors.') },
      { title: l('Bureaux et circulations', 'Offices and circulation'), description: l('Les vues des bureaux et du couloir central mettent en évidence l’organisation des accès, les revêtements de sol et le traitement des plafonds.', 'Office and central-corridor views highlight the arrangement of entrances, floor finishes and ceiling treatments.') },
      { title: l('Réunion et sanitaires', 'Meeting and sanitary facilities'), description: l('La salle de réunion et les sanitaires complètent les espaces de travail. Les photographies détaillent notamment les équipements et les revêtements muraux.', 'The meeting room and sanitary facilities complement the workspaces. The photographs also show sanitary fixtures and wall finishes in detail.') },
    ],
    cover: 14, featured: true,
    images: gallery('afi-administrative-building', [
      photo('Vue des abords depuis le bâtiment administratif', 'View of the surroundings from the administrative building'),
      photo('Portes vitrées et revêtements des sanitaires', 'Glazed doors and sanitary-area finishes'),
      photo('Équipements et revêtements muraux des sanitaires', 'Sanitary fixtures and wall finishes'),
      photo('Vue intérieure des sanitaires', 'Interior view of the sanitary facilities'),
      photo('Porte aluminium-vitrage ouverte sur un bureau', 'Aluminium-framed glazed door opening into an office'),
      photo('Bureau et paroi intérieure verte', 'Office with a green interior wall'),
      photo('Bureau, revêtement de sol et plafond modulaire', 'Office, floor finish and modular ceiling'),
      photo('Lumière naturelle dans un bureau', 'Natural light in an office'),
      photo('Ensemble vitré et traitement graphique intérieur', 'Glazed partition and interior graphic treatment'),
      photo('Bureau aux accents graphiques verts et rouges', 'Office with green-and-red graphic accents'),
      photo('Détail d’un espace de bureau', 'Detail of an office space'),
      photo('Accès vitré et aménagement d’un bureau', 'Glazed entrance and office interior'),
      photo('Salle de réunion du bâtiment administratif', 'Administrative building meeting room'),
      photo('Couloir de desserte des bureaux', 'Office circulation corridor'),
      photo('Portes et alignements du couloir central', 'Doors and alignments along the central corridor'),
    ]),
  },
  {
    slug: 'tokeh-turnkey-villa', title: l('Villa clé en main à Tokeh', 'Turnkey Villa in Tokeh'), sector: 'Residential',
    type: l('Villa résidentielle', 'Residential villa'), location: l('Tokeh · Sierra Leone', 'Tokeh · Sierra Leone'),
    summary: l('Un projet de villa clé en main à Tokeh, dont les vues intérieures présentent le séjour, la cuisine, les chambres et la salle d’eau.', 'A turnkey villa project in Tokeh, with interior photographs presenting the living space, kitchen, bedrooms and bathroom.'),
    mission: l('Travaux de villa clé en main', 'Turnkey villa works'),
    overview: [
      l('Située à Tokeh, en Sierra Leone, cette villa est présentée à travers ses espaces de vie et ses aménagements intérieurs. Le séjour, l’espace repas et la cuisine se répondent dans une composition ouverte, où le mobilier, les luminaires suspendus et les revêtements clairs donnent une continuité à l’ensemble.', 'Located in Tokeh, Sierra Leone, this villa is presented through its living spaces and interior fit-out. The living room, dining area and kitchen form an open composition, with furniture, pendant lighting and light-coloured finishes creating continuity between the spaces.'),
      l('Les chambres et la salle d’eau prolongent cette attention portée aux ambiances et aux détails. Les photographies montrent le traitement des plafonds, les éclairages intégrés, les menuiseries de cuisine, les équipements sanitaires et les finitions murales. Le projet illustre ainsi plusieurs composantes d’une villa clé en main, à l’échelle de chaque pièce.', 'The bedrooms and bathroom continue this attention to atmosphere and detail. Photographs show ceiling treatments, integrated lighting, kitchen cabinetry, sanitary fixtures and wall finishes. The project therefore illustrates several components of a turnkey villa at the scale of its individual rooms.'),
    ],
    focusTitle: l('Un parcours à travers les espaces de vie', 'A journey through the living spaces'),
    focus: [
      { title: l('Séjour et espace repas', 'Living and dining spaces'), description: l('Un espace de vie ouvert associe salon, table de repas et vues vers la cuisine. Le travail de l’éclairage accompagne les différents usages de la pièce.', 'An open living space connects the lounge, dining table and views towards the kitchen. Lighting treatments accompany the different uses of the room.') },
      { title: l('Cuisine et équipements', 'Kitchen and fittings'), description: l('La cuisine réunit plans de travail, rangements et suspensions décoratives dans une palette de teintes claires et de détails sombres.', 'The kitchen brings together worktops, storage and decorative pendants in a palette of light tones and darker details.') },
      { title: l('Chambres et salle d’eau', 'Bedrooms and bathroom'), description: l('Les vues des chambres et de la salle d’eau détaillent les finitions, les rideaux, les luminaires et les équipements qui complètent l’aménagement intérieur.', 'Bedroom and bathroom views show the finishes, curtains, lighting and fixtures completing the interior fit-out.') },
    ],
    cover: 2, featured: true,
    images: gallery('tokeh-turnkey-villa', [
      photo('Vue de l’espace repas vers la cuisine', 'View from the dining space towards the kitchen'),
      photo('Séjour ouvert et table de repas', 'Open living and dining space'),
      photo('Cuisine, îlot et luminaires suspendus', 'Kitchen, island and pendant lights'),
      photo('Chambre et éclairage périphérique du plafond', 'Bedroom and perimeter ceiling lighting'),
      photo('Vue complémentaire de la chambre', 'Additional view of the bedroom'),
      photo('Salle d’eau, vasque et miroir éclairé', 'Bathroom, basin and illuminated mirror'),
    ]),
  },
  {
    slug: 'neom-design-review', title: l('NEOM — Revue des études', 'NEOM — Design Review'), sector: 'Infrastructure',
    type: l('Génie civil et structures', 'Civil and structural engineering'), location: l('NEOM · Arabie saoudite', 'NEOM · Saudi Arabia'),
    summary: l('Une mission de design review des études de génie civil et de structures, accompagnée de plans d’implantation et de perspectives du projet NEOM.', 'A design-review assignment covering civil and structural engineering studies, illustrated by site plans and architectural views of the NEOM project.'),
    mission: l('Design review des études de génie civil et de structures', 'Design review of civil and structural engineering studies'),
    overview: [
      l('Cette référence concerne une mission de revue des études de génie civil et de structures pour NEOM. Il s’agit d’une intervention d’ingénierie au stade des études. Les documents présentés réunissent des plans d’ensemble, des vues aériennes de composition et des perspectives d’espaces bâtis et paysagers.', 'This reference concerns a civil and structural engineering design-review assignment for NEOM. It is an engineering intervention at the design stage. The presentation brings together overall plans, aerial composition views and perspectives of built and landscaped spaces.'),
      l('Les différentes échelles de représentation permettent de lire l’organisation générale du site, les relations entre les secteurs et la place des bâtiments dans leur environnement. Les plans et perspectives rendent ainsi visible le contexte dans lequel s’inscrivent les études de génie civil et de structures.', 'The different scales of representation show the site’s overall organisation, the relationships between its areas and the position of buildings within their surroundings. The plans and visualisations make visible the context for the civil and structural engineering studies.'),
    ],
    focusTitle: l('Une lecture du projet à plusieurs échelles', 'Reading the project at several scales'),
    focus: [
      { title: l('Revue des études de génie civil', 'Civil engineering design review'), description: l('La mission porte sur la revue des études de génie civil dans le cadre de ce projet d’aménagement et d’infrastructure.', 'The assignment covers the review of civil engineering studies within this development and infrastructure project.') },
      { title: l('Revue des études de structures', 'Structural engineering design review'), description: l('La composante structures fait partie intégrante du périmètre de design review indiqué pour le projet.', 'Structural engineering forms an integral part of the stated design-review scope for the project.') },
      { title: l('Plans et perspectives de conception', 'Design plans and visualisations'), description: l('Les documents graphiques présentent l’implantation, les secteurs du site, les espaces ouverts et les bâtiments à différentes échelles.', 'The graphic material presents the layout, site areas, open spaces and buildings at different scales.') },
    ],
    cover: 2,
    images: gallery('neom-design-review', [
      photo('Plan d’organisation des secteurs en bord de littoral', 'Layout plan of the coastal development areas', 'plan'),
      photo('Vue aérienne de composition générale du projet', 'Aerial overall composition of the project', 'render'),
      photo('Perspective des bâtiments et espaces paysagers', 'Perspective of buildings and landscaped spaces', 'render'),
      photo('Perspective d’un bâtiment et de ses accès', 'Perspective of a building and its approaches', 'render'),
      photo('Relation entre secteurs bâtis, paysage et littoral', 'Relationship between built areas, landscape and coastline', 'render'),
      photo('Plan d’ensemble et repérage des secteurs du site', 'Overall plan and identification of site areas', 'plan'),
    ]),
  },
  {
    slug: 'hillstation-mixed-use', title: l('Immeuble à usage mixte à Hillstation', 'Hillstation Mixed-Use Building'), sector: 'Commercial', additionalSectors: ['Residential'],
    type: l('Immeuble à usage mixte', 'Mixed-use building'), location: l('Hillstation · Sierra Leone', 'Hillstation · Sierra Leone'),
    summary: l('Un immeuble à plusieurs niveaux à Hillstation, présenté par une perspective architecturale et deux vues du chantier de gros œuvre.', 'A multi-storey mixed-use building in Hillstation, presented through an architectural visualisation and two photographs of the structural construction works.'),
    overview: [
      l('Le projet de Hillstation concerne un immeuble à usage mixte en Sierra Leone. Sa présentation associe une perspective architecturale à deux vues de chantier, qui permettent de rapprocher l’expression du bâtiment projeté de sa structure en cours de construction.', 'The Hillstation project concerns a mixed-use building in Sierra Leone. Its presentation combines an architectural visualisation with two site photographs, connecting the proposed building’s architectural expression with the structure under construction.'),
      l('La perspective met en scène une façade rythmée par des éléments verticaux, des ouvertures et des parements contrastés. Les vues du gros œuvre révèlent la trame des poteaux, la superposition des planchers et l’organisation du volume à plusieurs niveaux. L’ensemble offre une lecture complémentaire de la volumétrie et du chantier.', 'The architectural view shows a façade articulated by vertical elements, openings and contrasting cladding. Structural-work photographs reveal the column grid, stacked floor slabs and organisation of the multi-storey volume. Together, the images offer complementary views of the building’s massing and construction.'),
    ],
    focusTitle: l('De la perspective au gros œuvre', 'From visualisation to structural works'),
    focus: [
      { title: l('Programme mixte', 'Mixed-use programme'), description: l('Un immeuble à plusieurs niveaux, dont la désignation du projet précise la vocation à usage mixte.', 'A multi-storey building identified in the project designation as a mixed-use development.') },
      { title: l('Expression de façade', 'Façade expression'), description: l('La perspective architecturale présente une composition de plans verticaux, de vitrages et d’éléments de parement qui rythment les élévations.', 'The architectural visualisation presents vertical planes, glazing and cladding elements articulating the elevations.') },
      { title: l('Structure et chantier', 'Structure and construction'), description: l('Les photographies de chantier montrent la structure en béton à plusieurs niveaux, avec ses poteaux, ses planchers et les coffrages en partie haute.', 'Site photographs show the multi-storey concrete structure, including its columns, floor slabs and upper-level formwork.') },
    ],
    cover: 1,
    images: gallery('hillstation-mixed-use', [
      photo('Perspective architecturale de l’immeuble à usage mixte', 'Architectural visualisation of the mixed-use building', 'render'),
      photo('Vue d’ensemble de la structure en cours de construction', 'Overall view of the structure under construction'),
      photo('Élévation du gros œuvre et coffrages supérieurs', 'Structural elevation and upper-level formwork'),
    ]),
  },
  {
    slug: 'tcc', title: l('TCC', 'TCC'), sector: 'Architecture', type: l('Projet architectural', 'Architectural project'),
    summary: l('Une présentation architecturale centrée sur la façade, l’entrée principale et les relations entre le bâtiment et ses espaces d’accès.', 'An architectural presentation focusing on the façade, main entrance and the relationship between the building and its approaches.'),
    overview: [
      l('TCC est présenté à travers trois perspectives extérieures qui explorent l’identité du bâtiment et sa présence depuis les différents accès. Le volume principal est marqué par un grand panneau de façade à motifs, des lignes graphiques jaunes et une composition de surfaces sombres et claires.', 'TCC is presented through three exterior visualisations exploring the building’s identity and its presence from different approaches. The main volume features a large patterned façade panel, yellow graphic lines and a composition of dark and light surfaces.'),
      l('Les images accordent également une place importante au parcours d’entrée, aux escaliers, aux espaces plantés et à la relation avec les véhicules et les piétons. Le rapprochement des vues frontales et des vues d’angle permet de lire les différentes faces du bâtiment et la manière dont les accès sont intégrés à sa composition.', 'The images also give prominence to the entrance sequence, stairs, planted areas and the relationship with vehicles and pedestrians. Bringing frontal and angled views together shows the building’s different faces and how its entrances are integrated into the overall composition.'),
    ],
    focusTitle: l('Les éléments de la composition architecturale', 'Elements of the architectural composition'),
    focus: [
      { title: l('Identité de façade', 'Façade identity'), description: l('Un grand panneau décoratif et des lignes jaunes structurent la lecture du volume principal et de sa signalétique.', 'A large decorative panel and yellow lines organise the reading of the main volume and its signage.') },
      { title: l('Séquence d’entrée', 'Entrance sequence'), description: l('Les escaliers, les volumes du rez-de-chaussée et les espaces plantés accompagnent l’accès au bâtiment.', 'Stairs, ground-floor volumes and planted areas frame the approach to the building.') },
      { title: l('Vues et implantation', 'Views and setting'), description: l('Trois points de vue mettent en relation la façade, les espaces d’accès et les abords du projet.', 'Three viewpoints connect the façade, entrance spaces and the project’s surroundings.') },
    ],
    cover: 3,
    images: gallery('tcc', [
      photo('Perspective d’ensemble depuis l’accès au projet', 'Overall perspective from the project approach', 'render'),
      photo('Vue d’angle du bâtiment et du panneau de façade', 'Angled view of the building and façade panel', 'render'),
      photo('Entrée principale et composition de façade', 'Main entrance and façade composition', 'render'),
    ]),
  },
  {
    slug: 'lera', title: l('LERA', 'LERA'), sector: 'Architecture', type: l('Projet architectural', 'Architectural project'),
    summary: l('Des perspectives architecturales explorant une enveloppe plissée et ajourée, un grand porche d’entrée et les abords paysagers du bâtiment.', 'Architectural views exploring a folded, perforated envelope, a prominent entrance portal and the building’s landscaped surroundings.'),
    overview: [
      l('Le projet LERA est présenté par cinq perspectives architecturales du bâtiment et de ses abords. Sa silhouette horizontale est animée par une enveloppe plissée et ajourée, dans laquelle les variations de plans, de lumière et de transparence donnent du relief aux façades.', 'The LERA project is presented through five architectural views of the building and its surroundings. Its horizontal silhouette is articulated by a folded, perforated envelope, with changes of plane, light and transparency adding depth to the façades.'),
      l('Le grand porche d’entrée, les voies d’accès et les espaces paysagers organisent la relation entre le bâtiment et son environnement. Les vues générales et les cadrages plus rapprochés permettent de lire la continuité de l’enveloppe, le traitement du seuil et la place accordée aux abords du projet.', 'The large entrance portal, access roads and landscaped areas organise the building’s relationship with its setting. Overall views and closer perspectives show the continuity of the envelope, the entrance threshold and the attention given to the surrounding spaces.'),
    ],
    focusTitle: l('Une architecture lue à travers ses perspectives', 'Architecture explored through visualisations'),
    focus: [
      { title: l('Enveloppe plissée et ajourée', 'Folded, perforated envelope'), description: l('La répétition des facettes et le caractère ajouré de la façade font varier son expression selon les points de vue.', 'Repeating facets and perforations give the façade a changing expression from different viewpoints.') },
      { title: l('Porche et accès principal', 'Portal and main entrance'), description: l('Un grand cadre d’entrée affirme le seuil du bâtiment et guide la lecture de l’accès principal.', 'A large entrance frame emphasises the building’s threshold and identifies the main approach.') },
      { title: l('Abords et paysage', 'Approaches and landscape'), description: l('Les perspectives montrent les voies d’accès, les surfaces de parvis, les plantations et leur relation avec le volume bâti.', 'The views show access roads, forecourt surfaces, planting and their relationship with the building volume.') },
    ],
    cover: 4,
    images: gallery('lera', [
      photo('Vue générale depuis la voie d’accès', 'Overall view from the access road', 'render'),
      photo('Détail de l’enveloppe et des accès latéraux', 'Envelope detail and side approaches', 'render'),
      photo('Porche d’entrée et façade principale', 'Entrance portal and main façade', 'render'),
      photo('Perspective de l’ensemble et des abords', 'Perspective of the building and its surroundings', 'render'),
      photo('Vue d’angle du porche et du parvis', 'Angled view of the portal and forecourt', 'render'),
    ]),
  },
];

export function getSectorSlug(sector: ProjectSector) {
  return projectSectorPages.find(page => page.sector === sector)!.slug;
}

export function getProjectHref(project: Pick<Project, 'sector' | 'slug'>) {
  return `/projects/${getSectorSlug(project.sector)}/${project.slug}/`;
}

export function getProjectCover(project: Project) {
  return project.images[project.cover - 1];
}

export function projectMatchesSector(project: Project, sector: string) {
  return project.sector === sector || project.additionalSectors?.includes(sector as ProjectSector) === true;
}

export function getRelatedProjects(project: Project) {
  return projects.filter(item => item.slug !== project.slug).sort((a, b) => Number(projectMatchesSector(b, project.sector)) - Number(projectMatchesSector(a, project.sector))).slice(0, 3);
}
