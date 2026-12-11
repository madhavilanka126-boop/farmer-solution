import { CropOption, LocalizedText } from '../types/farmer';

export interface VillageOption {
  id: string;
  label: LocalizedText;
}

export interface DistrictOption {
  id: string;
  label: LocalizedText;
  villages: VillageOption[];
}

export interface StateOption {
  id: string;
  label: LocalizedText;
  districts: DistrictOption[];
}

export const INDIAN_LOCATIONS: StateOption[] = [
  {
    id: 'Andhra Pradesh',
    label: { en: 'Andhra Pradesh', te: 'ఆంధ్రప్రదేశ్' },
    districts: [
      {
        id: 'Guntur',
        label: { en: 'Guntur', te: 'గుంటూరు' },
        villages: [
          { id: 'Tenali Rural', label: { en: 'Tenali Rural', te: 'తెనాలి రూరల్' } },
          { id: 'Mangalagiri', label: { en: 'Mangalagiri', te: 'మంగళగిరి' } },
          { id: 'Prathipadu', label: { en: 'Prathipadu', te: 'ప్రత్తిపాడు' } },
          { id: 'Tadikonda', label: { en: 'Tadikonda', te: 'తాడికొండ' } },
        ],
      },
      {
        id: 'East Godavari',
        label: { en: 'East Godavari', te: 'తూర్పు గోదావరి' },
        villages: [
          { id: 'Kadiam', label: { en: 'Kadiam', te: 'కడియం' } },
          { id: 'Rajanagaram', label: { en: 'Rajanagaram', te: 'రాజానగరం' } },
          { id: 'Bikkavolu', label: { en: 'Bikkavolu', te: 'బిక్కవోలు' } },
          { id: 'Anaparthy', label: { en: 'Anaparthy', te: 'అనపర్తి' } },
        ],
      },
      {
        id: 'Krishna',
        label: { en: 'Krishna', te: 'కృష్ణా' },
        villages: [
          { id: 'Gudivada', label: { en: 'Gudivada', te: 'గుడివాడ' } },
          { id: 'Vuyyuru', label: { en: 'Vuyyuru', te: 'ఉయ్యూరు' } },
          { id: 'Pamarru', label: { en: 'Pamarru', te: 'పామర్రు' } },
        ],
      },
      {
        id: 'Anantapur',
        label: { en: 'Anantapur', te: 'అనంతపురం' },
        villages: [
          { id: 'Kalyandurg', label: { en: 'Kalyandurg', te: 'కళ్యాణదుర్గం' } },
          { id: 'Dharmavaram', label: { en: 'Dharmavaram', te: 'ధర్మవరం' } },
          { id: 'Rapthadu', label: { en: 'Rapthadu', te: 'రాప్తాడు' } },
        ],
      },
    ],
  },
  {
    id: 'Telangana',
    label: { en: 'Telangana', te: 'తెలంగాణ' },
    districts: [
      {
        id: 'Warangal',
        label: { en: 'Warangal', te: 'వరంగల్' },
        villages: [
          { id: 'Narsampet', label: { en: 'Narsampet', te: 'నర్సంపేట' } },
          { id: 'Wardhannapet', label: { en: 'Wardhannapet', te: 'వర్ధన్నపేట' } },
          { id: 'Parkal', label: { en: 'Parkal', te: 'పరకాల' } },
        ],
      },
      {
        id: 'Nizamabad',
        label: { en: 'Nizamabad', te: 'నిజామాబాద్' },
        villages: [
          { id: 'Armoor', label: { en: 'Armoor', te: 'ఆర్మూర్' } },
          { id: 'Bodhan', label: { en: 'Bodhan', te: 'బోధన్' } },
          { id: 'Balkonda', label: { en: 'Balkonda', te: 'బాల్కొండ' } },
        ],
      },
      {
        id: 'Khammam',
        label: { en: 'Khammam', te: 'ఖమ్మం' },
        villages: [
          { id: 'Madhira', label: { en: 'Madhira', te: 'మధిర' } },
          { id: 'Sathupalli', label: { en: 'Sathupalli', te: 'సత్తుపల్లి' } },
          { id: 'Wyra', label: { en: 'Wyra', te: 'వైరా' } },
        ],
      },
    ],
  },
  {
    id: 'Karnataka',
    label: { en: 'Karnataka', te: 'కర్ణాటక' },
    districts: [
      {
        id: 'Raichur',
        label: { en: 'Raichur', te: 'రాయచూరు' },
        villages: [
          { id: 'Sindhanur', label: { en: 'Sindhanur', te: 'సింధనూరు' } },
          { id: 'Manvi', label: { en: 'Manvi', te: 'మాన్వి' } },
          { id: 'Devadurga', label: { en: 'Devadurga', te: 'దేవదుర్గ' } },
        ],
      },
      {
        id: 'Mandya',
        label: { en: 'Mandya', te: 'మాండ్య' },
        villages: [
          { id: 'Maddur', label: { en: 'Maddur', te: 'మద్దూరు' } },
          { id: 'Pandavapura', label: { en: 'Pandavapura', te: 'పాండవపుర' } },
        ],
      },
    ],
  },
  {
    id: 'Maharashtra',
    label: { en: 'Maharashtra', te: 'మహారాష్ట్ర' },
    districts: [
      {
        id: 'Nashik',
        label: { en: 'Nashik', te: 'నాసిక్' },
        villages: [
          { id: 'Lasalgaon', label: { en: 'Lasalgaon', te: 'లాసల్‌గావ్' } },
          { id: 'Niphad', label: { en: 'Niphad', te: 'నిఫాడ్' } },
          { id: 'Sinnar', label: { en: 'Sinnar', te: 'సిన్నార్' } },
        ],
      },
      {
        id: 'Nagpur',
        label: { en: 'Nagpur', te: 'నాగ్‌పూర్' },
        villages: [
          { id: 'Katol', label: { en: 'Katol', te: 'కటోల్' } },
          { id: 'Kalmeshwar', label: { en: 'Kalmeshwar', te: 'కల్మేశ్వర్' } },
        ],
      },
    ],
  },
  {
    id: 'Punjab',
    label: { en: 'Punjab', te: 'పంజాబ్' },
    districts: [
      {
        id: 'Ludhiana',
        label: { en: 'Ludhiana', te: 'లుధియానా' },
        villages: [
          { id: 'Jagraon', label: { en: 'Jagraon', te: 'జగ్రావ్' } },
          { id: 'Samrala', label: { en: 'Samrala', te: 'సమ్రాలా' } },
        ],
      },
      {
        id: 'Amritsar',
        label: { en: 'Amritsar', te: 'అమృత్‌సర్' },
        villages: [
          { id: 'Ajnala', label: { en: 'Ajnala', te: 'అజ్నాలా' } },
          { id: 'Majitha', label: { en: 'Majitha', te: 'మజితా' } },
        ],
      },
    ],
  },
  {
    id: 'Tamil Nadu',
    label: { en: 'Tamil Nadu', te: 'తమిళనాడు' },
    districts: [
      {
        id: 'Thanjavur',
        label: { en: 'Thanjavur', te: 'తంజావూరు' },
        villages: [
          { id: 'Kumbakonam', label: { en: 'Kumbakonam', te: 'కుంభకోణం' } },
          { id: 'Pattukkottai', label: { en: 'Pattukkottai', te: 'పట్టుక్కోట్టై' } },
        ],
      },
      {
        id: 'Coimbatore',
        label: { en: 'Coimbatore', te: 'కోయంబత్తూరు' },
        villages: [
          { id: 'Pollachi', label: { en: 'Pollachi', te: 'పొల్లాచ్చి' } },
          { id: 'Mettupalayam', label: { en: 'Mettupalayam', te: 'మెట్టుపాళయం' } },
        ],
      },
    ],
  },
];

