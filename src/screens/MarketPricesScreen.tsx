import React, { useState } from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import { CROP_OPTIONS, INDIAN_LOCATIONS } from '../data/locations';
import { getDemoMarketPrices } from '../services/agriService';
import { Language } from '../types/farmer';
import { DemoNotice } from '../components/DemoNotice';

interface MarketPricesScreenProps {
  lang: Language;
  defaultState: string;
}

export const MarketPricesScreen: React.FC<MarketPricesScreenProps> = ({
  lang,
  defaultState,
}) => {
  const [selectedCrop, setSelectedCrop] = useState<string>('all');
  const [selectedState, setSelectedState] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const prices = getDemoMarketPrices(selectedCrop, selectedState).filter((item) => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      item.cropName.en.toLowerCase().includes(q) ||
      item.cropName.te.toLowerCase().includes(q) ||
      item.mandi.en.toLowerCase().includes(q) ||
      item.mandi.te.toLowerCase().includes(q) ||
      item.state.toLowerCase().includes(q)
    );
  });

  const renderTrend = (trend: 'up' | 'down' | 'stable') => {
    if (trend === 'up') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
          <ArrowUpRight className="w-4 h-4" />
          <span>{lang === 'te' ? 'పెరుగుదల (నమూనా)' : 'Higher (Sample)'}</span>
        </span>
      );
    }
    if (trend === 'down') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
          <ArrowDownRight className="w-4 h-4" />
          <span>{lang === 'te' ? 'తగ్గుదల (నమూనా)' : 'Lower (Sample)'}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
        <ArrowRight className="w-4 h-4" />
        <span>{lang === 'te' ? 'స్థిరం (నమూనా)' : 'Steady (Sample)'}</span>
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-emerald-950">
            {lang === 'te' ? 'వ్యవసాయ మార్కెట్ ధరలు' : 'Agricultural Market Prices'}
          </h1>
          <p className="mt-1 text-sm sm:text-base text-slate-600">
            {lang === 'te'
              ? 'పంటలు మరియు రాష్ట్రాల వారీగా నమూనా మార్కెట్ ధరల పట్టిక.'
              : 'Reference commodity price table organized by crop and state mandi.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSelectedState(selectedState === defaultState ? 'all' : defaultState)}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-emerald-200 bg-white hover:bg-emerald-50 text-emerald-900 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          {selectedState === defaultState
            ? lang === 'te'
              ? 'అన్ని రాష్ట్రాలు చూపు'
              : 'Show All States'
            : `${lang === 'te' ? 'నా రాష్ట్రం: ' : 'Filter My State: '}${defaultState}`}
        </button>
      </div>

      <DemoNotice
        lang={lang}
        titleEn="Demo Sample Data Only — Not Live Mandi Prices"
        titleTe="డెమో నమూనా ధరలు మాత్రమే — ఇవి లైవ్ మార్కెట్ ధరలు కావు"
        detailEn="Displayed rates are static illustrative sample prices for UI demonstration. Live mandi prices will connect via official Agmarknet / e-NAM APIs in the backend integration stage."
        detailTe="ఇక్కడ చూపిన ధరలు కేవలం డెమో నమూనా మాత్రమే. లైవ్ మార్కెట్ ధరలు తదుపరి దశలో Agmarknet / e-NAM API ద్వారా కలుపబడతాయి."
      />

      {/* Filter Controls */}
      <section className="bg-white rounded-3xl border border-emerald-100 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="mp-crop" className="block text-sm font-semibold text-slate-800 mb-1.5">
            {lang === 'te' ? 'పంట ఎంచుకోండి' : 'Crop Selection'}
          </label>
          <select
            id="mp-crop"
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="all">{lang === 'te' ? 'అన్ని పంటలు' : 'All Crops'}</option>
            {CROP_OPTIONS.map((crop) => (
              <option key={crop.id} value={crop.id}>
                {crop.name[lang]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="mp-state" className="block text-sm font-semibold text-slate-800 mb-1.5">
            {lang === 'te' ? 'రాష్ట్రం' : 'State'}
          </label>
          <select
            id="mp-state"
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="all">{lang === 'te' ? 'అన్ని రాష్ట్రాలు' : 'All States'}</option>
            {INDIAN_LOCATIONS.map((state) => (
              <option key={state.id} value={state.id}>
                {state.label[lang]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="mp-search" className="block text-sm font-semibold text-slate-800 mb-1.5">
            {lang === 'te' ? 'మండీ లేదా పంట వెతకండి' : 'Search Mandi or Crop'}
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="mp-search"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={lang === 'te' ? 'ఉదా. గుంటూరు, వరి...' : 'e.g. Guntur, Paddy...'}
              className="w-full min-h-[48px] pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>
      </section>

      {/* Empty State or Price Results */}
      {prices.length === 0 ? (
        <div className="bg-white rounded-3xl border border-emerald-100 p-8 text-center">
          <p className="text-base font-semibold text-slate-800">
            {lang === 'te'
              ? 'ఎంచుకున్న ఫిల్టర్లకు నమూనా ధరలు లేవు.'
              : 'No demo price entries match your current filters.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCrop('all');
              setSelectedState('all');
              setSearchTerm('');
            }}
            className="mt-4 min-h-[44px] px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-semibold text-sm cursor-pointer"
          >
            {lang === 'te' ? 'ఫిల్టర్లు క్లియర్ చేయండి' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <>
          {/* Mobile Card List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
            {prices.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-emerald-100 p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {item.state} · {item.sampleDate}
                    </p>
                    <h2 className="font-display font-bold text-lg text-emerald-950 mt-0.5">
                      {item.cropName[lang]}
                    </h2>
                    <p className="text-sm text-slate-600">{item.mandi[lang]}</p>
                  </div>
                  {renderTrend(item.trend)}
                </div>

                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-emerald-100 text-center">
                  <div>
                    <p className="text-xs text-slate-500">{lang === 'te' ? 'కనిష్టం' : 'Min'}</p>
                    <p className="font-semibold text-slate-800 tabular-nums">
                      ₹{item.minPrice.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="bg-emerald-50 rounded-xl py-1">
                    <p className="text-xs font-semibold text-emerald-800">
                      {lang === 'te' ? 'మోడల్ (నమూనా)' : 'Modal (Demo)'}
                    </p>
                    <p className="font-bold text-emerald-900 tabular-nums">
                      ₹{item.modalPrice.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">{lang === 'te' ? 'గరిష్టం' : 'Max'}</p>
                    <p className="font-semibold text-slate-800 tabular-nums">
                      ₹{item.maxPrice.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Tabular Grid */}
          <div className="hidden lg:block bg-white rounded-3xl border border-emerald-100 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-emerald-100 bg-emerald-50/50 text-xs font-semibold text-emerald-900">
                  <th className="py-3.5 px-5">{lang === 'te' ? 'పంట' : 'Commodity'}</th>
                  <th className="py-3.5 px-5">{lang === 'te' ? 'మండీ & రాష్ట్రం' : 'Mandi · State'}</th>
                  <th className="py-3.5 px-5">{lang === 'te' ? 'ప్రమాణం' : 'Unit'}</th>
                  <th className="py-3.5 px-5 text-right">{lang === 'te' ? 'కనిష్టం (₹)' : 'Min (₹)'}</th>
                  <th className="py-3.5 px-5 text-right">{lang === 'te' ? 'మోడల్ ధర (₹)' : 'Modal Demo (₹)'}</th>
                  <th className="py-3.5 px-5 text-right">{lang === 'te' ? 'గరిష్టం (₹)' : 'Max (₹)'}</th>
                  <th className="py-3.5 px-5">{lang === 'te' ? 'స్థితి' : 'Sample Trend'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-100 text-sm">
                {prices.map((item) => (
                  <tr key={item.id} className="hover:bg-emerald-50/30 transition-colors">
                    <td className="py-4 px-5 font-semibold text-emerald-950">{item.cropName[lang]}</td>
                    <td className="py-4 px-5 text-slate-700">
                      {item.mandi[lang]} · <span className="text-slate-500">{item.state}</span>
                    </td>
                    <td className="py-4 px-5 text-slate-500">{item.unit[lang]}</td>
                    <td className="py-4 px-5 text-right tabular-nums text-slate-700">
                      ₹{item.minPrice.toLocaleString('en-IN')}
                    </td>
                    <td className="py-4 px-5 text-right tabular-nums font-bold text-emerald-800">
                      ₹{item.modalPrice.toLocaleString('en-IN')}
                    </td>
                    <td className="py-4 px-5 text-right tabular-nums text-slate-700">
                      ₹{item.maxPrice.toLocaleString('en-IN')}
                    </td>
                    <td className="py-4 px-5">{renderTrend(item.trend)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};
