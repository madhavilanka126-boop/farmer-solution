import React, { useState } from 'react';
import { Check, CheckCircle2, LogOut } from 'lucide-react';
import { tr } from '../data/i18n';
import { CROP_OPTIONS, INDIAN_LOCATIONS, IRRIGATION_TYPES, SOIL_TYPES } from '../data/locations';
import { FarmerProfile, Language } from '../types/farmer';
import { LanguageToggle } from '../components/LanguageToggle';
import { SafeImage } from '../components/SafeImage';

interface ProfileScreenProps {
  lang: Language;
  farmer: FarmerProfile;
  onUpdateProfile: (updated: FarmerProfile) => void;
  onChangeLang: (lang: Language) => void;
  onLogout: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  lang,
  farmer,
  onUpdateProfile,
  onChangeLang,
  onLogout,
}) => {
  const [fullName, setFullName] = useState(farmer.fullName);
  const [phone, setPhone] = useState(farmer.phone);
  const [selectedState, setSelectedState] = useState(farmer.state);
  const [selectedDistrict, setSelectedDistrict] = useState(farmer.district);
  const [selectedVillage, setSelectedVillage] = useState(farmer.village);
  const [farmSizeAcres, setFarmSizeAcres] = useState(farmer.farmSizeAcres);
  const [soilType, setSoilType] = useState(farmer.soilType);
  const [irrigationType, setIrrigationType] = useState(farmer.irrigationType);
  const [primaryCrops, setPrimaryCrops] = useState<string[]>(farmer.primaryCrops);
  const [savedNotice, setSavedNotice] = useState(false);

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
    setPrimaryCrops((prev) =>
      prev.includes(cropId) ? prev.filter((id) => id !== cropId) : [...prev, cropId]
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...farmer,
      fullName: fullName.trim() || farmer.fullName,
      phone: phone.trim() || farmer.phone,
      state: selectedState,
      district: selectedDistrict,
      village: selectedVillage,
      farmSizeAcres: farmSizeAcres || '1.0',
      soilType,
      irrigationType,
      primaryCrops: primaryCrops.length > 0 ? primaryCrops : ['paddy'],
      preferredLanguage: lang,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3500);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header Profile Summary */}
      <section className="bg-white rounded-3xl border border-emerald-100 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl overflow-hidden border border-emerald-200 shrink-0 bg-emerald-50">
            <SafeImage
              src="/src/assets/images/indian_farmer_avatar_1796980406635.jpg"
              alt={farmer.fullName}
              className="w-full h-full object-cover"
              fallbackTitle={farmer.fullName}
            />
          </div>
          <div>
            <p className="text-xs font-medium text-emerald-700">
              {farmer.isDemoAccount
                ? lang === 'te'
                  ? 'డెమో రైతు ఖాతా'
                  : 'Demo Farmer Profile'
                : lang === 'te'
                  ? 'నమోదిత రైతు'
                  : 'Registered Farmer'}
            </p>
            <h1 className="font-display font-bold text-2xl text-emerald-950">{farmer.fullName}</h1>
            <p className="text-sm text-slate-600">
              {farmer.village} · {farmer.district} · {farmer.state}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-red-200 bg-red-50/70 hover:bg-red-100 text-red-800 font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
        >
          <LogOut className="w-4 h-4" />
          <span>{tr('signOut', lang)}</span>
        </button>
      </section>

      {/* Editable Farmer Profile Form */}
      <form onSubmit={handleSave} className="bg-white rounded-3xl border border-emerald-100 p-5 sm:p-7 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-emerald-100">
          <div>
            <h2 className="font-display font-bold text-lg text-emerald-950">
              {lang === 'te' ? 'రైతు వివరాలు & భాష' : 'Farmer Details & Language'}
            </h2>
            <p className="text-sm text-slate-600">
              {lang === 'te'
                ? 'మార్పులు చేసిన తర్వాత "మార్పులు సేవ్ చేయండి" నొక్కండి.'
                : 'Edit your farm location, crops, or language preference below.'}
            </p>
          </div>

          <LanguageToggle lang={lang} onToggle={onChangeLang} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="prof-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
              {tr('fullName', lang)}
            </label>
            <input
              id="prof-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div>
            <label htmlFor="prof-phone" className="block text-sm font-semibold text-slate-800 mb-1.5">
              {tr('mobileLabel', lang)}
            </label>
            <input
              id="prof-phone"
              type="tel"
              maxLength={10}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 text-base tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="prof-state" className="block text-sm font-semibold text-slate-800 mb-1.5">
              {tr('stateLabel', lang)}
            </label>
            <select
              id="prof-state"
              value={selectedState}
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
            <label htmlFor="prof-district" className="block text-sm font-semibold text-slate-800 mb-1.5">
              {tr('districtLabel', lang)}
            </label>
            <select
              id="prof-district"
              value={selectedDistrict}
              onChange={(e) => handleDistrictChange(e.target.value)}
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
            <label htmlFor="prof-village" className="block text-sm font-semibold text-slate-800 mb-1.5">
              {tr('villageLabel', lang)}
            </label>
            <select
              id="prof-village"
              value={selectedVillage}
              onChange={(e) => setSelectedVillage(e.target.value)}
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              {districtObj.villages.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label[lang]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="prof-acres" className="block text-sm font-semibold text-slate-800 mb-1.5">
              {tr('farmSizeLabel', lang)}
            </label>
            <input
              id="prof-acres"
              type="number"
              step="0.5"
              min="0.5"
              value={farmSizeAcres}
              onChange={(e) => setFarmSizeAcres(e.target.value)}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 text-base tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div>
            <label htmlFor="prof-soil" className="block text-sm font-semibold text-slate-800 mb-1.5">
              {tr('soilTypeLabel', lang)}
            </label>
            <select
              id="prof-soil"
              value={soilType}
              onChange={(e) => setSoilType(e.target.value)}
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              {SOIL_TYPES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label[lang]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="prof-irrigation" className="block text-sm font-semibold text-slate-800 mb-1.5">
              {tr('irrigationLabel', lang)}
            </label>
            <select
              id="prof-irrigation"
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

        <div>
          <p className="text-sm font-semibold text-slate-800 mb-2.5">
            {tr('primaryCropsLabel', lang)}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {CROP_OPTIONS.map((crop) => {
              const selected = primaryCrops.includes(crop.id);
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

        {savedNotice && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-emerald-900 text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
            <span>{tr('savedSuccess', lang)}</span>
          </div>
        )}

        <button
          type="submit"
          className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-base transition-colors cursor-pointer"
        >
          {tr('saveChanges', lang)}
        </button>
      </form>
    </div>
  );
};
