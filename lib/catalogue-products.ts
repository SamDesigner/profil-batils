// Product information and original images from the supplied French catalogue, pages 10–12.
// Pages 13–14 contain branding only. Keep the source page numbers for traceability.
const boardLabels = { en: ['Thickness', 'Panel size'], fr: ['Épaisseur', 'Format'] } as const;
const plasterLabels = { en: ['Bag weight', 'Reference'], fr: ['Poids du sac', 'Référence'] } as const;
const boardFile = '/documents/products/plasterboards-fr.pdf';
const finishingFile = '/documents/products/plasters-finishing-fr.pdf';
const rigipsFile = '/documents/products/rigips-plasters-fr.pdf';

export const catalogueProducts = [
  {
    id: 'standard-rx', name: 'Standard BA13 plasterboard — RX', nameFr: 'Plaque BA13 standard — RX',
    category: 'Plasterboards', src: '/images/catalogue-products/standard-rx.webp',
    thickness: '12.5 mm', thicknessFr: '12,5 mm', flange: '1 200 × 2 400 mm',
    specLabels: boardLabels, sourcePage: 10,
    description: 'Standard plasterboard for dry interior rooms, including homes and offices. Suitable for partitions, wall linings and ceilings on metal framing. Each panel covers 2.88 m².',
    descriptionFr: 'Plaque standard pour les pièces sèches : logements, bureaux et espaces intérieurs. Applications : cloisons de séparation, doublages muraux et plafonds sur ossature métallique. Chaque plaque couvre 2,88 m².',
    files: { en: boardFile, fr: boardFile },
  },
  {
    id: 'hydrofuge-wrx', name: 'Moisture-resistant BA13 plasterboard — WRX', nameFr: 'Plaque BA13 hydrofuge — WRX',
    category: 'Plasterboards', src: '/images/catalogue-products/hydrofuge-wrx.webp',
    thickness: '12.5 mm', thicknessFr: '12,5 mm', flange: '1 200 × 2 400 mm',
    specLabels: boardLabels, sourcePage: 10,
    description: 'Reduced-water-absorption plasterboard for humid interiors such as bathrooms, kitchens and washrooms. Use an appropriate waterproofing system in areas exposed to splashing water. Each panel covers 2.88 m².',
    descriptionFr: 'Plaque à absorption d’eau réduite pour les locaux intérieurs humides : salles de bains, cuisines et sanitaires. Prévoir un système d’étanchéité adapté dans les zones exposées aux projections d’eau. Chaque plaque couvre 2,88 m².',
    files: { en: boardFile, fr: boardFile },
  },
  {
    id: 'joint-plaster', name: 'Joint plaster', nameFr: 'Plâtre à joints',
    category: 'PlastersFinishing', src: '/images/catalogue-products/joint-plaster.webp',
    thickness: '25 kg', flange: 'ABS', specLabels: plasterLabels, sourcePage: 11,
    description: 'For treating joints between plasterboards with suitable joint tape and covering screw heads. Prepares a continuous surface before finishing. Follow the manufacturer’s technical sheet for preparation, mixing, coverage and drying; confirm packaging and availability when ordering.',
    descriptionFr: 'Pour le traitement des joints entre plaques de plâtre, avec une bande adaptée, et le recouvrement des têtes de vis. Prépare une surface continue avant la finition. Préparation, dosage, consommation et séchage : suivre la fiche technique du fabricant. Conditionnement et disponibilité à confirmer à la commande.',
    files: { en: finishingFile, fr: finishingFile },
  },
  {
    id: 'm95-plaster', name: 'M95 plaster', nameFr: 'Plâtre d’enduit M95',
    category: 'PlastersFinishing', src: '/images/catalogue-products/m95-plaster.webp',
    thickness: '35 kg', flange: 'M95', specLabels: plasterLabels, sourcePage: 11,
    description: 'Gypsum plaster for mechanical application on compatible interior walls and ceilings. Levels and evens out surfaces before finishing. The photographed pack is 35 kg. Follow the manufacturer’s technical sheet and confirm packaging and availability when ordering.',
    descriptionFr: 'Enduit de plâtre pour application mécanique sur murs et plafonds intérieurs compatibles. Permet de dresser et de régulariser les supports avant la finition. Sac de 35 kg pour le modèle photographié. Suivre la fiche technique du fabricant ; conditionnement et disponibilité à confirmer à la commande.',
    files: { en: finishingFile, fr: finishingFile },
  },
  {
    id: 'satin-finishing-plaster', name: 'Satin finishing plaster', nameFr: 'Plâtre de finition satiné',
    category: 'PlastersFinishing', src: '/images/catalogue-products/satin-finishing-plaster.webp',
    thickness: '25 kg', flange: 'ABS Satin', specLabels: plasterLabels, sourcePage: 11,
    description: 'Fine finishing plaster for smoothing interior surfaces. Apply over a suitable substrate to achieve a smooth finish before painting. Follow the manufacturer’s technical sheet for preparation, mixing, coverage and drying; confirm packaging and availability when ordering.',
    descriptionFr: 'Enduit fin pour le lissage des surfaces intérieures. S’applique en finition sur un support adapté pour obtenir une surface lisse avant peinture. Préparation, dosage, consommation et séchage : suivre la fiche technique du fabricant. Conditionnement et disponibilité à confirmer à la commande.',
    files: { en: finishingFile, fr: finishingFile },
  },
  {
    id: 'rigips-maklux', name: 'RIGIPS Maklux plaster', nameFr: 'Plâtre d’enduit RIGIPS Maklux',
    category: 'RigipsPlasters', src: '/images/catalogue-products/rigips-maklux.webp',
    thickness: '35 kg', flange: 'RIGIPS Maklux', specLabels: plasterLabels, sourcePage: 12,
    description: 'For plastering and levelling compatible interior walls and ceilings. Mechanically applied according to the manufacturer’s instructions. Consult the product technical sheet for mixing, suitable substrates, coverage and drying; confirm availability.',
    descriptionFr: 'Pour enduire et régulariser les murs et plafonds intérieurs sur supports compatibles. Application mécanique selon les prescriptions du fabricant. Dosage, supports, consommation et séchage : consulter la fiche technique du produit. Disponibilité à confirmer.',
    files: { en: rigipsFile, fr: rigipsFile },
  },
  {
    id: 'rigips-saten', name: 'RIGIPS Saten finishing plaster', nameFr: 'Plâtre de finition satiné RIGIPS Saten',
    category: 'RigipsPlasters', src: '/images/catalogue-products/rigips-saten.webp',
    thickness: '25 kg', flange: 'RIGIPS Saten', specLabels: plasterLabels, sourcePage: 12,
    description: 'For the final smoothing of interior surfaces before painting and decoration. Consult the product technical sheet for mixing, suitable substrates, coverage and drying; confirm availability.',
    descriptionFr: 'Pour le lissage final des surfaces intérieures. Prépare un support lisse avant les travaux de peinture et de décoration. Dosage, supports, consommation et séchage : consulter la fiche technique du produit. Disponibilité à confirmer.',
    files: { en: rigipsFile, fr: rigipsFile },
  },
  {
    id: 'rigips-derztek', name: 'RIGIPS Derztek joint plaster', nameFr: 'Plâtre à joints RIGIPS Derztek',
    category: 'RigipsPlasters', src: '/images/catalogue-products/rigips-derztek.webp',
    thickness: '25 kg', flange: 'RIGIPS Derztek', specLabels: plasterLabels, sourcePage: 12,
    description: 'For filling and finishing plasterboard joints with suitable tape, following the manufacturer’s instructions. Consult the product technical sheet for mixing, substrates, coverage and drying; confirm availability.',
    descriptionFr: 'Pour le remplissage et la finition des joints entre plaques de plâtre, avec une bande adaptée, conformément aux prescriptions du fabricant. Dosage, supports, consommation et séchage : consulter la fiche technique du produit. Disponibilité à confirmer.',
    files: { en: rigipsFile, fr: rigipsFile },
  },
] as const;
