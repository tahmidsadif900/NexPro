import { NextResponse } from 'next/server';
import { TRIAGE_KNOWLEDGE } from '@/lib/data/triageKnowledge';
import { DRUG_INTERACTIONS } from '@/lib/data/interactionsData';

export async function POST(request: Request) {
  try {
    const { query, petSpecies, petAge, petWeight } = await request.json();
    const cleanQuery = (query || '').toLowerCase();

    // Check against triage knowledge base
    const matchedScenario = TRIAGE_KNOWLEDGE.find(t => 
      t.keywords.some(k => cleanQuery.includes(k)) || cleanQuery.includes(t.title.toLowerCase())
    );

    // Check against interactions
    const matchedInteraction = DRUG_INTERACTIONS.find(i => 
      cleanQuery.includes(i.drug1.toLowerCase().split(' ')[0]) && cleanQuery.includes(i.drug2.toLowerCase().split(' ')[0])
    );

    let triageLevel: 'EMERGENCY_NOW' | 'VET_VISIT_SOON' | 'HOME_CARE_SAFE' = 'HOME_CARE_SAFE';
    let responseText = '';
    let recommendations: string[] = [];
    let suggestedMedications: string[] = [];

    if (matchedScenario) {
      if (matchedScenario.severity === 'CRITICAL_EMERGENCY') {
        triageLevel = 'EMERGENCY_NOW';
      } else if (matchedScenario.severity === 'URGENT_VET_VISIT') {
        triageLevel = 'VET_VISIT_SOON';
      } else {
        triageLevel = 'HOME_CARE_SAFE';
      }

      responseText = `**${matchedScenario.title}**\n\n${matchedScenario.veterinaryExplanation}`;
      recommendations = matchedScenario.immediateActions;
      suggestedMedications = matchedScenario.relevantMeds;
    } else if (matchedInteraction) {
      triageLevel = matchedInteraction.severity === 'Severe Contraindication' ? 'EMERGENCY_NOW' : 'VET_VISIT_SOON';
      responseText = `**Drug Interaction Warning: ${matchedInteraction.drug1} + ${matchedInteraction.drug2}**\n\nSeverity: **${matchedInteraction.severity}**\nClinical Effect: ${matchedInteraction.effect}\n\nVeterinary Guidance: ${matchedInteraction.clinicalAdvice}`;
      recommendations = [
        'Do not administer these two medications together without written veterinary guidance.',
        'Contact your prescribing veterinarian or pharmacist for an alternative protocol.',
      ];
    } else {
      // General intelligent assistant guidance
      if (cleanQuery.includes('flea') || cleanQuery.includes('tick') || cleanQuery.includes('scratch')) {
        triageLevel = 'HOME_CARE_SAFE';
        responseText = `For flea and tick control in ${petSpecies || 'dogs and cats'}, the gold standard veterinary protocol is oral Isoxazolines (such as Bravecto or Simparica Trio for dogs, or Revolution Plus spot-on for cats). These eliminate adult fleas within 2 hours and break the flea life cycle without toxic environmental sprays.`;
        recommendations = [
          'Administer Bravecto Chewable (lasts 12 weeks) or Simparica Trio (monthly).',
          'Wash pet bedding in hot water (above 60°C) and vacuum home carpets.',
          'If severe itching with red spots is present, consult for Apoquel or topical soothing sprays.'
        ];
        suggestedMedications = ['Bravecto Chewable', 'Simparica Trio', 'Revolution Plus for Cats'];
      } else if (cleanQuery.includes('diarrhea') || cleanQuery.includes('vomit') || cleanQuery.includes('stomach')) {
        triageLevel = 'VET_VISIT_SOON';
        responseText = `Gastrointestinal upset in ${petSpecies || 'pets'} can be triggered by dietary indiscretion, sudden food transitions, or infections. Immediate mucosal coating with Kaolin-Pectin and probiotics helps restore gut flora balance.`;
        recommendations = [
          'Offer a bland diet of boiled plain white rice and boiled boneless chicken.',
          'Administer Pro-Pectalin oral paste to absorb toxins and firm up stool.',
          'If vomiting persists more than 24 hours or you notice dark coffee-ground blood, take your pet to the nearest emergency hospital immediately.'
        ];
        suggestedMedications = ['Pro-Pectalin Oral Paste', 'Denamarin SAMe', 'Cerenia'];
      } else if (cleanQuery.includes('joint') || cleanQuery.includes('limp') || cleanQuery.includes('arthritis') || cleanQuery.includes('stiff')) {
        triageLevel = 'HOME_CARE_SAFE';
        responseText = `Mobility stiffness in aging pets is frequently related to progressive osteoarthritis. A multi-modal approach combining joint nutraceuticals (Glucosamine, Chondroitin, MSM) with non-steroidal anti-inflammatories provides dramatic relief.`;
        recommendations = [
          'Start daily Cosequin DS Plus MSM chewables to rebuild cartilage matrix.',
          'For acute flare-ups, veterinarian-prescribed Rimadyl or Galliprant reduces inflammation.',
          'Provide non-slip orthopedic rugs on hardwood floors and avoid high jumping.'
        ];
        suggestedMedications = ['Cosequin DS Plus MSM', 'Rimadyl Chewable', 'Galliprant EP4 Tablets'];
      } else {
        triageLevel = 'HOME_CARE_SAFE';
        responseText = `Thank you for consulting PetMediCare AI Vet Triage. For ${petSpecies || 'companion animals'}, preventative medicine, regular parasite prophylaxis, and balanced clinical nutrition are key to a long healthy life.`;
        recommendations = [
          'Keep your pet current on flea, tick, and heartworm preventative regimens.',
          'Ensure fresh water is always available and keep emergency vet contact numbers handy.',
          'Schedule an online tele-consultation if symptoms persist.'
        ];
        suggestedMedications = ['Bravecto Chewable', 'Cosequin DS Plus MSM', 'Denamarin SAMe'];
      }
    }

    return NextResponse.json({
      success: true,
      triageLevel,
      responseText,
      recommendations,
      suggestedMedications,
      disclaimer: 'PetMediCare AI Triage provides supportive information only and does not replace in-person physical clinical examination by a licensed veterinary practitioner.'
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'AI Triage service error' }, { status: 500 });
  }
}
