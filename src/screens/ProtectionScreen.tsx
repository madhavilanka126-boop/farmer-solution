import React, { useState } from 'react';
import { Bug, CheckCircle2, ShieldAlert } from 'lucide-react';
import { CROP_OPTIONS } from '../data/locations';
import { getDemoProtectionMethods } from '../services/agriService';
import { Language, ProtectionTab } from '../types/farmer';
import { SafeImage } from '../components/SafeImage';

interface ProtectionScreenProps {
  lang: Language;
  activeTab: ProtectionTab;
  onChangeTab: (tab: ProtectionTab) => void;
}

export const ProtectionScreen: React.FC<ProtectionScreenProps> = ({
  lang,
  activeTab,
  onChangeTab,
}) => {
  const [cropFilter, setCropFilter] = useState<string>('all');
  const methods = getDemoProtectionMethods().filter((m) => {
    const tabOk = m.category === activeTab;
    const cropOk = cropFilter === 'all' || m.affectedCrops.includes(cropFilter);
    return tabOk && cropOk;
  });

  return (
    <div className="space-y-6">
      {/* Header + Illustration */}
      <section className="bg-white rounded-3xl border border-emerald-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-center">
          <p className="text-xs font-semibold text-emerald-700">
            {lang === 'te' ? 'పంట రక్షణ మార్గదర్శి · డెమో' : 'Crop Protection Guide · Demo Reference'}
          </p>
          <h1 className="mt-1.5 font-display font-bold text-2xl sm:text-3xl text-emerald-950">
            {lang === 'te'
              ? 'జంతువులు, పురుగులు & పక్షుల నుండి రక్షణ'
              : 'Animal, Insect & Bird Protection'}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            {lang === 'te'
              ? 'మీ పంటను హానికరమైన పురుగులు, పక్షులు, కోతులు మరియు అడవి పందుల నుండి సురక్షితంగా కాపాడుకునే ఆచరణాత్మక పద్ధతులు.'
              : 'Practical, humane, and farmer-tested deterrents to protect crops from sucking pests, borers, birds, monkeys, and wild boars.'}
          </p>
        </div>
        <div className="lg:col-span-5 h-44 sm:h-52 lg:h-auto bg-emerald-50">
          <SafeImage
            src="/src/assets/images/pest_bird_protection_art_1796980404642.jpg"
            alt={lang === 'te' ? 'పంట రక్షణ చిత్రం' : 'Eco-friendly solar bird scarer and marigold crop border illustration'}
            className="w-full h-full object-cover"
            fallbackTitle={lang === 'te' ? 'పంట రక్షణ' : 'Crop Protection'}
          />
        </div>
      </section>

      {/* Tabs & Crop Filter */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-white border border-emerald-200 rounded-2xl w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onChangeTab('pest')}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'pest'
                ? 'bg-emerald-700 text-white'
                : 'text-slate-700 hover:bg-emerald-50'
            }`}
          >
            <Bug className="w-4 h-4 shrink-0" />
            <span>{lang === 'te' ? 'పురుగుల నివారణ' : 'Insect & Pest Control'}</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeTab('animal-bird')}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'animal-bird'
                ? 'bg-emerald-700 text-white'
                : 'text-slate-700 hover:bg-emerald-50'
            }`}
          >
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>{lang === 'te' ? 'జంతు & పక్షి రక్షణ' : 'Animal & Bird Deterrents'}</span>
          </button>
        </div>

        <div className="w-full sm:w-64">
          <label htmlFor="prot-crop-filter" className="sr-only">
            {lang === 'te' ? 'పంట వారీగా చూడండి' : 'Filter by crop'}
          </label>
          <select
            id="prot-crop-filter"
            value={cropFilter}
            onChange={(e) => setCropFilter(e.target.value)}
            className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm sm:text-base font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="all">{lang === 'te' ? 'అన్ని పంటలు' : 'All Crops'}</option>
            {CROP_OPTIONS.map((crop) => (
              <option key={crop.id} value={crop.id}>
                {crop.name[lang]}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Methods Grid */}
      {methods.length === 0 ? (
        <div className="bg-white rounded-3xl border border-emerald-100 p-8 text-center">
          <p className="text-base font-semibold text-slate-800">
            {lang === 'te'
              ? 'ఈ పంటకు ప్రత్యేక పద్ధతులు లేవు. "అన్ని పంటలు" ఎంచుకోండి.'
              : 'No specific entry for that crop filter. Switch to All Crops to view general methods.'}
          </p>
          <button
            type="button"
            onClick={() => setCropFilter('all')}
            className="mt-4 min-h-[44px] px-5 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
          >
            {lang === 'te' ? 'అన్ని పంటలు చూపు' : 'Show All Crops'}
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {methods.map((item) => {
            const cropLabels = item.affectedCrops
              .map((id) => CROP_OPTIONS.find((c) => c.id === id)?.name[lang])
              .filter(Boolean)
              .join(', ');

            return (
              <article
                key={item.id}
                className="bg-white rounded-3xl border border-emerald-100 p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold text-emerald-700">
                    {item.costLevel[lang]}
                  </p>
                  <h2 className="mt-1 font-display font-bold text-lg text-emerald-950">
                    {item.methodTitle[lang]}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {lang === 'te' ? 'లక్ష్యం: ' : 'Target: '}
                    {item.targetName[lang]}
                  </p>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {item.summary[lang]}
                  </p>

                  <div className="mt-4 pt-4 border-t border-emerald-100 space-y-2.5">
                    <p className="text-xs font-bold text-slate-800">
                      {lang === 'te' ? 'పాటించవలసిన దశలు' : 'Field Setup Steps'}
                    </p>
                    <ul className="space-y-2 text-sm text-slate-700">
                      {item.steps.map((step, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                          <span>{step[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="mt-4 pt-3 border-t border-emerald-50 text-xs text-slate-500">
                  {lang === 'te' ? 'పంటలు: ' : 'Useful for: '}
                  <span className="font-medium text-slate-700">{cropLabels}</span>
                </p>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
};
