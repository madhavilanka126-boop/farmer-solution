import React from 'react';
import { Info } from 'lucide-react';
import { Language } from '../types/farmer';

interface DemoNoticeProps {
  lang: Language;
  titleEn: string;
  titleTe: string;
  detailEn: string;
  detailTe: string;
}

export const DemoNotice: React.FC<DemoNoticeProps> = ({
  lang,
  titleEn,
  titleTe,
  detailEn,
  detailTe,
}) => {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3.5 text-amber-950 flex items-start gap-3">
      <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
      <div className="text-sm leading-relaxed">
        <p className="font-semibold text-amber-900">
          {lang === 'te' ? titleTe : titleEn}
        </p>
        <p className="text-amber-800 mt-0.5">
          {lang === 'te' ? detailTe : detailEn}
        </p>
      </div>
    </div>
  );
};
