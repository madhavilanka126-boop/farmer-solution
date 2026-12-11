import React from 'react';
import { Languages } from 'lucide-react';
import { Language } from '../types/farmer';

interface LanguageToggleProps {
  lang: Language;
  onToggle: (next: Language) => void;
  compact?: boolean;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  lang,
  onToggle,
  compact = false,
}) => {
  return (
    <div
      className="inline-flex items-center rounded-xl border border-emerald-200 bg-white p-1 shrink-0"
      role="group"
      aria-label="Language selector"
    >
      <button
        type="button"
        onClick={() => onToggle('en')}
        className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          lang === 'en'
            ? 'bg-emerald-700 text-white'
            : 'text-slate-700 hover:bg-emerald-50'
        }`}
      >
        {compact ? 'EN' : 'English'}
      </button>
      <button
        type="button"
        onClick={() => onToggle('te')}
        className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
          lang === 'te'
            ? 'bg-emerald-700 text-white'
            : 'text-slate-700 hover:bg-emerald-50'
        }`}
      >
        {!compact && <Languages className="w-3.5 h-3.5" aria-hidden="true" />}
        <span>తెలుగు</span>
      </button>
    </div>
  );
};
