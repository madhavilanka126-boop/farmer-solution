import {
  DEMO_DISEASE_PRESETS,
  DEMO_GOVT_SCHEMES,
  DEMO_MARKET_PRICES,
  DEMO_PROTECTION_METHODS,
  DEMO_WEATHER_WEEK,
} from '../data/demoData';
import {
  CropRecommendationInput,
  CropRecommendationResult,
  DiseaseAnalysisResult,
  GovtScheme,
  Language,
  MarketPriceEntry,
  ProtectionMethod,
  WeatherDay,
} from '../types/farmer';

/**
 * Modular Agricultural Service Layer
 * ----------------------------------
 * Currently backed by clearly labelled Demo Prototype Data.
 * Replace each method with real API calls (Gemini AI, Agmarknet, IMD Weather, Backend DB)
 * without changing UI components.
 */

export function getDemoCropRecommendations(
  input: CropRecommendationInput
): CropRecommendationResult[] {
  const results: CropRecommendationResult[] = [];

  if (input.season === 'kharif') {
    if (input.waterAvailability === 'high' || input.soilType === 'alluvial' || input.soilType === 'clay') {
      results.push({
        id: 'rec-paddy',
        cropName: { en: 'Paddy (Rice)', te: 'వరి (ధాన్యం)' },
        suitability: { en: 'High Suitability (Demo)', te: 'అధిక అనుకూలం (డెమో)' },
        sowingWindow: { en: 'June – July', te: 'జూన్ – జూలై' },
        durationDays: '120–135 days',
        waterNeed: { en: 'High', te: 'ఎక్కువ' },
        fertilizerTip: {
          en: 'Split nitrogen in 3 doses; apply basal phosphorus & zinc.',
          te: 'నత్రజనిని 3 విడతలుగా వేయండి; ప్రాథమిక దశలో ఫాస్పరస్ & జింక్ వాడండి.',
        },
        expectedYieldDemo: {
          en: '24–28 bags/acre (Sample range)',
          te: 'ఎకరాకు 24–28 బస్తాలు (నమూనా అంచనా)',
        },
        rationale: {
          en: 'Alluvial/clay moisture retention matches Kharif monsoon paddy cultivation.',
          te: 'ఒండ్రు/బంకమన్ను నేలలలో తేమ నిల్వ ఖరీఫ్ వరికి చాలా అనుకూలం.',
        },
      });
    }

    if (input.soilType === 'black' || input.waterAvailability !== 'low') {
      results.push({
        id: 'rec-cotton',
        cropName: { en: 'Cotton', te: 'పత్తి' },
        suitability: { en: 'Strong Match (Demo)', te: 'మంచి అనుకూలం (డెమో)' },
        sowingWindow: { en: 'June – Mid July', te: 'జూన్ – జూలై మధ్య వరకు' },
        durationDays: '150–170 days',
        waterNeed: { en: 'Medium', te: 'మధ్యస్థం' },
        fertilizerTip: {
          en: 'Add well-decomposed FYM before sowing; monitor magnesium & boron at flowering.',
          te: 'విత్తే ముందు పశువుల ఎరువు వేయండి; పూత దశలో బోరాన్ & మెగ్నీషియం గమనించండి.',
        },
        expectedYieldDemo: {
          en: '8–12 quintals/acre (Sample range)',
          te: 'ఎకరాకు 8–12 క్వింటాళ్ళు (నమూనా అంచనా)',
        },
        rationale: {
          en: 'Deep black and loamy soils support strong root development.',
          te: 'నల్ల రేగడి మరియు లోమ్ నేలలలో వేర్లు లోతుగా పెరుగుతాయి.',
        },
      });
    }

    results.push({
      id: 'rec-groundnut',
      cropName: { en: 'Groundnut / Red Gram', te: 'వేరుశనగ / కంది' },
      suitability: { en: 'Water-Smart Option (Demo)', te: 'తక్కువ నీటికి ఉత్తమం (డెమో)' },
      sowingWindow: { en: 'June – July', te: 'జూన్ – జూలై' },
      durationDays: '105–120 days',
      waterNeed: { en: 'Low – Medium', te: 'తక్కువ – మధ్యస్థం' },
      fertilizerTip: {
        en: 'Treat seeds with Rhizobium; apply gypsum at pegging stage.',
        te: 'రైజోబియం విత్తన శుద్ధి చేసి, ఊడల దశలో జిప్సం వేయండి.',
      },
      expectedYieldDemo: {
        en: '8–10 quintals/acre (Sample range)',
        te: 'ఎకరాకు 8–10 క్వింటాళ్ళు (నమూనా అంచనా)',
      },
      rationale: {
        en: 'Fixes natural nitrogen in red/sandy soils and handles dry spells better.',
        te: 'ఎర్ర మరియు ఇసుక నేలలలో బెట్టను తట్టుకుని భూమికి నత్రజనిని అందిస్తుంది.',
      },
    });
  } else if (input.season === 'rabi') {
    results.push(
      {
        id: 'rec-chilli',
        cropName: { en: 'Red Chilli / Tomato', te: 'మిరప / టమాటో' },
        suitability: { en: 'High Value Option (Demo)', te: 'మంచి ఆదాయ పంట (డెమో)' },
        sowingWindow: { en: 'Sept – Nov', te: 'సెప్టెంబర్ – నవంబర్' },
        durationDays: '130–160 days',
        waterNeed: { en: 'Medium (Drip ideal)', te: 'మధ్యస్థం (డ్రిప్ ఉత్తమం)' },
        fertilizerTip: {
          en: 'Use drip fertigation and yellow/blue sticky traps for sucking pests.',
          te: 'డ్రిప్ ద్వారా పోషకాలు అందిస్తూ జిగురు అట్టలు వాడండి.',
        },
        expectedYieldDemo: {
          en: '18–22 quintals dry chilli/acre (Sample)',
          te: 'ఎకరాకు 18–22 క్వింటాళ్ళు (నమూనా)',
        },
        rationale: {
          en: 'Cooler Rabi nights support good fruit set and colour development.',
          te: 'చలికాలపు రాత్రులు మిరప/టమాటో పూత మరియు కాయ నాణ్యతకు అనుకూలం.',
        },
      },
      {
        id: 'rec-bengalgram',
        cropName: { en: 'Bengal Gram (Chana)', te: 'శనగలు' },
        suitability: { en: 'Low-Water Rabi Choice (Demo)', te: 'తక్కువ నీటి రబీ పంట (డెమో)' },
        sowingWindow: { en: 'Oct – Nov', te: 'అక్టోబర్ – నవంబర్' },
        durationDays: '95–110 days',
        waterNeed: { en: 'Low (Residual moisture)', te: 'తక్కువ (నేల తేమ చాలు)' },
        fertilizerTip: {
          en: 'Nipping apical buds at 35 days increases branching and pod count.',
          te: '35 రోజుల వద్ద కొసలు తుంచడం వల్ల కొమ్మలు మరియు కాయలు పెరుగుతాయి.',
        },
        expectedYieldDemo: {
          en: '7–9 quintals/acre (Sample range)',
          te: 'ఎకరాకు 7–9 క్వింటాళ్ళు (నమూనా అంచనా)',
        },
        rationale: {
          en: 'Thrives on residual soil moisture after Kharif harvest.',
          te: 'ఖరీఫ్ తర్వాత నేలలో మిగిలిన తేమతోనే చక్కగా పండుతుంది.',
        },
      },
      {
        id: 'rec-maize',
        cropName: { en: 'Rabi Maize / Wheat', te: 'రబీ మొక్కజొన్న / గోధుమ' },
        suitability: { en: 'Balanced Choice (Demo)', te: 'సమతుల్య ఎంపిక (డెమో)' },
        sowingWindow: { en: 'Nov – Dec', te: 'నవంబర్ – డిసెంబర్' },
        durationDays: '110–125 days',
        waterNeed: { en: 'Medium', te: 'మధ్యస్థం' },
        fertilizerTip: {
          en: 'Irrigate at knee-high, tasseling, and grain-filling critical stages.',
          te: 'మోకాలి ఎత్తు, పూత మరియు గింజ పట్టే దశలలో తప్పక నీరు పెట్టండి.',
        },
        expectedYieldDemo: {
          en: '25–30 quintals/acre (Sample range)',
          te: 'ఎకరాకు 25–30 క్వింటాళ్ళు (నమూనా అంచనా)',
        },
        rationale: {
          en: 'Steady winter sunshine boosts cob filling with lower pest pressure.',
          te: 'శీతాకాలపు ఎండ వల్ల గింజలు బలంగా తయారవుతాయి.',
        },
      }
    );
  } else {
    results.push(
      {
        id: 'rec-moong',
        cropName: { en: 'Green Gram / Black Gram (Summer)', te: 'పెసర / మినుము (వేసవి)' },
        suitability: { en: 'Short-Duration Summer (Demo)', te: 'స్వల్పకాల వేసవి పంట (డెమో)' },
        sowingWindow: { en: 'Feb – March', te: 'ఫిబ్రవరి – మార్చి' },
        durationDays: '65–75 days',
        waterNeed: { en: 'Low – Medium', te: 'తక్కువ – మధ్యస్థం' },
        fertilizerTip: {
          en: 'Spray 2% DAP or nano nutrient at pre-flowering for higher pod set.',
          te: 'పూతకు ముందు 2% DAP ద్రావణం పిచికారీ చేస్తే కాయలు బాగా వస్తాయి.',
        },
        expectedYieldDemo: {
          en: '4–5 quintals/acre (Sample range)',
          te: 'ఎకరాకు 4–5 క్వింటాళ్ళు (నమూనా అంచనా)',
        },
        rationale: {
          en: 'Quick 70-day harvest enriches soil before the next Kharif season.',
          te: '70 రోజుల్లో చేతికి వచ్చి తదుపరి ఖరీఫ్‌కు నేలను సారవంతం చేస్తుంది.',
        },
      },
      {
        id: 'rec-veg',
        cropName: { en: 'Summer Vegetables (Okra / Gourds)', te: 'వేసవి కూరగాయలు (బెండ / తీగజాతి)' },
        suitability: { en: 'Drip Recommended (Demo)', te: 'డ్రిప్ సాగుకు అనుకూలం (డెమో)' },
        sowingWindow: { en: 'Feb – April', te: 'ఫిబ్రవరి – ఏప్రిల్' },
        durationDays: '75–90 days',
        waterNeed: { en: 'Medium (Drip/Mulch)', te: 'మధ్యస్థం (డ్రిప్/మల్చింగ్)' },
        fertilizerTip: {
          en: 'Use straw or plastic mulching to reduce afternoon soil heat.',
          te: 'మధ్యాహ్నం ఎండ వేడి తగ్గించడానికి మల్చింగ్ వాడండి.',
        },
        expectedYieldDemo: {
          en: '40–55 quintals/acre (Sample range)',
          te: 'ఎకరాకు 40–55 క్వింటాళ్ళు (నమూనా అంచనా)',
        },
        rationale: {
          en: 'Good summer demand in local village markets if irrigation is assured.',
          te: 'నీటి వసతి ఉంటే వేసవిలో స్థానిక మార్కెట్లలో మంచి గిరాకీ ఉంటుంది.',
        },
      }
    );
  }

  return results;
}

