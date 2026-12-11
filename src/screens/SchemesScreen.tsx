import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, Landmark, Search } from 'lucide-react';
import { getDemoSchemes } from '../services/agriService';
import { Language } from '../types/farmer';
import { DemoNotice } from '../components/DemoNotice';

interface SchemesScreenProps {
  lang: Language;
}

export const SchemesScreen: React.FC<SchemesScreenProps> = ({ lang }) => {
  const [scopeFilter, setScopeFilter] = useState<'all' | 'central' | 'state'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string>('sch-pmkisan');

  const schemes = getDemoSchemes().filter((sch) => {
    const scopeOk = scopeFilter === 'all' || sch.scope === scopeFilter;
    if (!scopeOk) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      sch.name.en.toLowerCase().includes(q) ||
      sch.name.te.toLowerCase().includes(q) ||
      sch.benefitSummary.en.toLowerCase().includes(q) ||
      sch.benefitSummary.te.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-emerald-950">
          {lang === 'te' ? 'ప్రభుత్వ పథకాలు & సబ్సిడీలు' : 'Government Schemes'}
        </h1>
        <p className="mt-1 text-sm sm:text-base text-slate-600">
          {lang === 'te'
            ? 'కేంద్ర మరియు రాష్ట్ర రైతు సంక్షేమ పథకాలు, అర్హత మరియు అవసరమైన పత్రాలు.'
            : 'Explore central and state farmer welfare programs, eligibility rules, and document checklists.'}
        </p>
      </div>

      <DemoNotice
        lang={lang}
        titleEn="Demo Reference Summary"
        titleTe="డెమో సమాచార సూచన"
        detailEn="Scheme summaries are provided as reference samples. Always confirm current deadlines and guidelines at your local Rythu Seva Kendra or official government portal."
        detailTe="ఈ వివరాలు రైతులకు ప్రాథమిక అవగాహన కోసం మాత్రమే. దరఖాస్తు చేసే ముందు స్థానిక రైతు సేవా కేంద్రంలో తాజా నిబంధనలు నిర్ధారించుకోండి."
      />

      {/* Filter & Search */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="grid grid-cols-3 gap-1.5 p-1.5 bg-white border border-emerald-200 rounded-2xl w-full sm:w-auto">
          {[
            { id: 'all' as const, en: 'All Schemes', te: 'అన్నీ' },
            { id: 'central' as const, en: 'Central Govt', te: 'కేంద్ర పథకాలు' },
            { id: 'state' as const, en: 'State Support', te: 'రాష్ట్ర పథకాలు' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setScopeFilter(tab.id)}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                scopeFilter === tab.id
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-700 hover:bg-emerald-50'
              }`}
            >
              {lang === 'te' ? tab.te : tab.en}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={lang === 'te' ? 'పథకం పేరు వెతకండి...' : 'Search schemes...'}
            className="w-full min-h-[48px] pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>
      </section>

      {/* Schemes Accordion List */}
      <section className="space-y-4">
        {schemes.map((sch) => {
          const isOpen = expandedId === sch.id;
          return (
            <article
              key={sch.id}
              className="bg-white rounded-3xl border border-emerald-100 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? '' : sch.id)}
                className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 hover:bg-emerald-50/40 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5">
                    <Landmark className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-emerald-700">
                      {sch.scope === 'central'
                        ? lang === 'te'
                          ? 'కేంద్ర ప్రభుత్వ పథకం'
                          : 'Central Government'
                        : lang === 'te'
                          ? 'రాష్ట్ర ప్రభుత్వ సహాయం'
                          : `State Support${sch.stateTag ? ` · ${sch.stateTag}` : ''}`}
                    </p>
                    <h2 className="mt-0.5 font-display font-bold text-lg text-emerald-950">
                      {sch.name[lang]}
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {sch.benefitSummary[lang]}
                    </p>
                  </div>
                </div>
                <span className="min-h-[36px] min-w-[36px] flex items-center justify-center text-emerald-800 shrink-0">
                  {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </span>
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 pt-4 border-t border-emerald-100 grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
                  <div>
                    <p className="font-bold text-slate-900">
                      {lang === 'te' ? 'అర్హత వివరాలు' : 'Eligibility'}
                    </p>
                    <p className="mt-1.5 text-slate-600 leading-relaxed">
                      {sch.eligibility[lang]}
                    </p>
                    <p className="mt-3 text-xs text-slate-500">
                      {lang === 'te' ? 'సూచన పోర్టల్ / కేంద్రం: ' : 'Reference Portal / Office: '}
                      <span className="font-semibold text-emerald-800">{sch.officialPortalLabel}</span>
                    </p>
                  </div>

                  <div>
                    <p className="font-bold text-slate-900 mb-2">
                      {lang === 'te' ? 'అవసరమైన పత్రాలు' : 'Required Documents'}
                    </p>
                    <ul className="space-y-2">
                      {sch.documents.map((doc, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                          <span>{doc[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </section>
    </div>
  );
};
