'use client';

import React, { createContext, useContext, useSyncExternalStore, useEffect } from 'react';

export type Language = 'en' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    'gallery.title': 'Production gallery',
    'gallery.explore': 'Explore the gallery',
    // Home statistics
    'stats.title': 'Proven experience',
    'stats.experience.label': 'Years of\nexperience',
    'stats.professionals.label': 'Qualified\nprofessionals',
    'stats.network.value': 'Network',
    'stats.network.label': 'Global\npartnerships',
    'stats.projects.label': 'Complete project\nmanagement',
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.products': 'Products',
    'nav.projects': 'Projects',
    'nav.resources': 'Resources',
    'nav.blogs': 'Blogs',
    'nav.getInTouch': 'Get in Touch',
    'nav.english': 'English',
    'nav.french': 'Français',
    
    // Home Showcase
    'showcase.title1': 'Smart Solutions For Modern Systems.',
    'showcase.title2': 'Innovative Engineering for Global Trade.',
    'showcase.title3': 'Sustainable Local Development.',
    'showcase.description': 'We help transform global opportunities into sustainable local development, from international trade to investment funding and full turnkey project delivery.',
    'showcase.exploreProjects': 'Explore our Projects',
    'showcase.getInTouch': 'Get in Touch',
    
    // Home About
    'about.title': 'About Us',
    'about.profile': 'Profile',
    'about.gallery': 'Factory Gallery',
    'about.certifications': 'Our Certification',
    'about.description': 'Bati Profils is a modern manufacturing company specializing in drywall profile systems. With advanced production technology and a skilled team, we deliver high-quality, durable, and cost-effective solutions tailored to the construction industry. Based in Douala, we are committed to serving Cameroon and the wider Central African market with reliable and innovative building systems.',
    'about.galleryDesc': 'Explore our state-of-the-art production facility and advanced machinery.',
    'about.certDesc': 'Our commitment to quality is backed by international industry standards.',
    'about.feature1': 'Fast delivery across Africa',
    'about.feature2': '5000+ Satisfied Customers',
    'about.feature3': '20+ years Industry Experience',
    'about.feature4': '100+ Employee Count',
    'about.learnMore': 'Learn more about us',

    // Hot Products
    'products.title': 'Hot Products',

    // Why Choose Products
    'choose.title': 'Why Choose Our Products?',
    'choose.reason1': 'Precision Manufacturing',
    'choose.desc1': 'Consistent quality using modern production technology',
    'choose.reason2': 'Flexible Applications',
    'choose.desc2': 'Suitable for partitions, ceilings, and cladding systems.',
    'choose.reason3': 'Cost-Efficiency',
    'choose.desc3': 'Optimised for performance, durability and affordability',
    'choose.downloadCatalogue': 'Download our Catalogue',

    // Testimonials
    'testimonials.title': 'What Customers Say',
    'testimonials.quote1': 'We have been using Bati Profils\' drywall systems on multiple projects, and the quality has been consistently excellent. The profiles are strong, lightweight, and very easy to install.',
    'testimonials.author1': 'Construction Company',
    'testimonials.location1': 'Douala, Cameroon',
    'testimonials.quote2': 'The overall experience working with Bati Profils has been very positive. From product quality to delivery timelines, everything has been handled professionally.',
    'testimonials.author2': 'Project Manager',
    'testimonials.location2': 'Libreville, Gabon',
    'testimonials.quote3': 'What stands out about Bati Profils is their commitment to reliability and service. Their team is responsive and understands the needs of large-scale construction projects.',
    'testimonials.author3': 'Engineering Consultant',
    'testimonials.location3': 'Brazzaville, Republic of Congo',

    // Featured Projects
    'projects.title': 'Featured Projects',
    'projects.seeMore': 'See more',
    'projects.explore': 'Explore our Projects',

    // Contractors
    'contractors.title': 'Why Contractors and Distributors Choose us?',
    'contractors.description': 'At Bati Profils, we combine advanced manufacturing, precision engineering, and strict quality control to deliver durable and efficient drywall profile systems.',
    'contractors.callFactory': 'Call our Factory',
    'contractors.downloadCatalogue': 'Download Catalogue',
    'contractors.collaborations': 'Collaborations',
    'contractors.trusted': 'Trusted Manufacturer in the CEMAC Region',

    // Partners
    'partners.title': 'Our Partners',
    'partners.heading': 'Expertise that works',
    'partners.headingAccent': 'together for your project.',
    'partners.description': 'Alongside trusted brands and specialists, we combine expertise and resources to deliver tailored solutions, from architectural design to engineering and construction.',
    'partners.iaboc.category': 'Global trade partner',
    'partners.iaboc.description': 'Over 20 years of construction experience, international partnerships and technical expertise supporting efficient, high-quality steel-frame building solutions.',
    'partners.iaboc.location': 'Karaman, Türkiye',
    'partners.cdm.category': 'Architectural consultants',
    'partners.cdm.description': 'Architectural expertise and value engineering that bring together cost efficiency, functionality and design quality in every building solution.',
    'partners.cdm.location': 'Karaman, Türkiye',
    'partners.ccs.category': 'Engineering consultants',
    'partners.ccs.description': 'Structural engineering, building services, infrastructure and utilities, geotechnics, hydraulics, energy and digital engineering: complementary skills for integrated projects.',
    'partners.ccs.location': 'Conakry, Guinea',
    'partners.visitWebsite': 'Visit website',
    'partners.contact': 'Contact the team',
    'partners.alsoAlongside': 'Also part of our partner network',

    // Footer
    'footer.cta': 'Ready to build your next project with confidence?',
    'footer.ctaDesc': 'We deliver reliable, high-performance drywall profile solutions for modern construction across Central Africa.',
    'footer.downloadCatalogue': 'Download our Catalogue',
    'footer.getInTouch': 'Get in Touch',
    'footer.aboutUs': 'About Us',
    'footer.companyProfile': 'Company profile',
    'footer.certifications': 'Technical Resources',
    'footer.media': 'Media',
    'footer.products': 'Products',
    'footer.contact': 'Contact',
    'footer.phone': '+237 6 90 12 11 35',

    // About Page - Hero
    'about.breadcrumb.home': 'Home',
    'about.breadcrumb.about': 'About Us',
    "about.hero.title": "Three divisions. One place to start.",
    "about.hero.description": "BATI PROFIL brings together construction products, residential and industrial construction, and irrigation solutions through BATI IRRIG. Based in Douala, our team is your contact for discussing your project.",
    'about.hero.established': 'EST. 2015',

    // About Page - Mission & Vision
    'about.mission.title': 'Our Mission',
    "about.mission.text": "Help customers define their material, building and irrigation requirements with clear product information and project-focused discussions.",
    'about.vision.title': 'Our Vision',
    "about.vision.text": "Connect the materials used on site with the buildings and irrigation projects they serve.",

    // About Page - Manufacturing Process
    'about.process.title': 'Our Manufacturing Process',
    'about.process.step1': 'Material Selection',
    'about.process.desc1': 'We source high-grade galvanized steel to ensure maximum corrosion resistance.',
    'about.process.step2': 'Precision Forming',
    'about.process.desc2': 'Using advanced roll-forming technology for exact dimensions and structural load capacity.',
    'about.process.step3': 'Supply Chain Logics',
    'about.process.desc3': 'Strategically distributed from our Douala hub to construction sites across Central Africa.',

    // About Page - Leadership & Regional Reach
    "about.leadership.title": "Based in Douala",
    "about.leadership.heading": "Tell us about your site.",
    "about.leadership.para1": "From plasterboards and metal profiles to residential, industrial and irrigation projects, start by sharing your needs with BATI PROFIL.",
    "about.leadership.para2": "Send your site location, plans and quantities so our team can discuss the appropriate division and next steps with you.",
    'about.leadership.button': 'Request Company Profile',

    // Contact Page
    "contact.directProcurement": "Your project",
    'contact.contactUs': 'Contact Us',
    "contact.heroDescription": "Contact us about construction products, a residential or industrial building, or a BATI IRRIG irrigation project. This form prepares your enquiry in WhatsApp.",
    'contact.headquartersOffice': 'Headquarters Office',
    "contact.officeDescription": "Reach our team in Douala to discuss materials, construction or irrigation.",
    'contact.callingDesk': 'Calling Desk',
    'contact.availabilityWindow': 'Availability Window',
    'contact.emailSubmittals': 'Email Submittals',
    'contact.plantLocation': 'Plant Location',
    'contact.hours': 'Mon - Fri: 8:00 AM – 4:30 PM',
    'contact.saturdayHours': 'Saturday: 9:00 AM – 1:00 PM',
    'contact.formFullName': 'Full Name',
    'contact.formEmail': 'Email',
    'contact.formProjectType': 'Project Type',
    'contact.formMessage': 'Message',
    'contact.formSubmit': 'Send Inquiry',
    'contact.formValidationAll': 'All required specification details must be completed before transmission.',
    'contact.formValidationEmail': 'Please enter a valid corporate email address.',
    'contact.formValidationMessage': 'Please provide a more detailed project quantity description (min. 10 characters).',

    // Floating WhatsApp
    'whatsapp.chatWithUs': 'Chat With Us',

    // Products Page
    'products.page.title': 'Technical',
    'products.page.titleHighlight': 'Catalog',
    'products.page.description': 'Metal profiles, plasterboards, plasters and finishing compounds for interior partitions, linings and ceilings.',
    'products.filter.label': 'Filter Products',
    'products.category.all': 'All',
    'products.category.partition': 'Partition',
    'products.category.ceiling': 'Ceiling',
    'products.category.cladding': 'Cladding',
    'products.category.systems': 'Systems',
    'products.category.plasterboards': 'Plasterboards',
    'products.category.plastersFinishing': 'Plasters & Finishing Compounds',
    'products.category.rigipsPlasters': 'Rigips Plasters',
    'products.category.empty': 'No products are listed in this category yet.',
    'products.action.quickSpec': 'Quick Spec',
    'products.action.downloadAsset': 'Download technical asset',
    'products.action.downloadAssetFr': 'Télécharger la fiche technique',

    // Projects Page
    'projects.page.subtitle': 'Projects & Design Studies',
    'projects.page.title': 'Our',
    'projects.page.titleHighlight': 'Projects',
    'projects.page.description': 'Explore residential, administrative, educational, architectural and engineering references through detailed presentations and captioned galleries.',
    'projects.filter.label': 'Sector Filter:',
    'projects.filter.all': 'All',
    'projects.filter.commercial': 'Commercial',
    'projects.filter.industrial': 'Industrial',
    'projects.filter.infrastructure': 'Infrastructure',

    // Blogs Page
    'blogs.page.subtitle': 'Company Insights',
    'blogs.page.title': 'Our',
    'blogs.page.titleHighlight': 'Blogs',
    'blogs.page.description': 'Stay informed with construction breakthroughs, steel manufacturing analysis, and official company announcements from Bati Profils.',
    'blogs.filter.all': 'All',
    'blogs.filter.allPosts': 'All Posts',
    'blogs.filter.technical': 'Technical',
    'blogs.filter.industryNews': 'Industry News',
    'blogs.filter.caseStudy': 'Case Study',
    'blogs.search.placeholder': 'Search articles & highlights...',

    // Resources Page
    'resources.page.subtitle': 'Technical Submittals',
    'resources.page.title': 'Technical',
    'resources.page.titleHighlight': 'Resources',
    'resources.page.description': 'Access and download structural data sheets, architectural design assets, compliance records, and configuration manuals for submittal approvals.',
    'resources.filter.all': 'All',
    'resources.filter.allDocuments': 'All Documents',
    'resources.filter.catalogues': 'Catalogues',
    'resources.filter.technicalData': 'Technical Data',
    'resources.filter.certificates': 'Certificates',
    'resources.filter.guides': 'Guides',
    'resources.search.placeholder': 'Search documentation files...',
    'resources.action.downloadAsset': 'Download Asset',
    'resources.empty.message': 'No technical documentation matching search parameters found.',
  },
  fr: {
    'gallery.title': 'Galerie de production',
    'gallery.explore': 'Explorer la galerie',
    // Home statistics
    'stats.title': 'Une expérience qui fait ses preuves',
    'stats.experience.label': 'Ans\nd’expérience',
    'stats.professionals.label': 'Professionnels\nqualifiés',
    'stats.network.value': 'Réseau',
    'stats.network.label': 'Partenariats\nmondiaux',
    'stats.projects.label': 'Gestion complète\ndes projets',
    // Navigation
    'nav.home': 'Accueil',
    'nav.about': 'À Propos',
    'nav.products': 'Produits',
    'nav.projects': 'Projets',
    'nav.resources': 'Ressources',
    'nav.blogs': 'Blogs',
    'nav.getInTouch': 'Contactez-Nous',
    'nav.english': 'English',
    'nav.french': 'Français',
    
    // Home Showcase
    'showcase.title1': 'Des Solutions Intelligentes pour les Systèmes Modernes.',
    'showcase.title2': 'Ingénierie Innovante pour le Commerce Global.',
    'showcase.title3': 'Développement Durable Local.',
    'showcase.description': 'Nous aidons à transformer les opportunités mondiales en développement local durable, du commerce international au financement des investissements et à la livraison complète de projets clés en main.',
    'showcase.exploreProjects': 'Explorez nos Projets',
    'showcase.getInTouch': 'Contactez-Nous',
    
    // Home About
    'about.title': 'À Propos de Nous',
    'about.profile': 'Profil',
    'about.gallery': 'Galerie de l\'Usine',
    'about.certifications': 'Nos Certifications',
    'about.description': 'Bati Profils est une entreprise de fabrication moderne spécialisée dans les systèmes de profilés de cloison sèche. Avec une technologie de production avancée et une équipe compétente, nous livrons des solutions de haute qualité, durables et rentables adaptées à l\'industrie de la construction. Basée à Douala, nous nous engageons à servir le Cameroun et le marché d\'Afrique centrale plus large avec des systèmes de construction fiables et innovants.',
    'about.galleryDesc': 'Explorez nos installations de production ultramodernes et nos machines avancées.',
    'about.certDesc': 'Notre engagement envers la qualité est soutenu par les normes internationales de l\'industrie.',
    'about.feature1': 'Livraison rapide partout en Afrique',
    'about.feature2': '5000+ Clients Satisfaits',
    'about.feature3': '20+ ans d\'Expérience Industrielle',
    'about.feature4': '100+ Employés',
    'about.learnMore': 'En savoir plus sur nous',

    // Hot Products
    'products.title': 'Produits Chauds',

    // Why Choose Products
    'choose.title': 'Pourquoi Choisir Nos Produits?',
    'choose.reason1': 'Fabrication de Précision',
    'choose.desc1': 'Qualité constante grâce à la technologie de production moderne',
    'choose.reason2': 'Applications Flexibles',
    'choose.desc2': 'Adapté aux cloisons, plafonds et systèmes de revêtement.',
    'choose.reason3': 'Rentabilité',
    'choose.desc3': 'Optimisé pour les performances, la durabilité et l\'abordabilité',
    'choose.downloadCatalogue': 'Téléchargez notre Catalogue',

    // Testimonials
    'testimonials.title': 'Ce Que Disent Nos Clients',
    'testimonials.quote1': 'Nous utilisons les systèmes de cloison sèche de Bati Profils sur plusieurs projets, et la qualité a été constamment excellente. Les profils sont solides, légers et très faciles à installer.',
    'testimonials.author1': 'Entreprise de Construction',
    'testimonials.location1': 'Douala, Cameroun',
    'testimonials.quote2': 'L\'expérience globale de travail avec Bati Profils a été très positive. De la qualité des produits aux délais de livraison, tout a été géré de manière professionnelle.',
    'testimonials.author2': 'Chef de Projet',
    'testimonials.location2': 'Libreville, Gabon',
    'testimonials.quote3': 'Ce qui se démarque chez Bati Profils, c\'est leur engagement envers la fiabilité et le service. Leur équipe est réactive et comprend les besoins des grands projets de construction.',
    'testimonials.author3': 'Consultant en Ingénierie',
    'testimonials.location3': 'Brazzaville, République du Congo',

    // Featured Projects
    'projects.title': 'Projets en Vedette',
    'projects.seeMore': 'Voir plus',
    'projects.explore': 'Explorez nos Projets',

    // Contractors
    'contractors.title': 'Pourquoi les Entrepreneurs et les Distributeurs Nous Choisissent?',
    'contractors.description': 'Chez Bati Profils, nous combinons la fabrication avancée, l\'ingénierie de précision et le contrôle de qualité strict pour fournir des systèmes de profilés de cloison sèche durables et efficaces.',
    'contractors.callFactory': 'Appelez Notre Usine',
    'contractors.downloadCatalogue': 'Télécharger le Catalogue',
    'contractors.collaborations': 'Collaborations',
    'contractors.trusted': 'Fabricant de Confiance dans la Région CEMAC',

    // Partners
    'partners.title': 'Nos Partenaires',
    'partners.heading': 'Des expertises réunies',
    'partners.headingAccent': 'pour vos projets.',
    'partners.description': 'Aux côtés de marques et de spécialistes de confiance, nous réunissons expertises et ressources pour des solutions adaptées, de la conception architecturale à l’ingénierie et à la construction.',
    'partners.iaboc.category': 'Partenaire commercial international',
    'partners.iaboc.description': 'Plus de 20 ans d’expérience dans la construction, des partenariats internationaux et une expertise technique au service de bâtiments à ossature métallique performants et de qualité.',
    'partners.iaboc.location': 'Karaman, Turquie',
    'partners.cdm.category': 'Conseil en architecture',
    'partners.cdm.description': 'Une expertise architecturale et une ingénierie de la valeur qui concilient maîtrise des coûts, fonctionnalité et qualité de conception pour chaque bâtiment.',
    'partners.cdm.location': 'Karaman, Turquie',
    'partners.ccs.category': 'Conseil en ingénierie',
    'partners.ccs.description': 'Structures, équipements techniques du bâtiment, infrastructures et réseaux, géotechnique, hydraulique, énergie et ingénierie numérique : des compétences complémentaires pour des projets intégrés.',
    'partners.ccs.location': 'Conakry, Guinée',
    'partners.visitWebsite': 'Visiter le site',
    'partners.contact': 'Contacter l’équipe',
    'partners.alsoAlongside': 'Également à nos côtés',

    // Footer
    'footer.cta': 'Prêt à construire votre prochain projet en confiance?',
    'footer.ctaDesc': 'Nous livrons des solutions de profilés de cloison sèche fiables et performantes pour la construction moderne en Afrique centrale.',
    'footer.downloadCatalogue': 'Télécharger notre Catalogue',
    'footer.getInTouch': 'Contactez-Nous',
    'footer.aboutUs': 'À Propos de Nous',
    'footer.companyProfile': 'Profil de l\'Entreprise',
    'footer.certifications': 'Certifications',
    'footer.media': 'Médias',
    'footer.products': 'Produits',
    'footer.contact': 'Contact',
    'footer.phone': '+237 6 90 12 11 35',

    // About Page - Hero
    'about.breadcrumb.home': 'Accueil',
    'about.breadcrumb.about': 'À Propos',
    "about.hero.title": "Trois pôles. Un point de départ.",
    "about.hero.description": "BATI PROFIL réunit les produits de construction, la construction résidentielle et industrielle, et les solutions d’irrigation BATI IRRIG. Notre équipe à Douala est votre interlocuteur pour échanger sur votre projet.",
    'about.hero.established': 'DEPUIS 2015',

    // About Page - Mission & Vision
    'about.mission.title': 'Notre Mission',
    "about.mission.text": "Accompagner la définition des besoins en matériaux, construction et irrigation grâce à une information produit claire et des échanges centrés sur chaque projet.",
    'about.vision.title': 'Notre Vision',
    "about.vision.text": "Relier les matériaux utilisés sur les chantiers aux projets de construction et d’irrigation qu’ils accompagnent.",

    // About Page - Manufacturing Process
    'about.process.title': 'Notre Processus de Fabrication',
    'about.process.step1': 'Sélection des Matériaux',
    'about.process.desc1': 'Nous approvisionnons de l\'acier galvanisé de haute qualité pour assurer une résistance maximale à la corrosion.',
    'about.process.step2': 'Profilage de Précision',
    'about.process.desc2': 'Utilisation de la technologie de profilage avancée pour des dimensions exactes et une capacité de charge structurelle.',
    'about.process.step3': 'Logistique de Chaîne d\'Approvisionnement',
    'about.process.desc3': 'Distribuée stratégiquement depuis notre centre de Douala vers les sites de construction en Afrique centrale.',

    // About Page - Leadership & Regional Reach
    "about.leadership.title": "Basés à Douala",
    "about.leadership.heading": "Parlons de votre chantier.",
    "about.leadership.para1": "Des plaques de plâtre et profilés métalliques aux projets résidentiels, industriels et d’irrigation, commencez par partager vos besoins avec BATI PROFIL.",
    "about.leadership.para2": "Indiquez la localisation, les plans et les quantités afin que notre équipe puisse vous orienter vers le pôle concerné et échanger sur les prochaines étapes.",
    'about.leadership.button': 'Demander le Profil de l\'Entreprise',

    // Contact Page
    "contact.directProcurement": "Votre projet",
    'contact.contactUs': 'Nous Contacter',
    "contact.heroDescription": "Contactez-nous pour des matériaux, une construction résidentielle ou industrielle, ou un projet d’irrigation BATI IRRIG. Ce formulaire prépare votre demande dans WhatsApp.",
    'contact.headquartersOffice': 'Bureau Siège',
    "contact.officeDescription": "Contactez notre équipe à Douala pour vos besoins en matériaux, construction ou irrigation.",
    'contact.callingDesk': 'Bureau Téléphonique',
    'contact.availabilityWindow': 'Fenêtre de Disponibilité',
    'contact.emailSubmittals': 'Soumissions par Email',
    'contact.plantLocation': 'Localisation de l\'Usine',
    'contact.hours': 'Lun - Ven: 8h00 - 16h30',
    'contact.saturdayHours': 'Samedi: 9h00 - 13h00',
    'contact.formFullName': 'Nom Complet',
    'contact.formEmail': 'Email',
    'contact.formProjectType': 'Type de Projet',
    'contact.formMessage': 'Message',
    'contact.formSubmit': 'Envoyer la Demande',
    'contact.formValidationAll': 'Tous les détails de spécification requis doivent être complétés avant la transmission.',
    'contact.formValidationEmail': 'Veuillez entrer une adresse e-mail professionnelle valide.',
    'contact.formValidationMessage': 'Veuillez fournir une description de quantité de projet plus détaillée (min. 10 caractères).',

    // Floating WhatsApp
    'whatsapp.chatWithUs': 'Discutez avec Nous',

    // Products Page
    'products.page.title': 'Technique',
    'products.page.titleHighlight': 'Catalogue',
    'products.page.description': 'Profilés métalliques, plaques de plâtre, plâtres et enduits de finition pour vos cloisons, doublages et plafonds intérieurs.',
    'products.filter.label': 'Filtrer les Produits',
    'products.category.all': 'Tous',
    'products.category.partition': 'Cloisons',
    'products.category.ceiling': 'Plafonds',
    'products.category.cladding': 'Revêtement',
    'products.category.systems': 'Systèmes',
    'products.category.plasterboards': 'Plaques de plâtre',
    'products.category.plastersFinishing': 'Plâtres et enduits de finition',
    'products.category.rigipsPlasters': 'Plâtres Rigips',
    'products.category.empty': 'Aucun produit n’est encore répertorié dans cette catégorie.',
    'products.action.quickSpec': 'Spécification Rapide',
    'products.action.downloadAsset': 'Télécharger la fiche technique',
    'products.action.downloadAssetFr': 'Télécharger la fiche technique',

    // Projects Page
    'projects.page.subtitle': 'Réalisations et études',
    'projects.page.title': 'Nos',
    'projects.page.titleHighlight': 'Projets',
    'projects.page.description': 'Découvrez des références résidentielles, administratives, éducatives, architecturales et d’ingénierie à travers des présentations détaillées et des galeries commentées.',
    'projects.filter.label': 'Filtre Secteur:',
    'projects.filter.all': 'Tous',
    'projects.filter.commercial': 'Commercial',
    'projects.filter.industrial': 'Industriel',
    'projects.filter.infrastructure': 'Infrastructure',

    // Blogs Page
    'blogs.page.subtitle': 'Aperçus de l\'Entreprise',
    'blogs.page.title': 'Nos',
    'blogs.page.titleHighlight': 'Blogs',
    'blogs.page.description': 'Restez informé avec les percées en construction, l\'analyse de la fabrication de l\'acier et les annonces officielles de l\'entreprise de Bati Profils.',
    'blogs.filter.all': 'Tous',
    'blogs.filter.allPosts': 'Tous les Articles',
    'blogs.filter.technical': 'Technique',
    'blogs.filter.industryNews': 'Actualités de l\'Industrie',
    'blogs.filter.caseStudy': 'Étude de Cas',
    'blogs.search.placeholder': 'Rechercher des articles et points forts...',

    // Resources Page
    'resources.page.subtitle': 'Soumissions Techniques',
    'resources.page.title': 'Ressources',
    'resources.page.titleHighlight': 'Techniques',
    'resources.page.description': 'Accédez et téléchargez les fiches techniques structurelles, les documentations de conception, les registres de conformité et les manuels de configuration.',
    'resources.filter.all': 'Tous',
    'resources.filter.allDocuments': 'Tous les Documents',
    'resources.filter.catalogues': 'Catalogues',
    'resources.filter.technicalData': 'Données Techniques',
    'resources.filter.certificates': 'Certificats',
    'resources.filter.guides': 'Guides',
    'resources.search.placeholder': 'Rechercher des documents...',
    'resources.action.downloadAsset': 'Télécharger l\'élément',
    'resources.empty.message': 'Aucune documentation technique ne correspond aux paramètres de recherche.',
  },
};

let fallbackLanguage: Language = 'fr';
function readLanguage(): Language {
  try {
    const saved = localStorage.getItem('language');
    return saved === 'en' || saved === 'fr' ? saved : fallbackLanguage;
  } catch { return fallbackLanguage; }
}
function subscribeLanguage(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener('language-change', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('language-change', callback);
  };
}
const serverLanguage = (): Language => 'fr';
export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const language = useSyncExternalStore(subscribeLanguage, readLanguage, serverLanguage);
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  const setLanguage = (lang: Language) => {
    fallbackLanguage = lang;
    try { localStorage.setItem('language', lang); } catch { /* Keep language switching available when storage is blocked. */ }
    window.dispatchEvent(new Event('language-change'));
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