export function getDemoMarketPrices(cropFilter: string, stateFilter: string): MarketPriceEntry[] {
  return DEMO_MARKET_PRICES.filter((item) => {
    const cropOk = cropFilter === 'all' || item.cropId === cropFilter;
    const stateOk = stateFilter === 'all' || item.state === stateFilter;
    return cropOk && stateOk;
  });
}

export function analyzeCropLeafDemo(cropId: string): DiseaseAnalysisResult {
  if (DEMO_DISEASE_PRESETS[cropId]) {
    return DEMO_DISEASE_PRESETS[cropId];
  }
  return DEMO_DISEASE_PRESETS.paddy;
}

export function getDemoProtectionMethods(): ProtectionMethod[] {
  return DEMO_PROTECTION_METHODS;
}

export function getDemoWeatherForecast(): WeatherDay[] {
  return DEMO_WEATHER_WEEK;
}

export function getDemoSchemes(): GovtScheme[] {
  return DEMO_GOVT_SCHEMES;
}

export function getDemoChatbotReply(question: string, lang: Language, farmerCrop?: string): string {
  const q = question.toLowerCase();

  if (q.includes('fertilizer') || q.includes('urea') || q.includes('paddy') || q.includes('ఎరువు') || q.includes('వరి')) {
    return lang === 'te'
      ? 'డెమో సూచన: వరి పంటకు నత్రజని (యూరియా) ఒకేసారి వేయకుండా 3 విడతలుగా (నాటినప్పుడు, పిలక దశలో, పొట్ట దశలో) వేయండి. జింక్ లోపం ఉంటే ఎకరాకు 10 కిలోల జింక్ సల్ఫేట్ వాడండి. ఖచ్చితమైన మోతాదు కోసం మీ నేల ఆరోగ్య కార్డును చూడండి.'
      : 'Demo Guidance: For paddy, split urea into 3 doses (basal, active tillering, and panicle initiation) instead of applying all at once. Check zinc levels early and follow your Soil Health Card dosage.';
  }

  if (q.includes('leaf') || q.includes('disease') || q.includes('spot') || q.includes('curl') || q.includes('ఆకు') || q.includes('తెగులు') || q.includes('ముడత')) {
    return lang === 'te'
      ? 'డెమో సూచన: ఆకు మచ్చ లేదా ముడత ప్రారంభ దశలో ఉంటే, ముందుగా దెబ్బతిన్న ఆకులను తొలగించి, ఉదయం లేదా సాయంత్రం వేప నూనె (లీటరుకు 3 మి.లీ) పిచికారీ చేయండి. ఫోటో పరీక్ష కోసం యాప్‌లోని "ఆకు పరీక్ష (Disease Detection)" స్క్రీన్ వాడండి.'
      : 'Demo Guidance: For early leaf spots or curl, remove severely affected lower leaves, install sticky traps for sucking pests, and spray cold-pressed Neem oil (3 ml/L) in the evening. You can also test our Disease Detection screen with a leaf photo.';
  }

  if (q.includes('scheme') || q.includes('kisan') || q.includes('subsidy') || q.includes('loan') || q.includes('పథకం') || q.includes('సబ్సిడీ') || q.includes('రుణం')) {
    return lang === 'te'
      ? 'డెమో సూచన: PM-KISAN కింద ఏటా ₹6,000, PMFBY కింద పంట బీమా, మరియు డ్రిప్ పరికరాలపై 55%–90% సబ్సిడీ అందుబాటులో ఉంటాయి. పూర్తి అర్హత & పత్రాల కోసం "పథకాలు (Schemes)" విభాగాన్ని చూడండి.'
      : 'Demo Guidance: Key schemes include PM-KISAN (₹6,000/yr), PMFBY crop insurance, Kisan Credit Card (KCC), and drip irrigation subsidies. Open the Government Schemes screen for document checklists.';
  }

  if (q.includes('bird') || q.includes('animal') || q.includes('monkey') || q.includes('boar') || q.includes('పక్షి') || q.includes('కోతి') || q.includes('పంది')) {
    return lang === 'te'
      ? 'డెమో సూచన: పక్షుల నుండి రక్షణకు పొలం పైన మెరిసే రిబ్బన్లు (Reflective Tape) కట్టండి. అడవి పందుల నివారణకు పొలం చుట్టూ పాత రంగుల చీరల కంచె మరియు ఆముదం సరిహద్దు పంట చాలా ఉపయోగపడతాయి.'
      : 'Demo Guidance: Reflective holographic tape strung above crops deters grain-eating birds safely. For wild boar, wrapping old bright sarees around border poles with thorny/castor border rows works well at low cost.';
  }

  if (q.includes('drip') || q.includes('water') || q.includes('irrigation') || q.includes('నీరు') || q.includes('డ్రిప్')) {
    return lang === 'te'
      ? 'డెమో సూచన: డ్రిప్ నీటిపారుదల వల్ల 40%–50% నీరు ఆదా అవుతుంది మరియు కలుపు తగ్గుతుంది. కూరగాయలు, మిరప, పత్తి పంటలకు ఉదయం లేదా సాయంత్రం డ్రిప్ ద్వారా నీరు ఇవ్వండి.'
      : 'Demo Guidance: Drip irrigation saves 40–50% water and reduces weed growth. Irrigate early morning or evening to minimize evaporation, especially for chilli, tomato, and cotton.';
  }

  const cropHint = farmerCrop ? ` (${farmerCrop})` : '';
  return lang === 'te'
    ? `డెమో సహాయకుడు${cropHint}: మీ ప్రశ్నకు ధన్యవాదాలు! ఇది ఆఫ్‌లైన్ డెమో ప్రోటోటైప్. మీరు పంట ఎంపిక, ఆకు వ్యాధి, ఎరువులు, పురుగులు/పక్షుల రక్షణ, లేదా ప్రభుత్వ పథకాల గురించి అడగవచ్చు. తదుపరి దశలో దీనిని Gemini AI తో అనుసంధానించవచ్చు.`
    : `Demo Assistant${cropHint}: Thank you for asking! This is a prototype assistant using sample agricultural guidance. Try asking about paddy fertilizer, leaf curl, bird protection, drip irrigation, or PM-KISAN schemes. Real Gemini AI responses will connect here in the backend phase.`;
}
