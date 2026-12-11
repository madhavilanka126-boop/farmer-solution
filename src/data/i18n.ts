import { Language } from '../types/farmer';

type TranslationDict = Record<string, { en: string; te: string }>;

export const TRANSLATIONS: TranslationDict = {
  appName: {
    en: 'Smart Farmer Assistant',
    te: 'స్మార్ట్ రైతు సహాయకుడు',
  },
  appTagline: {
    en: 'Simple, reliable farming guidance in English & Telugu',
    te: 'తెలుగు మరియు ఇంగ్లీష్ లో సులభమైన వ్యవసాయ మార్గదర్శి',
  },
  welcomeTitle: {
    en: 'Smart decisions for every harvest',
    te: 'ప్రతి పంటకు సరైన వ్యవసాయ నిర్ణయాలు',
  },
  welcomeSubtitle: {
    en: 'Plan crops, check reference market rates, inspect leaf health, protect fields, and explore government schemes.',
    te: 'పంటల ఎంపిక, నమూనా మార్కెట్ ధరలు, ఆకు వ్యాధి పరిశీలన, పంట రక్షణ మరియు ప్రభుత్వ పథకాలను సులభంగా తెలుసుకోండి.',
  },
  loginHeading: {
    en: 'Farmer Sign In',
    te: 'రైతు లాగిన్',
  },
  mobileLabel: {
    en: 'Mobile Number',
    te: 'మొబైల్ నంబర్',
  },
  mobilePlaceholder: {
    en: 'Enter 10-digit mobile number',
    te: '10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి',
  },
  farmerNameLoginLabel: {
    en: 'Farmer Name (Optional for Quick Login)',
    te: 'రైతు పేరు (ఐచ్ఛికం)',
  },
  signInBtn: {
    en: 'Sign In to Dashboard',
    te: 'డాష్‌బోర్డ్‌లోకి వెళ్ళండి',
  },
  demoFarmerBtn: {
    en: 'Try Demo Farmer Account',
    te: 'డెమో రైతు ఖాతాతో చూడండి',
  },
  newFarmerPrompt: {
    en: 'New here? Register your farm details',
    te: 'కొత్త రైతుగా నమోదు చేసుకోండి',
  },
  registerBtn: {
    en: 'Create Farmer Profile',
    te: 'కొత్త రైతు ఖాతా నమోదు చేయండి',
  },
  registerTitle: {
    en: 'Farmer Registration',
    te: 'రైతు నమోదు ఫారం',
  },
  registerSubtitle: {
    en: 'Enter your village and crop details so guidance fits your local farm.',
    te: 'మీ గ్రామం మరియు పంటల వివరాలను నమోదు చేయండి.',
  },
  fullName: {
    en: 'Full Name',
    te: 'పూర్తి పేరు',
  },
  fullNamePlaceholder: {
    en: 'e.g. Ramesh Naidu',
    te: 'ఉదా. రమేష్ నాయుడు',
  },
  stateLabel: {
    en: 'State',
    te: 'రాష్ట్రం',
  },
  districtLabel: {
    en: 'District',
    te: 'జిల్లా',
  },
  villageLabel: {
    en: 'Village',
    te: 'గ్రామం',
  },
  farmSizeLabel: {
    en: 'Farm Size (Acres)',
    te: 'పొలం విస్తీర్ణం (ఎకరాలు)',
  },
  soilTypeLabel: {
    en: 'Soil Type',
    te: 'నేల రకం',
  },
  irrigationLabel: {
    en: 'Water Source',
    te: 'నీటి వనరు',
  },
  primaryCropsLabel: {
    en: 'Select Your Crops',
    te: 'మీరు పండించే పంటలు ఎంచుకోండి',
  },
  saveAndContinue: {
    en: 'Save & Open Dashboard',
    te: 'సేవ్ చేసి డాష్‌బోర్డ్ తెరవండి',
  },
  backToLogin: {
    en: 'Back to Sign In',
    te: 'లాగిన్‌కు తిరిగి వెళ్ళండి',
  },
  // Navigation
  navHome: { en: 'Home', te: 'హోమ్' },
  navCrops: { en: 'Crops', te: 'పంటలు' },
  navPrices: { en: 'Prices', te: 'ధరలు' },
  navScan: { en: 'Leaf Scan', te: 'ఆకు పరీక్ష' },
  navProtection: { en: 'Protection', te: 'రక్షణ' },
  navChat: { en: 'AI Help', te: 'సహాయకుడు' },
  navWeather: { en: 'Weather', te: 'వాతావరణం' },
  navSchemes: { en: 'Schemes', te: 'పథకాలు' },
  navProfile: { en: 'Profile', te: 'ప్రొఫైల్' },

  // Dashboard
  goodMorning: { en: 'Namaskaram', te: 'నమస్కారం' },
  dashboardIntro: {
    en: 'Here is your farm overview and quick agricultural tools.',
    te: 'మీ పొలం సమాచారం మరియు ముఖ్యమైన వ్యవసాయ సేవలు ఇక్కడ ఉన్నాయి.',
  },
  weatherSummaryTitle: {
    en: 'Weather Summary (Demo Sample)',
    te: 'వాతావరణ సారాంశం (డెమో నమూనా)',
  },
  view7DayForecast: {
    en: 'View 7-Day Forecast',
    te: '7 రోజుల వాతావరణం చూడండి',
  },
  farmingAlertsTitle: {
    en: 'Seasonal Farming Alerts',
    te: 'పంట హెచ్చరికలు & సూచనలు',
  },
  quickToolsHeading: {
    en: 'Smart Farming Tools',
    te: 'ప్రధాన వ్యవసాయ సేవలు',
  },
  moreServicesHeading: {
    en: 'Support & Account',
    te: 'అదనపు సేవలు & ప్రొఫైల్',
  },

  // 6 Main Feature Cards
  cardCropRecTitle: { en: 'Crop Recommendation', te: 'పంట సిఫార్సు' },
  cardCropRecDesc: {
    en: 'Choose profitable crops for your soil & season',
    te: 'నేల మరియు కాలానికి తగిన పంటలను తెలుసుకోండి',
  },
  cardMarketTitle: { en: 'Market Prices', te: 'మార్కెట్ ధరలు' },
  cardMarketDesc: {
    en: 'Browse reference mandi rates by crop (Demo)',
    te: 'పంటల వారీగా నమూనా మార్కెట్ ధరలు చూడండి',
  },
  cardDiseaseTitle: { en: 'Disease Detection', te: 'పంట వ్యాధి నిర్ధారణ' },
  cardDiseaseDesc: {
    en: 'Upload leaf photo for demo symptom analysis',
    te: 'ఆకు ఫోటోతో వ్యాధి లక్షణాలను పరిశీలించండి',
  },
  cardPestTitle: { en: 'Pest Protection', te: 'పురుగుల నివారణ' },
  cardPestDesc: {
    en: 'Eco-friendly insect control & trap guides',
    te: 'తెగుళ్ళు మరియు పురుగుల నియంత్రణ మార్గాలు',
  },
  cardAnimalTitle: { en: 'Animal & Bird Protection', te: 'జంతు & పక్షి రక్షణ' },
  cardAnimalDesc: {
    en: 'Safe deterrents for birds, monkeys & wild boar',
    te: 'పక్షులు, కోతులు మరియు అడవి పందుల నుండి రక్షణ',
  },
  cardAssistantTitle: { en: 'AI Farming Assistant', te: 'AI వ్యవసాయ సహాయకుడు' },
  cardAssistantDesc: {
    en: 'Ask farming questions in Telugu or English',
    te: 'తెలుగు లేదా ఇంగ్లీష్ లో వ్యవసాయ సందేహాలు అడగండి',
  },

  // Common labels
  demoBadgeLabel: {
    en: 'Demo Prototype Data',
    te: 'డెమో నమూనా డేటా',
  },
  selectCrop: {
    en: 'Select Crop',
    te: 'పంటను ఎంచుకోండి',
  },
  allCrops: {
    en: 'All Crops',
    te: 'అన్ని పంటలు',
  },
  allStates: {
    en: 'All States',
    te: 'అన్ని రాష్ట్రాలు',
  },
  searchPlaceholder: {
    en: 'Search...',
    te: 'వెతకండి...',
  },
  saveChanges: {
    en: 'Save Changes',
    te: 'మార్పులు సేవ్ చేయండి',
  },
  savedSuccess: {
    en: 'Profile saved successfully.',
    te: 'మీ వివరాలు విజయవంతంగా సేవ్ అయ్యాయి.',
  },
  signOut: {
    en: 'Sign Out',
    te: 'లాగ్ అవుట్',
  },
};

export function tr(key: string, lang: Language): string {
  const entry = TRANSLATIONS[key];
  if (!entry) return key;
  return entry[lang];
}