export const CROP_OPTIONS: CropOption[] = [
  { id: 'paddy', name: { en: 'Paddy (Rice)', te: 'వరి (ధాన్యం)' }, category: { en: 'Cereal', te: 'ధాన్యపు పంట' } },
  { id: 'chilli', name: { en: 'Red Chilli', te: 'మిరప' }, category: { en: 'Spice', te: 'మసాలా పంట' } },
  { id: 'cotton', name: { en: 'Cotton', te: 'పత్తి' }, category: { en: 'Fibre', te: 'నార పంట' } },
  { id: 'groundnut', name: { en: 'Groundnut', te: 'వేరుశనగ' }, category: { en: 'Oilseed', te: 'నూనె గింజలు' } },
  { id: 'tomato', name: { en: 'Tomato', te: 'టమాటో' }, category: { en: 'Vegetable', te: 'కూరగాయ' } },
  { id: 'maize', name: { en: 'Maize (Corn)', te: 'మొక్కజొన్న' }, category: { en: 'Cereal', te: 'ధాన్యపు పంట' } },
  { id: 'turmeric', name: { en: 'Turmeric', te: 'పసుపు' }, category: { en: 'Spice', te: 'మసాలా పంట' } },
  { id: 'wheat', name: { en: 'Wheat', te: 'గోధుమ' }, category: { en: 'Cereal', te: 'ధాన్యపు పంట' } },
  { id: 'onion', name: { en: 'Onion', te: 'ఉల్లిపాయ' }, category: { en: 'Vegetable', te: 'కూరగాయ' } },
  { id: 'bengalgram', name: { en: 'Bengal Gram (Chana)', te: 'శనగలు' }, category: { en: 'Pulse', te: 'పప్పు ధాన్యం' } },
];

export const SOIL_TYPES: { id: string; label: LocalizedText }[] = [
  { id: 'alluvial', label: { en: 'Alluvial / Delta Loam', te: 'ఒండ్రు నేల' } },
  { id: 'black', label: { en: 'Black Cotton Soil', te: 'నల్ల రేగడి నేల' } },
  { id: 'red', label: { en: 'Red Sandy Loam', te: 'ఎర్ర నేల' } },
  { id: 'clay', label: { en: 'Clay Loam', te: 'బంకమన్ను నేల' } },
];

export const IRRIGATION_TYPES: { id: string; label: LocalizedText }[] = [
  { id: 'canal', label: { en: 'Canal Irrigation', te: 'కాలువ నీరు' } },
  { id: 'borewell', label: { en: 'Borewell + Drip', te: 'బోరుబావి + డ్రిప్' } },
  { id: 'rainfed', label: { en: 'Rainfed', te: 'వర్షాధార' } },
  { id: 'tank', label: { en: 'Village Tank / Pond', te: 'చెరువు నీరు' } },
];
