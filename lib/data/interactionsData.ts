import { DrugInteraction } from '../types';

export const DRUG_INTERACTIONS: DrugInteraction[] = [
  {
    id: 'int-1',
    drug1: 'Rimadyl (Carprofen)',
    drug2: 'Metacam (Meloxicam)',
    severity: 'Severe Contraindication',
    effect: 'Severe Gastrointestinal Ulceration, Perforation & Acute Renal Failure',
    clinicalAdvice: 'NEVER administer two NSAIDs concurrently. Requires a mandatory 5 to 7 day "washout" period between switching from Carprofen to Meloxicam or vice versa.',
    speciesAffected: ['Dog', 'Cat']
  },
  {
    id: 'int-2',
    drug1: 'Rimadyl (Carprofen)',
    drug2: 'Prednisone / Corticosteroids',
    severity: 'Severe Contraindication',
    effect: 'Gastrointestinal Ulceration, Stomach Bleeding & Peritonitis',
    clinicalAdvice: 'Combining NSAIDs with steroids exponentially multiplies gastrointestinal ulcer risk. Requires 7-day washout period between steroid discontinuation and NSAID therapy.',
    speciesAffected: ['Dog', 'Cat', 'Horse']
  },
  {
    id: 'int-3',
    drug1: 'Vetmedin (Pimobendan)',
    drug2: 'Furosemide (Lasix)',
    severity: 'Safe',
    effect: 'Synergistic Heart Failure Management',
    clinicalAdvice: 'Commonly co-prescribed as first-line standard of care for congestive heart failure in dogs (ACVIM Stage C/D guidelines). Ensure kidney values and electrolytes are checked periodically.',
    speciesAffected: ['Dog', 'Cat']
  },
  {
    id: 'int-4',
    drug1: 'Clavamox (Amoxicillin-Clavulanate)',
    drug2: 'Pro-Pectalin Probiotics',
    severity: 'Caution / Monitor',
    effect: 'Probiotic Bacteria Inactivation by Antibiotic',
    clinicalAdvice: 'Space administration of the probiotic at least 2 to 3 hours apart from the oral antibiotic dose to avoid killing the beneficial probiotic strains.',
    speciesAffected: ['Dog', 'Cat']
  },
  {
    id: 'int-5',
    drug1: 'Apoquel (Oclacitinib)',
    drug2: 'Cytopoint (Lokivetmab)',
    severity: 'Safe',
    effect: 'Multi-Pathway Atopic Dermatitis Relief',
    clinicalAdvice: 'Safe to combine Cytopoint injections with short-term oral Apoquel during severe acute flare-ups under veterinary supervision.',
    speciesAffected: ['Dog']
  },
  {
    id: 'int-6',
    drug1: 'Bravecto (Fluralaner)',
    drug2: 'Simparica Trio',
    severity: 'Severe Contraindication',
    effect: 'Isoxazoline Class Overdose & Neurological Toxicity Risk',
    clinicalAdvice: 'Do not combine two isoxazoline flea/tick preventive medications. Both Fluralaner and Sarolaner work on the same GABA-gated chloride channel pathways.',
    speciesAffected: ['Dog', 'Cat']
  },
  {
    id: 'int-7',
    drug1: 'Gabapentin',
    drug2: 'Rimadyl (Carprofen)',
    severity: 'Safe',
    effect: 'Multimodal Pain Synergism',
    clinicalAdvice: 'Excellent multimodal analgesia combination for chronic osteoarthritis and post-operative orthopedic recovery. Monitor for mild sedation in first 48 hours.',
    speciesAffected: ['Dog', 'Cat']
  },
  {
    id: 'int-8',
    drug1: 'Denamarin (SAMe)',
    drug2: 'Galliprant',
    severity: 'Safe',
    effect: 'Hepatoprotective Joint Relief',
    clinicalAdvice: 'Denamarin provides antioxidant liver support while Galliprant manages EP4 receptor pain. Safe and recommended for senior arthritic patients.',
    speciesAffected: ['Dog']
  }
];
