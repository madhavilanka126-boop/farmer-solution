import React, { useState } from 'react';
import { Droplets, Sprout, Calendar, Sparkles } from 'lucide-react';
import { INDIAN_LOCATIONS, SOIL_TYPES } from '../data/locations';
import { getDemoCropRecommendations } from '../services/agriService';
import { CropRecommendationInput, FarmerProfile, Language } from '../types/farmer';
import { DemoNotice } from '../components/DemoNotice';

interface CropRecommendationScreenProps {
  lang: Language;
  farmer: FarmerProfile;
}

export const CropRecommendationScreen: React.FC<CropRecommendationScreenProps> = ({
  lang,
  farmer,
}) => {
  const [stateId, setStateId] = useState(farmer.state);
  const [districtId, setDistrictId] = useState(farmer.district);
  const [soilType, setSoilType] = useState(farmer.soilType || 'alluvial');
  const [season, setSeason] = useState<'kharif' | 'rabi' | 'zaid'>('kharif');
  const [waterAvailability, setWaterAvailability] = useState<'high' | 'medium' | 'low'>('medium');
  const [farmSizeAcres, setFarmSizeAcres] = useState(farmer.farmSizeAcres || '3.0');

  const stateObj = INDIAN_LOCATIONS.find((s) => s.id === stateId) || INDIAN_LOCATIONS[0];

  const handleStateChange = (nextState: string) => {
    setStateId(nextState);
    const found = INDIAN_LOCATIONS.find((s) => s.id === nextState);
    if (found && found.districts.length > 0) {
      setDistrictId(found.districts[0].id);
    }
  };

  const input: CropRecommendationInput = {
    state: stateId,
    district: districtId,
    soilType,
    season,
    waterAvailability,
    farmSizeAcres,
  };

  const recommendations = getDemoCropRecommendations(input);

  const seasons: { id: 'kharif' | 'rabi' | 'zaid'; en: string; te: string }[] = [
    { id: 'kharif', en: 'Kharif (Monsoon)', te: 'ఖరీఫ్ (వర్షాకాలం)' },
    { id: 'rabi', en: 'Rabi (Winter)', te: 'రబీ (చలికాలం)' },
    { id: 'zaid', en: 'Zaid (Summer)', te: 'జైద్ / వేసవి' },
  ];

  const waterLevels: { id: 'high' | 'medium' | 'low'; en: string; te: string }[] = [
    { id: 'high', en: 'Good Water / Canal', te: 'ఎక్కువ నీరు / కాలువ' },
    { id: 'medium', en: 'Moderate / Drip', te: 'మధ్యస్థం / డ్రిప్' },
    { id: 'low', en: 'Low / Rainfed', te: 'తక్కువ / వర్షాధార' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-emerald-950">
          {lang === 'te' ? 'పంట సిఫార్సు మార్గదర్శి' : 'Crop Recommendation'}
        </h1>
        <p className="mt-1 text-sm sm:text-base text-slate-600">
          {lang === 'te'
            ? 'మీ నేల, నీటి వసతి మరియు కాలానికి అనువైన పంటలను ఎంచుకోండి.'
            : 'Match your soil type, water availability, and sowing season to suitable crops.'}
        </p>
      </div>

      <DemoNotice
        lang={lang}
        titleEn="Demo Recommendation Rules"
        titleTe="డెమో సిఫార్సు నమూనా"
        detailEn="Results below are generated from sample agronomic rules for prototype demonstration. Confirm varieties with your local Rythu Seva Kendra or Krishi Vigyan Kendra."
        detailTe="ఈ ఫలితాలు నమూనా వ్యవసాయ నియమాల ఆధారంగా చూపబడినవి. విత్తన రకాల కోసం స్థానిక రైతు సేవా కేంద్రాన్ని సంప్రదించండి."
      />

      {/* Interactive Filter Form */}
      <section className="bg-white rounded-3xl border border-emerald-100 p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="rec-state" className="block text-sm font-semibold text-slate-800 mb-1.5">
              {lang === 'te' ? 'రాష్ట్రం' : 'State'}
            </label>
            <select
              id="rec-state"
              value={stateId}
              onChange={(e) => handleStateChange(e.target.value)}
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              {INDIAN_LOCATIONS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label[lang]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="rec-district" className="block text-sm font-semibold text-slate-800 mb-1.5">
              {lang === 'te' ? 'జిల్లా' : 'District'}
            </label>
            <select
              id="rec-district"
              value={districtId}
              onChange={(e) => setDistrictId(e.target.value)}
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              {stateObj.districts.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.label[lang]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="rec-soil" className="block text-sm font-semibold text-slate-800 mb-1.5">
              {lang === 'te' ? 'నేల రకం' : 'Soil Type'}
            </label>
            <select
              id="rec-soil"
              value={soilType}
              onChange={(e) => setSoilType(e.target.value)}
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              {SOIL_TYPES.map((soil) => (
                <option key={soil.id} value={soil.id}>
                  {soil.label[lang]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Season & Water Segmented Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-800 mb-2">
              {lang === 'te' ? 'పంట కాలం' : 'Cropping Season'}
            </p>
            <div className="grid grid-cols-3 gap-2 p-1 bg-emerald-50/70 rounded-xl border border-emerald-100">
              {seasons.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSeason(s.id)}
                  className={`min-h-[44px] px-2.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap truncate ${
                    season === s.id
                      ? 'bg-emerald-700 text-white'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  {lang === 'te' ? s.te : s.en}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800 mb-2">
              {lang === 'te' ? 'నీటి లభ్యత' : 'Water Availability'}
            </p>
            <div className="grid grid-cols-3 gap-2 p-1 bg-emerald-50/70 rounded-xl border border-emerald-100">
              {waterLevels.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setWaterAvailability(w.id)}
                  className={`min-h-[44px] px-2.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap truncate ${
                    waterAvailability === w.id
                      ? 'bg-emerald-700 text-white'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  {lang === 'te' ? w.te : w.en}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-emerald-100 text-sm text-slate-600">
          <span>
            {lang === 'te' ? 'ఎంచుకున్న ప్రాంతం:' : 'Selected Location:'}{' '}
            <strong className="text-emerald-950">{districtId}, {stateId}</strong>
          </span>
          <div className="flex items-center gap-2">
            <label htmlFor="rec-acres" className="font-semibold text-slate-700">
              {lang === 'te' ? 'విస్తీర్ణం (ఎకరాలు):' : 'Farm Area (Acres):'}
            </label>
            <input
              id="rec-acres"
              type="number"
              step="0.5"
              min="0.5"
              value={farmSizeAcres}
              onChange={(e) => setFarmSizeAcres(e.target.value)}
              className="w-24 min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>
      </section>

      {/* Recommended Crops */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {recommendations.map((rec) => (
          <article
            key={rec.id}
            className="bg-white rounded-3xl border border-emerald-100 p-5 sm:p-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold text-emerald-700">
                {rec.suitability[lang]} · {rec.durationDays}
              </p>
              <h2 className="mt-1.5 font-display font-bold text-xl text-emerald-950 flex items-center gap-2">
                <Sprout className="w-5 h-5 text-emerald-700 shrink-0" />
                <span>{rec.cropName[lang]}</span>
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {rec.rationale[lang]}
              </p>

              <div className="mt-4 pt-4 border-t border-emerald-100 space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-emerald-700" />
                    {lang === 'te' ? 'విత్తే సమయం' : 'Sowing Window'}
                  </span>
                  <span className="font-semibold text-slate-900">{rec.sowingWindow[lang]}</span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Droplets className="w-4 h-4 text-emerald-700" />
                    {lang === 'te' ? 'నీటి అవసరం' : 'Water Need'}
                  </span>
                  <span className="font-semibold text-slate-900">{rec.waterNeed[lang]}</span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-emerald-700" />
                    {lang === 'te' ? 'నమూనా దిగుబడి' : 'Sample Yield'}
                  </span>
                  <span className="font-semibold text-emerald-900 tabular-nums text-right">
                    {rec.expectedYieldDemo[lang]}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-emerald-50/70 p-3.5 text-xs sm:text-sm text-emerald-950 leading-relaxed">
              <span className="font-bold">
                {lang === 'te' ? 'ఎరువుల సూచన: ' : 'Nutrient Tip: '}
              </span>
              {rec.fertilizerTip[lang]}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};
