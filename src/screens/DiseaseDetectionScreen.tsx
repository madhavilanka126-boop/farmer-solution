import React, { useRef, useState } from 'react';
import { Camera, CheckCircle2, ImagePlus, Leaf, RotateCcw, Upload } from 'lucide-react';
import { CROP_OPTIONS } from '../data/locations';
import { analyzeCropLeafDemo } from '../services/agriService';
import { DiseaseAnalysisResult, Language } from '../types/farmer';
import { DemoNotice } from '../components/DemoNotice';
import { SafeImage } from '../components/SafeImage';

interface DiseaseDetectionScreenProps {
  lang: Language;
}

const SAMPLE_LEAF_PATH = '/src/assets/images/crop_disease_leaf_sample_1796980407211.jpg';

export const DiseaseDetectionScreen: React.FC<DiseaseDetectionScreenProps> = ({ lang }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedCrop, setSelectedCrop] = useState<string>('paddy');
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [fileName, setFileName] = useState<string>('');
  const [analysis, setAnalysis] = useState<DiseaseAnalysisResult | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewUrl(reader.result);
        setFileName(file.name);
        setAnalysis(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUseSampleLeaf = () => {
    setPreviewUrl(SAMPLE_LEAF_PATH);
    setFileName(lang === 'te' ? 'నమూనా ఆకు ఫోటో' : 'sample_leaf_reference.jpg');
    setAnalysis(null);
  };

  const handleAnalyze = () => {
    if (!previewUrl) return;
    const result = analyzeCropLeafDemo(selectedCrop);
    setAnalysis(result);
  };

  const handleReset = () => {
    setPreviewUrl('');
    setFileName('');
    setAnalysis(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-emerald-950">
          {lang === 'te' ? 'AI పంట వ్యాధి నిర్ధారణ' : 'AI Crop Disease Detection'}
        </h1>
        <p className="mt-1 text-sm sm:text-base text-slate-600">
          {lang === 'te'
            ? 'పంట ఆకు ఫోటోను అప్‌లోడ్ చేసి నమూనా వ్యాధి లక్షణాలు మరియు నివారణ సూచనలు చూడండి.'
            : 'Upload a crop leaf photo or test with our sample image to preview symptom diagnosis and care steps.'}
        </p>
      </div>

      <DemoNotice
        lang={lang}
        titleEn="Demo Disease Simulation (Prototype)"
        titleTe="డెమో వ్యాధి పరిశీలన (ప్రోటోటైప్)"
        detailEn="This frontend prototype returns a sample diagnosis matching your selected crop. Real image analysis via Gemini Vision AI will be connected in the backend phase."
        detailTe="ప్రస్తుతం మీరు ఎంచుకున్న పంట ఆధారంగా నమూనా సమాచారం చూపబడుతుంది. తదుపరి దశలో Gemini Vision AI ద్వారా నిజమైన ఫోటో పరీక్ష జతచేయబడుతుంది."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Crop Selector & Image Upload Interface */}
        <section className="lg:col-span-6 bg-white rounded-3xl border border-emerald-100 p-5 sm:p-6 space-y-5">
          <div>
            <label htmlFor="disease-crop" className="block text-sm font-semibold text-slate-800 mb-1.5">
              {lang === 'te' ? '1. పంటను ఎంచుకోండి' : '1. Select Crop'}
            </label>
            <select
              id="disease-crop"
              value={selectedCrop}
              onChange={(e) => {
                setSelectedCrop(e.target.value);
                if (analysis) {
                  setAnalysis(analyzeCropLeafDemo(e.target.value));
                }
              }}
              className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              {CROP_OPTIONS.filter((c) => ['paddy', 'tomato', 'chilli', 'cotton', 'groundnut'].includes(c.id)).map(
                (crop) => (
                  <option key={crop.id} value={crop.id}>
                    {crop.name[lang]}
                  </option>
                )
              )}
            </select>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800 mb-2">
              {lang === 'te' ? '2. ఆకు ఫోటో అప్‌లోడ్ చేయండి' : '2. Upload Leaf Photo'}
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileChange}
              className="hidden"
              id="leaf-upload-input"
            />

            {!previewUrl ? (
              <div className="rounded-2xl border-2 border-dashed border-emerald-300 bg-emerald-50/40 p-6 sm:p-8 text-center">
                <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto mb-3">
                  <Camera className="w-7 h-7" />
                </div>
                <p className="text-base font-semibold text-emerald-950">
                  {lang === 'te' ? 'పంట ఆకు స్పష్టమైన ఫోటో తీయండి' : 'Take or upload a clear leaf photo'}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  {lang === 'te' ? 'JPG లేదా PNG ఫోటో · పగటి వెలుతురులో మంచిది' : 'JPG or PNG · Natural daylight works best'}
                </p>

                <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full sm:w-auto min-h-[48px] px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    <span>{lang === 'te' ? 'ఫోటో ఎంచుకోండి' : 'Choose Leaf Photo'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleUseSampleLeaf}
                    className="w-full sm:w-auto min-h-[48px] px-5 py-2.5 rounded-xl border border-emerald-300 bg-white hover:bg-emerald-50 text-emerald-900 font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ImagePlus className="w-4 h-4" />
                    <span>{lang === 'te' ? 'నమూనా ఫోటో వాడండి' : 'Use Sample Leaf Photo'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden border border-emerald-200 bg-slate-50 aspect-[4/3]">
                  <SafeImage
                    src={previewUrl}
                    alt={fileName || 'Uploaded crop leaf'}
                    className="w-full h-full object-cover"
                    fallbackTitle={fileName}
                  />
                </div>

                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="truncate">{fileName}</span>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[36px] px-3 rounded-lg text-emerald-800 hover:bg-emerald-50 font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{lang === 'te' ? 'మార్చండి' : 'Change Photo'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAnalyze}
                  className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Leaf className="w-5 h-5" />
                  <span>{lang === 'te' ? 'ఆకును పరిశీలించండి (డెమో)' : 'Analyze Leaf Health (Demo)'}</span>
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Right: Diagnosis Result */}
        <section className="lg:col-span-6 bg-white rounded-3xl border border-emerald-100 p-5 sm:p-6">
          {!analysis ? (
            <div className="py-10 text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                <Leaf className="w-7 h-7" />
              </div>
              <h2 className="font-display font-bold text-lg text-emerald-950">
                {lang === 'te' ? 'పరిశీలన ఫలితం ఇక్కడ కనిపిస్తుంది' : 'Diagnosis Preview Appears Here'}
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                {lang === 'te'
                  ? 'ఎడమ వైపున ఉన్న నమూనా ఫోటో లేదా మీ పొలం ఆకు ఫోటోను ఎంచుకుని "ఆకును పరిశీలించండి" నొక్కండి.'
                  : 'Select a leaf image (or click "Use Sample Leaf Photo") and run the demo check to view organic & preventive guidance.'}
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-emerald-700">
                  {analysis.cropName[lang]} · {analysis.severity[lang]}
                </p>
                <h2 className="mt-1 font-display font-bold text-xl sm:text-2xl text-emerald-950">
                  {analysis.conditionName[lang]}
                </h2>
              </div>

              <div className="space-y-4 text-sm leading-relaxed">
                <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                  <p className="font-bold text-emerald-950">
                    {lang === 'te' ? 'గమనించిన లక్షణాలు' : 'Observed Symptoms'}
                  </p>
                  <p className="mt-1 text-slate-700">{analysis.symptoms[lang]}</p>
                </div>

                <div>
                  <p className="font-bold text-slate-900">
                    {lang === 'te' ? 'సహజ / సేంద్రీయ నివారణ' : 'Organic & Low-Impact Care'}
                  </p>
                  <p className="mt-1 text-slate-600">{analysis.organicTreatment[lang]}</p>
                </div>

                <div>
                  <p className="font-bold text-slate-900">
                    {lang === 'te' ? 'ప్రధాన జాగ్రత్తలు' : 'Field Management Advice'}
                  </p>
                  <p className="mt-1 text-slate-600">{analysis.recommendedCare[lang]}</p>
                </div>

                <div className="pt-3 border-t border-emerald-100">
                  <p className="font-bold text-slate-900 mb-2">
                    {lang === 'te' ? 'ముందస్తు నివారణ చర్యలు' : 'Prevention Checklist'}
                  </p>
                  <ul className="space-y-2">
                    {analysis.preventionSteps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{step[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
