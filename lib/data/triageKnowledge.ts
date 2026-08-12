export interface TriageScenario {
  id: string;
  category: 'Toxic Ingestion' | 'Respiratory & Breathing' | 'Trauma & Pain' | 'Gastrointestinal' | 'Neurological' | 'Urinary / Bladder';
  title: string;
  keywords: string[];
  severity: 'CRITICAL_EMERGENCY' | 'URGENT_VET_VISIT' | 'MONITOR_AND_HOME_CARE';
  immediateActions: string[];
  whatToAvoid: string[];
  relevantMeds: string[];
  veterinaryExplanation: string;
}

export const TRIAGE_KNOWLEDGE: TriageScenario[] = [
  {
    id: 'tri-chocolate',
    category: 'Toxic Ingestion',
    title: 'Chocolate Ingestion in Dogs (Theobromine Toxicity)',
    keywords: ['chocolate', 'cocoa', 'baking chocolate', 'dark chocolate', 'brownie', 'm&m', 'candy'],
    severity: 'CRITICAL_EMERGENCY',
    immediateActions: [
      'Find the packaging: Note the exact type of chocolate (Dark / Cocoa powder is 10x more toxic than Milk chocolate) and pet weight.',
      'Call Pet Poison Hotline or bring pet to the nearest 24/7 veterinary ER if dark chocolate or high amount.',
      'Do NOT induce vomiting with hydrogen peroxide unless specifically instructed by a licensed veterinarian (risk of aspiration pneumonia).'
    ],
    whatToAvoid: ['Do NOT wait for seizures or heart arrhythmias before seeking veterinary help.'],
    relevantMeds: ['Activated Charcoal with Sorbitol', 'IV Fluid Support', 'Pro-Pectalin'],
    veterinaryExplanation: 'Theobromine and caffeine in cocoa stimulate the central nervous system, constrict blood vessels, and overwork the canine myocardium.'
  },
  {
    id: 'tri-grapes-raisins',
    category: 'Toxic Ingestion',
    title: 'Grapes / Raisins Ingestion (Tartaric Acid Acute Renal Failure)',
    keywords: ['grape', 'grapes', 'raisin', 'raisins', 'sultana', 'currant'],
    severity: 'CRITICAL_EMERGENCY',
    immediateActions: [
      'Even a single grape or raisin can cause idiosyncratic acute kidney failure in dogs of any size.',
      'Seek emergency veterinary hospital care immediately within 2 hours for gastric decontamination and IV renal diuresis.'
    ],
    whatToAvoid: ['Never adopt a "wait and see" approach with grape ingestion.'],
    relevantMeds: ['Denamarin SAMe', 'Fluid Therapy'],
    veterinaryExplanation: 'Tartaric acid in grapes causes acute proximal renal tubular necrosis in susceptible canines within 24 to 72 hours.'
  },
  {
    id: 'tri-cat-urinary-blockage',
    category: 'Urinary / Bladder',
    title: 'Male Cat Straining in Litterbox (Feline Urethral Obstruction)',
    keywords: ['cat straining', 'litter box', 'crying in litter', 'licking penis', 'cat not peeing', 'urinary blockage'],
    severity: 'CRITICAL_EMERGENCY',
    immediateActions: [
      'Check if urine is actually coming out or only tiny drops with cries of pain.',
      'If NO urine is passing, this is a fatal life-threatening emergency (urethral plug). Bladder rupture and potassium cardiac arrest can occur within 24 hours.',
      'RUSH to emergency hospital immediately for catheterization.'
    ],
    whatToAvoid: ['Never give human pain medications like Tylenol/Paracetamol to cats (100% fatal).'],
    relevantMeds: ['Royal Canin Urinary S/O', 'Buprenorphine Vet', 'Prazosin'],
    veterinaryExplanation: 'Urethral obstruction in male cats leads to hyperkalemia, acute post-renal azotemia, and bladder wall necrosis.'
  },
  {
    id: 'tri-vomiting-diarrhea',
    category: 'Gastrointestinal',
    title: 'Acute Vomiting & Diarrhea (Gastroenteritis)',
    keywords: ['vomit', 'vomiting', 'diarrhea', 'loose stool', 'upset stomach', 'yellow foam'],
    severity: 'URGENT_VET_VISIT',
    immediateActions: [
      'Withhold regular heavy food for 4-6 hours while offering small sips of clean water or electrolytes.',
      'Introduce a bland diet: Boiled white rice with skinless boiled chicken breast in small portions.',
      'Administer pet probiotic paste (Pro-Pectalin) to coat intestinal lining.'
    ],
    whatToAvoid: ['Do NOT give greasy meat, bones, milk, or human anti-diarrheal Imodium without vet verification.'],
    relevantMeds: ['Pro-Pectalin Oral Paste', 'Cerenia Anti-Emetic', 'Denamarin'],
    veterinaryExplanation: 'Dietary indiscretion or viral enteritis causes mucosal inflammation; monitor for blood in stool or lethargy which warrants urgent vet attention.'
  },
  {
    id: 'tri-fleas-ticks',
    category: 'Trauma & Pain',
    title: 'Flea Infestation, Tick Bite or Hot Spot Itching',
    keywords: ['flea', 'fleas', 'tick', 'ticks', 'itching', 'scratching', 'chewing paws', 'hot spot', 'flea dirt'],
    severity: 'MONITOR_AND_HOME_CARE',
    immediateActions: [
      'Administer high-efficacy oral isoxazoline (Bravecto or Simparica Trio) to kill fleas and ticks within 2 to 4 hours.',
      'For acute allergic itch flare-up, use Apoquel (Oclacitinib) under veterinary guidance.',
      'Wash all bedding in hot water and vacuum home flooring thoroughly.'
    ],
    whatToAvoid: ['Never use Permethrin/dog flea products on cats (causes fatal tremors in felines).'],
    relevantMeds: ['Bravecto Chewable', 'Simparica Trio', 'Apoquel Tablets', 'Revolution Plus for Cats'],
    veterinaryExplanation: 'Flea saliva causes Flea Allergy Dermatitis (FAD), triggering severe pruritus, secondary staph pyoderma, and tapeworm transmission.'
  }
];
