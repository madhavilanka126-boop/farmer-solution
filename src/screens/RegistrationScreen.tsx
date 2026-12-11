import React, { useState } from 'react';
import { ArrowLeft, Check, Sprout } from 'lucide-react';
import { tr } from '../data/i18n';
import { CROP_OPTIONS, INDIAN_LOCATIONS, IRRIGATION_TYPES, SOIL_TYPES } from '../data/locations';
import { FarmerProfile, Language } from '../types/farmer';
import { LanguageToggle } from '../components/LanguageToggle';

interface RegistrationScreenProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onCompleteRegistration: (profile: FarmerProfile) => void;
  onBackToLogin: () => void;
}

export const RegistrationScreen: React.FC<RegistrationScreenProps> = ({
  lang,
  onChangeLang,
  onCompleteRegistration,
  onBackToLogin,
}) => {
  const defaultState = INDIAN_LOCATIONS[0];
  const defaultDistrict = defaultState.districts[0];
  const defaultVillage = defaultDistrict.villages[0];

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedState, setSelectedState] = useState(defaultState.id);
  const [selectedDistrict, setSelectedDistrict] = useState(defaultDistrict.id);
  const [selectedVillage, setSelectedVillage] = useState(defaultVillage.id);
  const [farmSizeAcres, setFarmSizeAcres] = useState('3.0');
  const [soilType, setSoilType] = useState(SOIL_TYPES[0].id);
  const [irrigationType, setIrrigationType] = useState(IRRIGATION_TYPES[0].id);
  const [selectedCrops, setSelectedCrops] = useState<string[]>(['paddy', 'chilli']);
  const [error, setError] = useState('');

  const stateObj = INDIAN_LOCATIONS.find((s) => s.id === selectedState) || INDIAN_LOCATIONS[0];
  const districtObj = stateObj.districts.find((d) => d.id === selectedDistrict) || stateObj.districts[0];

  const handleStateChange = (newStateId: string) => {
    setSelectedState(newStateId);
    const nextState = INDIAN_LOCATIONS.find((s) => s.id === newStateId);
    if (nextState && nextState.districts.length > 0) {
      setSelectedDistrict(nextState.districts[0].id);
      if (nextState.districts[0].villages.length > 0) {
        setSelectedVillage(nextState.districts[0].villages[0].id);
      }
    }
  };

  const handleDistrictChange = (newDistrictId: string) => {
    setSelectedDistrict(newDistrictId);
    const nextDist = stateObj.districts.find((d) => d.id === newDistrictId);
    if (nextDist && nextDist.villages.length > 0) {
      setSelectedVillage(nextDist.villages[0].id);
    }
  };

  const toggleCrop = (cropId: string) => {
    setSelectedCrops((prev) =>
      prev.includes(cropId) ? prev.filter((id) => id !== cropId) : [...prev, cropId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    if (!fullName.trim()) {
      setError(
        lang === 'te' ? 'దయచేసి రైతు పేరు నమోదు చేయండి.' : 'Please enter your full name.'
      );
      return;
    }
    if (cleanPhone.length < 10) {
      setError(
        lang === 'te'
          ? 'దయచేసి 10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి.'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }
    if (selectedCrops.length === 0) {
      setError(
        lang === 'te'
          ? 'కనీసం ఒక పంటను ఎంచుకోండి.'
          : 'Please select at least one crop.'
      );
      return;
    }

    setError('');
    onCompleteRegistration({
      id: `farmer-${Date.now()}`,
      fullName: fullName.trim(),
      phone: cleanPhone.slice(-10),
      state: selectedState,
      district: selectedDistrict,
      village: selectedVillage,
      farmSizeAcres: farmSizeAcres || '2.0',
      soilType,
      irrigationType,
      primaryCrops: selectedCrops,
      preferredLanguage: lang,
      isDemoAccount: false,
    });
  };

  return (
    <div className="min-h-screen bg-[#F6FBF7]">
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-emerald-100 h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToLogin}
          className="min-h-[44px] px-3 rounded-xl flex items-center gap-2 text-emerald-900 font-semibold text-sm hover:bg-emerald-50 cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>{tr('backToLogin', lang)}</span>
        </button>

        <div className="hidden sm:flex items-center gap-2 text-emerald-950 font-display font-bold">
          <Sprout className="w-5 h-5 text-emerald-700" />
          <span>{tr('appName', lang)}</span>
        </div>

        <LanguageToggle lang={lang} onToggle={onChangeLang} compact />
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="bg-white rounded-3xl border border-emerald-100 p-6 sm:p-8">
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-emerald-950">
            {tr('registerTitle', lang)}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600">
            {tr('registerSubtitle', lang)}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-6">
            {/* Personal Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="reg-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  {tr('fullName', lang)}
                </label>
                <input
                  id="reg-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={tr('fullNamePlaceholder', lang)}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-slate-300 text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div>
                <label htmlFor="reg-phone" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  {tr('mobileLabel', lang)}
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={tr('mobilePlaceholder', lang)}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-slate-300 text-base tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>

            {/* Cascading Location Selection: State -> District -> Village */}
            <div className="pt-2 border-t border-emerald-100">
              <h2 className="text-base font-bold text-emerald-950 mb-3">
                {lang === 'te' ? 'గ్రామం & ప్రాంతం వివరాలు' : 'Farm Location Details'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="reg-state" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    {tr('stateLabel', lang)}
                  </label>
                  <select
                    id="reg-state"
                    value={selectedState}
                    onChange={(e) => handleStateChange(e.target.value)}
                    className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {INDIAN_LOCATIONS.map((state) => (
                      <option key={state.id} value={state.id}>
                        {state.label[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="reg-district" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    {tr('districtLabel', lang)}
                  </label>
                  <select
                    id="reg-district"
                    value={selectedDistrict}
                    onChange={(e) => handleDistrictChange(e.target.value)}
                    className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {stateObj.districts.map((dist) => (
                      <option key={dist.id} value={dist.id}>
                        {dist.label[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="reg-village" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    {tr('villageLabel', lang)}
                  </label>
                  <select
                    id="reg-village"
                    value={selectedVillage}
                    onChange={(e) => setSelectedVillage(e.target.value)}
                    className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {districtObj.villages.map((vill) => (
                      <option key={vill.id} value={vill.id}>
                        {vill.label[lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Land, Soil, Irrigation */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-emerald-100">
              <div>
                <label htmlFor="reg-acres" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  {tr('farmSizeLabel', lang)}
                </label>
                <input
                  id="reg-acres"
                  type="number"
                  step="0.5"
                  min="0.5"
                  value={farmSizeAcres}
                  onChange={(e) => setFarmSizeAcres(e.target.value)}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 text-base tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div>
                <label htmlFor="reg-soil" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  {tr('soilTypeLabel', lang)}
                </label>
                <select
                  id="reg-soil"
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

              <div>
                <label htmlFor="reg-irrigation" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  {tr('irrigationLabel', lang)}
                </label>
                <select
                  id="reg-irrigation"
                  value={irrigationType}
                  onChange={(e) => setIrrigationType(e.target.value)}
                  className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  {IRRIGATION_TYPES.map((irr) => (
                    <option key={irr.id} value={irr.id}>
                      {irr.label[lang]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Crop Selection Multi-toggle */}
            <div className="pt-2 border-t border-emerald-100">
              <p className="text-sm font-semibold text-slate-800 mb-2.5">
                {tr('primaryCropsLabel', lang)}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {CROP_OPTIONS.map((crop) => {
                  const selected = selectedCrops.includes(crop.id);
                  return (
                    <button
                      key={crop.id}
                      type="button"
                      onClick={() => toggleCrop(crop.id)}
                      className={`min-h-[48px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        selected
                          ? 'bg-emerald-700 border-emerald-700 text-white'
                          : 'bg-white border-slate-300 text-slate-800 hover:bg-emerald-50'
                      }`}
                    >
                      <span className="text-sm font-semibold truncate">{crop.name[lang]}</span>
                      {selected && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && (
              <p className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full min-h-[52px] px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-base transition-colors cursor-pointer"
            >
              {tr('saveAndContinue', lang)}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};
