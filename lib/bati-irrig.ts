// Keep BATI IRRIG's identity and content independent of its current parent site's layout.
export const irrigIdentity = {
  name: 'BATI IRRIG',
  basePath: '/bati-irrig',
  contactHref: '/contact',
  catalogue: { en: '/documents/bati-irrig-catalogue-en.pdf', fr: '/documents/bati-irrig-catalogue-fr.pdf' },
  relationship: {
    en: 'A specialised division of BATI PROFIL',
    fr: 'Un pôle spécialisé de BATI PROFIL',
  },
  introduction: {
    en: 'Irrigation products and equipment, technical studies, consultancy and agricultural project support. BATI IRRIG brings these activities together with specialists based in Cameroon.',
    fr: 'Produits et équipements d’irrigation, études techniques, conseil et accompagnement de projets agricoles. BATI IRRIG réunit ces activités avec des spécialistes basés au Cameroun.',
  },
};
export const irrigServices = [
  {
    id: 'equipment',
    title: { en: 'Products & equipment', fr: 'Produits & équipements' },
    text: { en: 'Marketing and sale of irrigation products and equipment. Share your requirements to discuss the appropriate equipment and available references.', fr: 'Commercialisation et vente de produits et équipements d’irrigation. Présentez vos besoins pour échanger sur les équipements adaptés et les références disponibles.' },
  },
  {
    id: 'studies',
    title: { en: 'Technical studies', fr: 'Études techniques' },
    text: { en: 'Prepare your irrigation project with a technical study based on the site, water resource and agricultural requirements. Discuss the study scope with our specialists.', fr: 'Préparez votre projet d’irrigation avec une étude technique tenant compte du terrain, de la ressource en eau et des besoins agricoles. Définissez le périmètre de l’étude avec nos spécialistes.' },
  },
  {
    id: 'consultancy',
    title: { en: 'Consultancy', fr: 'Conseil' },
    text: { en: 'Talk through your irrigation choices, site constraints and operating needs with specialists based in Cameroon.', fr: 'Échangez sur vos choix d’irrigation, les contraintes du terrain et les besoins d’exploitation avec des spécialistes basés au Cameroun.' },
  },
  {
    id: 'support',
    title: { en: 'Agricultural project support', fr: 'Accompagnement de projets agricoles' },
    text: { en: 'Bring the irrigation needs of your agricultural project into a coordinated discussion, from the initial brief to the support required for its development.', fr: 'Intégrez les besoins d’irrigation de votre projet agricole dans une démarche d’ensemble, de la définition du besoin à l’accompagnement de son développement.' },
  },
];
export const irrigStrengths = [
  { title: { en: 'Expertise in Cameroon', fr: 'Une expertise au Cameroun' }, text: { en: 'Specialists based in Cameroon to discuss your local context and agricultural project.', fr: 'Des spécialistes basés au Cameroun pour échanger sur votre contexte local et votre projet agricole.' } },
  { title: { en: 'Equipment and advice together', fr: 'Équipement et conseil réunis' }, text: { en: 'A dedicated division combining product sales, technical studies and consultancy.', fr: 'Un pôle dédié qui associe vente de produits, études techniques et conseil.' } },
  { title: { en: 'An agricultural project perspective', fr: 'Une approche du projet agricole' }, text: { en: 'Support that considers irrigation as part of your broader agricultural requirements.', fr: 'Un accompagnement qui inscrit l’irrigation dans les besoins de votre projet agricole.' } },
];
